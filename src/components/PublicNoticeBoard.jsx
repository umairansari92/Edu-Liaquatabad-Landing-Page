'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  Bell,
  Calendar,
  AlertCircle,
  Info,
  ArrowRight,
  RefreshCw,
  X,
  CheckCircle2,
  ExternalLink,
  Inbox,
} from 'lucide-react';
import OfficialLogo from './OfficialLogo.jsx';
import { PORTAL_URL } from '../lib/siteConfig.js';
import {
  getKarachiTodayYmd,
  sanitizePublicAnnouncement,
  sanitizePublicHoliday,
} from '../lib/publicData.js';

/**
 * Formats paragraphs cleanly while preserving all notice text.
 */
function splitParagraphs(text) {
  if (typeof text !== 'string') return [];
  return text
    .split(/\n\s*\n/)
    .map((segment) => segment.trim())
    .filter(Boolean);
}

/**
 * 04 — Official Public Notice Board
 * Combines live, non-expired town announcements (GET /api/v1/announcements/active)
 * and active upcoming gazetted holidays/closures (HolidayCalendar via /api/v1/public/town-stats).
 * Enforces expiry client-side and server-side so ended announcements/holidays vanish automatically.
 */
export default function PublicNoticeBoard({
  initialAnnouncement = null,
  initialHoliday = null,
  initialAvailable = true,
}) {
  const portalUrl = PORTAL_URL;

  const [announcement, setAnnouncement] = useState(() =>
    sanitizePublicAnnouncement(initialAnnouncement)
  );
  const [holiday, setHoliday] = useState(() =>
    sanitizePublicHoliday(initialHoliday, getKarachiTodayYmd())
  );
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [fetchError, setFetchError] = useState(false);
  const [selectedNotice, setSelectedNotice] = useState(null);

  const loadNoticeBoard = useCallback(async (isManualRefresh = false) => {
    if (isManualRefresh) {
      setIsRefreshing(true);
    }

    const [announcementRes, statsRes] = await Promise.allSettled([
      fetch('/api/v1/announcements/active'),
      fetch('/api/v1/public/town-stats'),
    ]);

    let anySuccess = false;

    if (announcementRes.status === 'fulfilled' && announcementRes.value.ok) {
      try {
        const json = await announcementRes.value.json();
        if (json?.success) {
          setAnnouncement(sanitizePublicAnnouncement(json.data));
          anySuccess = true;
        }
      } catch {
        // Handled via anySuccess
      }
    }

    if (statsRes.status === 'fulfilled' && statsRes.value.ok) {
      try {
        const statsJson = await statsRes.value.json();
        if (statsJson?.success && statsJson?.data) {
          setHoliday(
            sanitizePublicHoliday(statsJson.data.upcomingHoliday, getKarachiTodayYmd())
          );
          anySuccess = true;
        }
      } catch {
        // Handled via anySuccess
      }
    }

    setFetchError(!anySuccess && !initialAvailable);
    setIsRefreshing(false);
  }, [initialAvailable]);

  useEffect(() => {
    loadNoticeBoard(false);
  }, [loadNoticeBoard]);

  useEffect(() => {
    if (!selectedNotice) return undefined;

    const handleKeyDown = (keyboardEvent) => {
      if (keyboardEvent.key === 'Escape') {
        setSelectedNotice(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedNotice]);

  // Assemble strictly real, non-expired public notices
  const noticeItems = [];

  if (announcement) {
    noticeItems.push({
      id: `ann-${announcement.id}`,
      source: 'ANNOUNCEMENT',
      type: announcement.type,
      badge:
        announcement.type === 'CRITICAL'
          ? 'Urgent Executive Order'
          : announcement.type === 'HOLIDAY'
            ? 'Official Holiday Order'
            : announcement.type === 'EVENT'
              ? 'Town Educational Event'
              : 'Departmental Directive',
      title: announcement.title,
      message: announcement.message,
      dateLabel: announcement.eventDate
        ? `Effective: ${announcement.eventDate}`
        : announcement.createdAt
          ? `Published: ${String(announcement.createdAt).slice(0, 10)}`
          : null,
      expiresLabel: announcement.expiresAt
        ? `Valid until: ${String(announcement.expiresAt).slice(0, 10)}`
        : null,
      authorityName: announcement.announcerName,
      authorityTitle: announcement.announcerDesignation,
      attachmentUrl: announcement.attachmentUrl,
      attachmentName: announcement.attachmentOriginalName,
    });
  }

  if (holiday) {
    const dateRange =
      holiday.startDate === holiday.endDate
        ? holiday.startDate
        : `${holiday.startDate} to ${holiday.endDate}`;

    noticeItems.push({
      id: `hol-${holiday.id}`,
      source: 'HOLIDAY',
      type: 'HOLIDAY',
      badge:
        holiday.holidayType === 'RAIN_EMERGENCY' || holiday.holidayType === 'EMERGENCY_CLOSURE'
          ? 'Emergency School Closure'
          : 'Gazetted Holiday Notice',
      title: holiday.title,
      message: holiday.reason,
      dateLabel: `Schedule: ${dateRange}`,
      expiresLabel: holiday.endDate ? `Ends: ${holiday.endDate}` : null,
      authorityName: 'Town Education Directorate',
      authorityTitle: 'Education Department Administration',
      attachmentUrl: null,
      attachmentName: null,
    });
  }

  const badgeThemes = {
    CRITICAL: {
      bg: '#FEE2E2',
      border: '#FCA5A5',
      text: '#B91C1C',
      icon: AlertCircle,
    },
    HOLIDAY: {
      bg: '#E3F0DC',
      border: '#C9DFBC',
      text: '#1B3E20',
      icon: Calendar,
    },
    EVENT: {
      bg: '#E3F0DC',
      border: '#C9DFBC',
      text: '#1B3E20',
      icon: Bell,
    },
    INFO: {
      bg: '#E3F0DC',
      border: '#C9DFBC',
      text: '#1B3E20',
      icon: Info,
    },
  };

  return (
    <section
      id="notice-board"
      className="section-padding"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div className="section-container">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <span className="section-label">
              <Bell className="w-3.5 h-3.5 shrink-0" style={{ color: '#4B7F3A' }} />
              Live Public Notice Board
            </span>
            <h2 className="section-heading mt-1" style={{ fontFamily: 'var(--font-inter)' }}>
              Official Notices &amp; Directorate Announcements
            </h2>
            <p className="text-sm sm:text-base mt-2 m-0 leading-relaxed" style={{ color: '#445668' }}>
              Active town-wide public circulars, admission schedules, and official school
              closure notices. Expired items are automatically removed once their notice
              period ends.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => loadNoticeBoard(true)}
              disabled={isRefreshing}
              className="btn-accent text-xs sm:text-sm"
              aria-label="Refresh public notices"
            >
              <RefreshCw className={`w-4 h-4 shrink-0 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>{isRefreshing ? 'Syncing...' : 'Refresh'}</span>
            </button>
            <a href={`${portalUrl}/login`} className="btn-primary text-xs sm:text-sm">
              <span>Portal Circulars</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>

        {/* Error State */}
        {fetchError && noticeItems.length === 0 ? (
          <div
            className="glass-card p-8 sm:p-10 text-center space-y-3 max-w-xl mx-auto"
            style={{ backgroundColor: '#F8FAF7' }}
          >
            <AlertCircle className="w-9 h-9 mx-auto" style={{ color: '#B45309' }} />
            <h3 className="text-base font-bold m-0" style={{ color: '#102033' }}>
              Notice Board Temporarily Unavailable
            </h3>
            <p className="text-sm m-0 leading-relaxed" style={{ color: '#445668' }}>
              Could not reach the live notice service right now. Please try again in a
              moment or sign in to the school portal.
            </p>
            <button
              type="button"
              onClick={() => loadNoticeBoard(true)}
              className="btn-secondary text-xs"
            >
              Retry Sync
            </button>
          </div>
        ) : noticeItems.length === 0 ? (
          /* Honest Empty State (Zero Active / Non-Expired Public Notices) */
          <div
            className="rounded-3xl p-7 sm:p-10 text-center space-y-3"
            style={{
              backgroundColor: '#F8FAF7',
              border: '1px solid rgba(75, 127, 58, 0.16)',
            }}
          >
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto"
              style={{ backgroundColor: '#E3F0DC', border: '1px solid #C9DFBC' }}
            >
              <Inbox className="w-6 h-6" style={{ color: '#38662D' }} />
            </div>
            <h3 className="text-base sm:text-lg font-bold m-0" style={{ color: '#102033' }}>
              No Active Town-Wide Notices Right Now
            </h3>
            <p className="text-sm max-w-xl mx-auto leading-relaxed m-0" style={{ color: '#445668' }}>
              When Town Education administrators publish a public notice, exam schedule,
              or gazetted school holiday, it appears here automatically during its active
              period. Students, parents, and faculty can view school-specific circulars
              inside the portal.
            </p>
            <div className="pt-2">
              <a href={`${portalUrl}/login`} className="btn-secondary text-xs sm:text-sm">
                <span>View School Circulars in Portal</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>
        ) : (
          /* Active Public Notices Cards */
          <div className="grid grid-cols-1 gap-4">
            {noticeItems.map((item) => {
              const theme = badgeThemes[item.type] || badgeThemes.INFO;
              const BadgeIcon = theme.icon;

              return (
                <article
                  key={item.id}
                  onClick={() => setSelectedNotice(item)}
                  className="glass-card glass-card-interactive p-5 sm:p-7 cursor-pointer"
                  style={{ borderRadius: '22px', backgroundColor: '#F8FAF7' }}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                    <div className="min-w-0 flex-1 space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide"
                          style={{
                            backgroundColor: theme.bg,
                            border: `1px solid ${theme.border}`,
                            color: theme.text,
                          }}
                        >
                          <BadgeIcon className="w-3.5 h-3.5 shrink-0" />
                          {item.badge}
                        </span>

                        {item.dateLabel && (
                          <span
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white"
                            style={{
                              border: '1px solid rgba(75,127,58,0.16)',
                              color: '#1B3E20',
                            }}
                          >
                            <Calendar className="w-3.5 h-3.5 shrink-0" style={{ color: '#38662D' }} />
                            <span>{item.dateLabel}</span>
                          </span>
                        )}
                      </div>

                      <h3
                        className="text-lg sm:text-xl font-extrabold leading-snug m-0"
                        style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
                      >
                        {item.title}
                      </h3>

                      <p
                        className="text-sm leading-relaxed line-clamp-3 m-0 max-w-3xl"
                        style={{ color: '#445668' }}
                      >
                        {item.message}
                      </p>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs" style={{ color: '#4E6275' }}>
                        <span>
                          Issued by: <strong style={{ color: '#102033' }}>{item.authorityName}</strong> ({item.authorityTitle})
                        </span>
                        {item.expiresLabel && <span>{item.expiresLabel}</span>}
                      </div>
                    </div>

                    <div className="shrink-0">
                      <button
                        type="button"
                        onClick={(clickEvent) => {
                          clickEvent.stopPropagation();
                          setSelectedNotice(item);
                        }}
                        className="btn-secondary w-full sm:w-auto text-xs sm:text-sm"
                      >
                        <span>Read Complete Notice</span>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Accessible Full Notice Dialog */}
        {selectedNotice && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="public-notice-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
            style={{ backgroundColor: 'rgba(16, 32, 51, 0.65)', backdropFilter: 'blur(6px)' }}
            onClick={() => setSelectedNotice(null)}
          >
            <div
              className="relative w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden my-4 max-h-[92vh] flex flex-col bg-white border border-[#4B7F3A]/20"
              onClick={(modalClick) => modalClick.stopPropagation()}
            >
              {/* Modal Header */}
              <div
                className="p-4 sm:p-6 flex items-start justify-between gap-3 shrink-0"
                style={{
                  backgroundColor: '#F2F8EF',
                  borderBottom: '1px solid rgba(75,127,58,0.14)',
                }}
              >
                <div className="flex items-start gap-3 min-w-0">
                  <OfficialLogo
                    variant="compact"
                    useTransparent={true}
                    className="w-10 h-10 shrink-0 mt-0.5"
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wide"
                        style={{
                          backgroundColor: '#E3F0DC',
                          color: '#1B3E20',
                          border: '1px solid #C9DFBC',
                        }}
                      >
                        {selectedNotice.badge}
                      </span>
                      {selectedNotice.dateLabel && (
                        <span className="text-xs font-medium" style={{ color: '#445668' }}>
                          {selectedNotice.dateLabel}
                        </span>
                      )}
                    </div>
                    <h3
                      id="public-notice-modal-title"
                      className="text-base sm:text-xl font-bold leading-snug m-0"
                      style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
                    >
                      {selectedNotice.title}
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedNotice(null)}
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors cursor-pointer bg-white hover:bg-[#E3F0DC] border border-[#4B7F3A]/20 text-[#102033]"
                  aria-label="Close notice details"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-5 sm:p-8 overflow-y-auto space-y-5">
                <div
                  className="p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                  style={{
                    backgroundColor: '#F8FAF7',
                    border: '1px solid rgba(75,127,58,0.14)',
                  }}
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: '#38662D' }} />
                    <span style={{ color: '#445668' }}>
                      Authority: <strong style={{ color: '#102033' }}>{selectedNotice.authorityName}</strong> ({selectedNotice.authorityTitle})
                    </span>
                  </div>
                  {selectedNotice.expiresLabel && (
                    <span className="font-semibold" style={{ color: '#38662D' }}>
                      {selectedNotice.expiresLabel}
                    </span>
                  )}
                </div>

                <div className="space-y-3.5 max-w-[68ch]">
                  {splitParagraphs(selectedNotice.message).map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-sm sm:text-base leading-relaxed whitespace-pre-line m-0"
                      style={{ color: '#334155' }}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {selectedNotice.attachmentUrl && (
                  <div className="pt-2">
                    <a
                      href={selectedNotice.attachmentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary text-xs sm:text-sm"
                    >
                      <ExternalLink className="w-4 h-4 shrink-0" />
                      <span>{selectedNotice.attachmentName || 'View Official Attachment'}</span>
                    </a>
                  </div>
                )}

                <div
                  className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                  style={{ borderTop: '1px solid rgba(75,127,58,0.12)', color: '#4E6275' }}
                >
                  <span>Education Department • Town Municipal Corporation (TMC) Liaquatabad</span>
                  <button
                    type="button"
                    onClick={() => setSelectedNotice(null)}
                    className="btn-primary text-xs py-2 px-5"
                  >
                    Close Notice
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
