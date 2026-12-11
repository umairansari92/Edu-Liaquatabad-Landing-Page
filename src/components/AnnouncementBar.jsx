'use client';

import React, { useState, useEffect } from 'react';
import { AlertCircle, Calendar, Info, ChevronRight, Bell } from 'lucide-react';
import {
  getKarachiTodayYmd,
  sanitizePublicAnnouncement,
  sanitizePublicHoliday,
} from '../lib/publicData.js';

/**
 * Top Dynamic Announcement Bar
 * Renders strictly when a genuine, non-expired public announcement or active gazetted
 * holiday exists in the backend. Never injects fabricated fallback notice claims.
 */
export default function AnnouncementBar({
  initialAnnouncement = null,
  initialHoliday = null,
}) {
  const [activeAnnouncement, setActiveAnnouncement] = useState(() =>
    sanitizePublicAnnouncement(initialAnnouncement)
  );
  const [upcomingHoliday, setUpcomingHoliday] = useState(() =>
    sanitizePublicHoliday(initialHoliday, getKarachiTodayYmd())
  );

  useEffect(() => {
    let isComponentMounted = true;

    async function syncLiveAlerts() {
      const [announcementRes, statsRes] = await Promise.allSettled([
        fetch('/api/v1/announcements/active'),
        fetch('/api/v1/public/town-stats'),
      ]);

      if (!isComponentMounted) return;

      if (announcementRes.status === 'fulfilled' && announcementRes.value.ok) {
        try {
          const payload = await announcementRes.value.json();
          if (payload?.success && isComponentMounted) {
            setActiveAnnouncement(sanitizePublicAnnouncement(payload.data));
          }
        } catch {
          // Retain server-rendered state on malformed response
        }
      }

      if (statsRes.status === 'fulfilled' && statsRes.value.ok) {
        try {
          const statsPayload = await statsRes.value.json();
          if (statsPayload?.success && statsPayload?.data && isComponentMounted) {
            setUpcomingHoliday(
              sanitizePublicHoliday(statsPayload.data.upcomingHoliday, getKarachiTodayYmd())
            );
          }
        } catch {
          // Retain server-rendered holiday on parse error
        }
      }
    }

    syncLiveAlerts();
    return () => {
      isComponentMounted = false;
    };
  }, []);

  const styles = {
    CRITICAL: {
      backgroundColor: '#B91C1C',
      textColor: '#FFFFFF',
      tagBackground: 'rgba(0,0,0,0.28)',
      tagTextColor: '#FFFFFF',
      actionTextColor: '#FFFFFF',
      iconElement: <AlertCircle className="w-3.5 h-3.5 shrink-0" />,
      tagLabel: 'Urgent Alert',
      shouldPulse: true,
    },
    HOLIDAY: {
      backgroundColor: '#38662D',
      textColor: '#FFFFFF',
      tagBackground: 'rgba(16, 38, 25, 0.35)',
      tagTextColor: '#FFFFFF',
      actionTextColor: '#F2F8EF',
      iconElement: <Calendar className="w-3.5 h-3.5 shrink-0" />,
      tagLabel: 'Public Holiday',
      shouldPulse: false,
    },
    INFO: {
      backgroundColor: '#38662D',
      textColor: '#FFFFFF',
      tagBackground: 'rgba(16, 38, 25, 0.35)',
      tagTextColor: '#FFFFFF',
      actionTextColor: '#F2F8EF',
      iconElement: <Info className="w-3.5 h-3.5 shrink-0" />,
      tagLabel: 'Public Notice',
      shouldPulse: false,
    },
    EVENT: {
      backgroundColor: '#38662D',
      textColor: '#FFFFFF',
      tagBackground: 'rgba(16, 38, 25, 0.35)',
      tagTextColor: '#FFFFFF',
      actionTextColor: '#F2F8EF',
      iconElement: <Bell className="w-3.5 h-3.5 shrink-0" />,
      tagLabel: 'Town Event',
      shouldPulse: false,
    },
  };

  let displayType = null;
  let displayMessage = '';
  let displayActionText = '';
  let displayActionLink = '#notice-board';

  if (activeAnnouncement) {
    displayType = styles[activeAnnouncement.type] ? activeAnnouncement.type : 'INFO';
    displayMessage = activeAnnouncement.title
      ? `${activeAnnouncement.title}: ${activeAnnouncement.message}`
      : activeAnnouncement.message;
    displayActionText = 'Read Full Notice';
    displayActionLink = '#notice-board';
  } else if (upcomingHoliday && upcomingHoliday.showInBanner !== false) {
    displayType = 'HOLIDAY';
    const dateText =
      upcomingHoliday.startDate === upcomingHoliday.endDate
        ? upcomingHoliday.startDate
        : `${upcomingHoliday.startDate} to ${upcomingHoliday.endDate}`;
    displayMessage = `${upcomingHoliday.title} (${dateText}) — ${upcomingHoliday.reason}`;
    displayActionText = 'View Notice Board';
    displayActionLink = '#notice-board';
  }

  // Hide banner cleanly when no active non-expired public alert or holiday exists
  if (!displayType) {
    return null;
  }

  const currentTheme = styles[displayType] || styles.INFO;

  return (
    <aside
      aria-label="Official Public Announcement"
      style={{
        backgroundColor: currentTheme.backgroundColor,
        position: 'relative',
        zIndex: 60,
      }}
    >
      <div className="section-container py-2 sm:py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-3 text-xs">
        <div className="flex items-start sm:items-center gap-2 min-w-0 flex-1">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide uppercase whitespace-nowrap shrink-0 mt-0.5 sm:mt-0 ${
              currentTheme.shouldPulse ? 'animate-pulse' : ''
            }`}
            style={{
              backgroundColor: currentTheme.tagBackground,
              color: currentTheme.tagTextColor,
            }}
          >
            {currentTheme.iconElement}
            {currentTheme.tagLabel}
          </span>

          <p
            className="font-medium text-xs leading-snug line-clamp-2 sm:truncate m-0"
            style={{ color: currentTheme.textColor }}
          >
            {displayMessage}
          </p>
        </div>

        <a
          href={displayActionLink}
          className="inline-flex items-center gap-1 font-semibold text-xs whitespace-nowrap shrink-0 self-start sm:self-center py-0.5 underline-offset-4 hover:underline transition-opacity"
          style={{ color: currentTheme.actionTextColor }}
        >
          <span>{displayActionText}</span>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        </a>
      </div>
    </aside>
  );
}
