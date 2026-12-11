import { BACKEND_URL } from './siteConfig.js';

/**
 * Returns today's date string (YYYY-MM-DD) in Asia/Karachi timezone.
 */
export function getKarachiTodayYmd(referenceDate = new Date()) {
  try {
    const formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Karachi',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
    return formatter.format(referenceDate);
  } catch {
    return referenceDate.toISOString().slice(0, 10);
  }
}

/**
 * Normalizes internal recovery/admin role strings into clear public-facing authority titles.
 */
export function formatPublicAuthorityTitle(rawDesignation) {
  const cleaned = typeof rawDesignation === 'string' ? rawDesignation.trim() : '';
  if (!cleaned) {
    return 'Education Directorate Administration';
  }

  const upper = cleaned.toUpperCase();
  if (
    upper.includes('ROOT ADMINISTRATOR') ||
    upper.includes('BREAK-GLASS') ||
    upper.includes('ROOT_ADMIN') ||
    upper.includes('PLATFORM ROOT')
  ) {
    return 'Education Directorate Administration';
  }
  if (upper === 'SUPER_ADMIN') {
    return 'Director of Education Services';
  }
  if (upper === 'ADMIN') {
    return 'Town Education Administration';
  }

  return cleaned;
}

/**
 * Validates whether an announcement record is genuinely active, non-expired,
 * already within its scheduled window, and eligible for public display.
 */
export function sanitizePublicAnnouncement(rawAnnouncement, currentTimeMs = Date.now()) {
  if (!rawAnnouncement || typeof rawAnnouncement !== 'object') {
    return null;
  }

  const normalizedStatus = String(rawAnnouncement.status || 'ACTIVE').toUpperCase();
  if (!['ACTIVE', 'PUBLISHED'].includes(normalizedStatus)) {
    return null;
  }

  // Exclude internal single-school notices from the town-wide public gateway
  const normalizedScope = String(rawAnnouncement.scope || 'TOWN').toUpperCase();
  if (normalizedScope === 'SCHOOL') {
    return null;
  }

  // Exclude internal staff/role-only announcements when targetAudience is explicitly restricted
  if (Array.isArray(rawAnnouncement.targetAudience) && rawAnnouncement.targetAudience.length > 0) {
    const audiences = rawAnnouncement.targetAudience.map((entry) => String(entry).toUpperCase());
    if (!audiences.includes('ALL') && !audiences.includes('PUBLIC')) {
      return null;
    }
  }

  // Enforce scheduled publication window
  if (rawAnnouncement.scheduledAt) {
    const scheduledMs = Date.parse(rawAnnouncement.scheduledAt);
    if (!Number.isNaN(scheduledMs) && scheduledMs > currentTimeMs) {
      return null;
    }
  }

  // Enforce explicit expiration timestamp
  if (rawAnnouncement.expiresAt) {
    const expiresMs = Date.parse(rawAnnouncement.expiresAt);
    if (!Number.isNaN(expiresMs) && currentTimeMs >= expiresMs) {
      return null;
    }
  } else if (rawAnnouncement.createdAt) {
    // Match backend TTL safety window (3 days critical, 7 days standard)
    const createdMs = Date.parse(rawAnnouncement.createdAt);
    const normalizedType = String(rawAnnouncement.type || 'INFO').toUpperCase();
    const maxTtlMs =
      normalizedType === 'CRITICAL'
        ? 3 * 24 * 60 * 60 * 1000
        : 7 * 24 * 60 * 60 * 1000;
    if (!Number.isNaN(createdMs) && currentTimeMs - createdMs > maxTtlMs) {
      return null;
    }
  }

  const formattedEventDate = rawAnnouncement.eventDate
    ? String(rawAnnouncement.eventDate).slice(0, 10)
    : null;

  return {
    id: String(rawAnnouncement._id || rawAnnouncement.id || 'announcement-active'),
    type: String(rawAnnouncement.type || 'INFO').toUpperCase(),
    category: rawAnnouncement.category || null,
    title: rawAnnouncement.title || 'Official Announcement',
    message: rawAnnouncement.message || '',
    eventDate: formattedEventDate,
    expiresAt: rawAnnouncement.expiresAt || null,
    announcerName: rawAnnouncement.announcerName || 'Education Directorate',
    announcerDesignation: formatPublicAuthorityTitle(rawAnnouncement.announcerDesignation),
    announcerPhotoUrl: rawAnnouncement.announcerPhotoUrl || null,
    attachmentUrl: rawAnnouncement.attachmentUrl || null,
    attachmentOriginalName: rawAnnouncement.attachmentOriginalName || null,
    createdAt: rawAnnouncement.createdAt || null,
  };
}

/**
 * Validates that a HolidayCalendar entry is active, town-wide, and not yet ended.
 */
export function sanitizePublicHoliday(rawHoliday, todayYmd = getKarachiTodayYmd()) {
  if (!rawHoliday || typeof rawHoliday !== 'object') {
    return null;
  }

  if (rawHoliday.status && String(rawHoliday.status).toUpperCase() !== 'ACTIVE') {
    return null;
  }

  if (rawHoliday.scopeType && String(rawHoliday.scopeType).toUpperCase() === 'SCHOOL') {
    return null;
  }

  if (rawHoliday.endDate && String(rawHoliday.endDate) < todayYmd) {
    return null;
  }

  return {
    id: String(rawHoliday._id || rawHoliday.id || 'holiday-active'),
    title: rawHoliday.title || 'Public Holiday',
    reason: rawHoliday.reason || '',
    holidayType: rawHoliday.holidayType || 'GAZETTED',
    startDate: rawHoliday.startDate || null,
    endDate: rawHoliday.endDate || null,
    scopeType: rawHoliday.scopeType || 'TOWN',
    showInBanner: rawHoliday.showInBanner !== false,
  };
}

/**
 * Extracts a normalized Block / Sector label from real backend school address lines.
 */
export function extractSchoolBlock(addressText) {
  const cleaned = typeof addressText === 'string' ? addressText.trim() : '';
  if (!cleaned) return 'Liaquatabad Town';

  const blockMatch = cleaned.match(/Block\s+\d+[A-Za-z-]?/i);
  if (blockMatch) {
    return blockMatch[0].replace(/^block/i, 'Block');
  }

  return 'Liaquatabad Town';
}

/**
 * Authoritative server-side data aggregator for the Next.js public landing page.
 * Fetches verified data directly from existing backend endpoints without substituting
 * fabricated baseline numbers or mock fallback records on failure.
 */
export async function fetchPublicTownData() {
  const backendServerUrl = BACKEND_URL;
  const todayPkt = getKarachiTodayYmd();

  const result = {
    statsAvailable: false,
    schoolsAvailable: false,
    announcementAvailable: false,
    metrics: {
      totalSchools: null,
      enrolledStudents: null,
      totalStaff: null,
    },
    schools: [],
    activeAnnouncement: null,
    upcomingHoliday: null,
    syncedAt: null,
  };

  const [statsOutcome, schoolsOutcome, announcementOutcome] = await Promise.allSettled([
    fetch(`${backendServerUrl}/api/v1/public/town-stats`, { next: { revalidate: 60 } }),
    fetch(`${backendServerUrl}/api/v1/public/schools`, { next: { revalidate: 60 } }),
    fetch(`${backendServerUrl}/api/v1/announcements/active`, { next: { revalidate: 60 } }),
  ]);

  if (statsOutcome.status === 'fulfilled' && statsOutcome.value.ok) {
    try {
      const statsPayload = await statsOutcome.value.json();
      if (statsPayload?.success && statsPayload?.data) {
        const data = statsPayload.data;
        const rawMetrics = data.metrics || {};
        result.statsAvailable = true;
        result.metrics = {
          totalSchools:
            typeof rawMetrics.totalSchools === 'number' ? rawMetrics.totalSchools : null,
          enrolledStudents:
            typeof rawMetrics.enrolledStudents === 'number'
              ? rawMetrics.enrolledStudents
              : null,
          totalStaff:
            typeof rawMetrics.totalTeachers === 'number' ? rawMetrics.totalTeachers : null,
        };
        result.upcomingHoliday = sanitizePublicHoliday(data.upcomingHoliday, todayPkt);
        result.syncedAt = data.syncedAt || null;
      }
    } catch {
      // Leave statsAvailable false rather than inventing fallback figures
    }
  }

  if (schoolsOutcome.status === 'fulfilled' && schoolsOutcome.value.ok) {
    try {
      const schoolsPayload = await schoolsOutcome.value.json();
      if (schoolsPayload?.success && Array.isArray(schoolsPayload?.data?.schools)) {
        result.schoolsAvailable = true;
        result.schools = schoolsPayload.data.schools;
      }
    } catch {
      // Leave schoolsAvailable false on parse error
    }
  }

  if (announcementOutcome.status === 'fulfilled' && announcementOutcome.value.ok) {
    try {
      const announcementPayload = await announcementOutcome.value.json();
      if (announcementPayload?.success) {
        result.announcementAvailable = true;
        result.activeAnnouncement = sanitizePublicAnnouncement(announcementPayload.data);
      }
    } catch {
      // Leave announcementAvailable false on parse error
    }
  }

  return result;
}
