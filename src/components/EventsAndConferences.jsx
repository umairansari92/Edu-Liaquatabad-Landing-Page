'use client';

import React, { useState, useEffect } from 'react';
import { Calendar, Bell, ExternalLink, Info } from 'lucide-react';
import { PORTAL_URL } from '../lib/siteConfig.js';
import {
  getKarachiTodayYmd,
  sanitizePublicAnnouncement,
  sanitizePublicHoliday,
} from '../lib/publicData.js';

/**
 * 09 — School Calendar & Upcoming Holidays
 * Shows active public holidays and scheduled town-wide events from the backend.
 */
export default function EventsAndConferences({
  initialHoliday = null,
  initialAnnouncement = null,
}) {
  const portalUrl = PORTAL_URL;

  const [holiday, setHoliday] = useState(() =>
    sanitizePublicHoliday(initialHoliday, getKarachiTodayYmd())
  );
  const [eventAnnouncement, setEventAnnouncement] = useState(() => {
    const clean = sanitizePublicAnnouncement(initialAnnouncement);
    return clean && clean.type === 'EVENT' ? clean : null;
  });

  useEffect(() => {
    let isMounted = true;

    async function loadCalendar() {
      const [statsRes, annRes] = await Promise.allSettled([
        fetch('/api/v1/public/town-stats'),
        fetch('/api/v1/announcements/active'),
      ]);

      if (!isMounted) return;

      if (statsRes.status === 'fulfilled' && statsRes.value.ok) {
        try {
          const json = await statsRes.value.json();
          if (json?.success && json?.data && isMounted) {
            setHoliday(
              sanitizePublicHoliday(json.data.upcomingHoliday, getKarachiTodayYmd())
            );
          }
        } catch {
          // Retain initial state
        }
      }

      if (annRes.status === 'fulfilled' && annRes.value.ok) {
        try {
          const annJson = await annRes.value.json();
          if (annJson?.success && isMounted) {
            const clean = sanitizePublicAnnouncement(annJson.data);
            setEventAnnouncement(clean && clean.type === 'EVENT' ? clean : null);
          }
        } catch {
          // Retain initial state
        }
      }
    }

    loadCalendar();
    return () => {
      isMounted = false;
    };
  }, []);

  const hasCalendarItems = Boolean(holiday || eventAnnouncement);

  return (
    <section
      id="events"
      className="section-padding"
      style={{ backgroundColor: '#F8FAF7' }}
    >
      <div className="section-container">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <span className="section-label">
              <Calendar className="w-3.5 h-3.5 shrink-0" style={{ color: '#4B7F3A' }} />
              School Calendar
            </span>
            <h2 className="section-heading mt-1" style={{ fontFamily: 'var(--font-inter)' }}>
              Holidays &amp; Upcoming Events
            </h2>
            <p className="text-sm sm:text-base mt-2 m-0 leading-relaxed" style={{ color: '#445668' }}>
              Current public holidays and scheduled town-wide events announced by the
              Education Department.
            </p>
          </div>

          <a href={`${portalUrl}/login`} className="btn-accent text-xs sm:text-sm shrink-0">
            <span>View School Schedules in Portal</span>
            <ExternalLink className="w-4 h-4 shrink-0" />
          </a>
        </div>

        {hasCalendarItems ? (
          <div className="space-y-4">
            {holiday && (
              <article
                className="glass-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white"
                style={{ borderRadius: '20px' }}
              >
                <div className="flex items-start gap-4 min-w-0">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: '#E3F0DC', border: '1px solid #C9DFBC' }}
                  >
                    <Calendar className="w-6 h-6" style={{ color: '#38662D' }} />
                  </div>
                  <div className="min-w-0">
                    <span
                      className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wide mb-1.5"
                      style={{
                        backgroundColor: '#F2F8EF',
                        color: '#1B3E20',
                        border: '1px solid #C9DFBC',
                      }}
                    >
                      {String(holiday.holidayType || 'PUBLIC HOLIDAY').replace(/_/g, ' ')}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold m-0" style={{ color: '#102033' }}>
                      {holiday.title}
                    </h3>
                    <p className="text-sm mt-1 m-0" style={{ color: '#445668' }}>
                      {holiday.reason}
                    </p>
                  </div>
                </div>
                <div className="text-xs sm:text-sm font-bold shrink-0 sm:text-right" style={{ color: '#38662D' }}>
                  {holiday.startDate === holiday.endDate
                    ? holiday.startDate
                    : `${holiday.startDate} – ${holiday.endDate}`}
                </div>
              </article>
            )}

            {eventAnnouncement && (
              <article
                className="glass-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white"
                style={{ borderRadius: '20px' }}
              >
                <div className="flex items-start gap-4 min-w-0">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: '#E3F0DC', border: '1px solid #C9DFBC' }}
                  >
                    <Bell className="w-6 h-6" style={{ color: '#38662D' }} />
                  </div>
                  <div className="min-w-0">
                    <span
                      className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wide mb-1.5"
                      style={{
                        backgroundColor: '#F2F8EF',
                        color: '#1B3E20',
                        border: '1px solid #C9DFBC',
                      }}
                    >
                      Upcoming Event
                    </span>
                    <h3 className="text-base sm:text-lg font-bold m-0" style={{ color: '#102033' }}>
                      {eventAnnouncement.title}
                    </h3>
                    <p className="text-sm mt-1 m-0 line-clamp-2" style={{ color: '#445668' }}>
                      {eventAnnouncement.message}
                    </p>
                  </div>
                </div>
                {eventAnnouncement.eventDate && (
                  <div className="text-xs sm:text-sm font-bold shrink-0 sm:text-right" style={{ color: '#38662D' }}>
                    {eventAnnouncement.eventDate}
                  </div>
                )}
              </article>
            )}
          </div>
        ) : (
          <div
            className="glass-card p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white"
            style={{ borderRadius: '20px' }}
          >
            <div className="flex items-start gap-3.5">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: '#F2F8EF', border: '1px solid #C9DFBC' }}
              >
                <Info className="w-5 h-5" style={{ color: '#38662D' }} />
              </div>
              <div>
                <h3 className="text-base font-bold m-0" style={{ color: '#102033' }}>
                  No Upcoming Holidays or Events
                </h3>
                <p className="text-xs sm:text-sm mt-1 m-0 leading-relaxed" style={{ color: '#445668' }}>
                  Scheduled public holidays and town-wide events will show up here when
                  announced. To check your school&apos;s class timetable or exam schedule,
                  sign in to the school portal.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
