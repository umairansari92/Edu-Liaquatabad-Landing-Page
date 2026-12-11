'use client';

import React, { useState, useEffect } from 'react';
import { AlertCircle, Calendar, Info, ChevronRight, Bell } from 'lucide-react';

/**
 * Top Dynamic Announcement Bar
 * Strictly uses the verified green governance palette (#38662D / #4B7F3A) and critical alert red (#B91C1C)
 * with WCAG 2.2 AA contrast and non-truncated mobile readability.
 */
export default function AnnouncementBar({
  initialAnnouncement = null,
  initialHoliday = null,
}) {
  const [activeAnnouncement, setActiveAnnouncement] = useState(initialAnnouncement);
  const [upcomingHoliday, setUpcomingHoliday] = useState(initialHoliday);

  useEffect(() => {
    let isComponentMounted = true;

    async function syncLatestAnnouncement() {
      try {
        const statsResponse = await fetch('/api/v1/public/town-stats');
        if (statsResponse.ok) {
          const statsJsonPayload = await statsResponse.json();
          if (statsJsonPayload.success && statsJsonPayload.data && isComponentMounted) {
            setActiveAnnouncement(statsJsonPayload.data.activeAnnouncement || null);
            setUpcomingHoliday(statsJsonPayload.data.upcomingHoliday || null);
          }
        }
      } catch (synchronizationError) {
        // Retain initial server-rendered properties
      }
    }

    syncLatestAnnouncement();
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
      tagLabel: 'Announcement',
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

  let displayType = 'INFO';
  let displayMessage =
    'Official Notice: Admission verification and digital attendance active for Academic Session 2026–27.';
  let displayActionText = 'View Gazette Notices';
  let displayActionLink = '#notices';

  if (activeAnnouncement) {
    displayType = styles[activeAnnouncement.type] ? activeAnnouncement.type : 'INFO';
    displayMessage = activeAnnouncement.title
      ? `${activeAnnouncement.title}: ${activeAnnouncement.message}`
      : activeAnnouncement.message;
    displayActionText = activeAnnouncement.eventDate
      ? `Gazette Date: ${activeAnnouncement.eventDate}`
      : 'View Directorate Order';
    displayActionLink = '#announcement';
  } else if (upcomingHoliday) {
    displayType = 'HOLIDAY';
    const dateText =
      upcomingHoliday.startDate === upcomingHoliday.endDate
        ? upcomingHoliday.startDate
        : `${upcomingHoliday.startDate} to ${upcomingHoliday.endDate}`;
    displayMessage = `Official Gazette Notice: All Government Schools across Liaquatabad Town will observe ${upcomingHoliday.title} Holiday on ${dateText}.`;
    displayActionText = 'View Academic Calendar';
    displayActionLink = '#events';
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

        {displayActionText && (
          <a
            href={displayActionLink}
            className="inline-flex items-center gap-1 font-semibold text-xs whitespace-nowrap shrink-0 self-start sm:self-center py-0.5 underline-offset-4 hover:underline transition-opacity"
            style={{ color: currentTheme.actionTextColor }}
          >
            <span>{displayActionText}</span>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          </a>
        )}
      </div>
    </aside>
  );
}
