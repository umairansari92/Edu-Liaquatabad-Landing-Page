'use client';

import React, { useState, useEffect } from 'react';
import {
  Calendar,
  AlertCircle,
  Info,
  Bell,
  CheckCircle2,
  Building2,
} from 'lucide-react';
import OfficialLogo from './OfficialLogo.jsx';
import SafeImage from './SafeImage.jsx';

/**
 * Formats internal administrative role strings into clear public-facing civic designations.
 */
function formatPublicAuthorityTitle(rawDesignation) {
  const cleaned = typeof rawDesignation === 'string' ? rawDesignation.trim() : '';
  if (!cleaned) {
    return 'Education Directorate Administration';
  }

  const normalizedUpper = cleaned.toUpperCase();
  if (
    normalizedUpper.includes('ROOT ADMINISTRATOR') ||
    normalizedUpper.includes('BREAK-GLASS') ||
    normalizedUpper.includes('ROOT_ADMIN') ||
    normalizedUpper.includes('PLATFORM ROOT')
  ) {
    return 'Education Directorate Administration';
  }
  if (normalizedUpper === 'SUPER_ADMIN') {
    return 'Director of Education Services';
  }
  if (normalizedUpper === 'ADMIN') {
    return 'Town Education Administration';
  }

  return cleaned;
}

/**
 * Splits multi-paragraph notice text cleanly while preserving every line of the original text.
 */
function splitNoticeParagraphs(rawMessage) {
  if (typeof rawMessage !== 'string') return [];
  return rawMessage
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

export default function ExecutiveAnnouncementCard({
  initialAnnouncement = null,
}) {
  const [activeAnnouncement, setActiveAnnouncement] = useState(initialAnnouncement);

  useEffect(() => {
    let isComponentMounted = true;

    async function refreshAnnouncement() {
      try {
        const statsResponse = await fetch('/api/v1/public/town-stats');
        if (statsResponse.ok) {
          const statsJsonPayload = await statsResponse.json();
          if (statsJsonPayload.success && statsJsonPayload.data && isComponentMounted) {
            setActiveAnnouncement(statsJsonPayload.data.activeAnnouncement || null);
          }
        }
      } catch (fetchError) {
        // Retain initial server-rendered announcement
      }
    }

    refreshAnnouncement();
    return () => {
      isComponentMounted = false;
    };
  }, []);

  if (!activeAnnouncement) {
    return null;
  }

  const categoryStyles = {
    CRITICAL: {
      badgeBackgroundColor: '#FEE2E2',
      badgeBorderColor: '#FCA5A5',
      badgeTextColor: '#B91C1C',
      iconElement: <AlertCircle className="w-3.5 h-3.5 shrink-0" />,
      label: 'Urgent Executive Order',
      shouldPulse: true,
    },
    HOLIDAY: {
      badgeBackgroundColor: '#E3F0DC',
      badgeBorderColor: '#C9DFBC',
      badgeTextColor: '#1B3E20',
      iconElement: <Calendar className="w-3.5 h-3.5 shrink-0" />,
      label: 'Official Gazetted Holiday',
      shouldPulse: false,
    },
    INFO: {
      badgeBackgroundColor: '#E3F0DC',
      badgeBorderColor: '#C9DFBC',
      badgeTextColor: '#1B3E20',
      iconElement: <Info className="w-3.5 h-3.5 shrink-0" />,
      label: 'Departmental Directive',
      shouldPulse: false,
    },
    EVENT: {
      badgeBackgroundColor: '#E3F0DC',
      badgeBorderColor: '#C9DFBC',
      badgeTextColor: '#1B3E20',
      iconElement: <Bell className="w-3.5 h-3.5 shrink-0" />,
      label: 'Town Educational Event',
      shouldPulse: false,
    },
  };

  const currentCategory =
    categoryStyles[activeAnnouncement.type] || categoryStyles.INFO;
  const publicAuthorityTitle = formatPublicAuthorityTitle(
    activeAnnouncement.announcerDesignation
  );
  const messageParagraphs = splitNoticeParagraphs(activeAnnouncement.message);

  return (
    <section
      id="announcement"
      className="section-padding"
      style={{ backgroundColor: '#F8FAF7' }}
    >
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <span className="section-label justify-center">
            <Building2 className="w-3.5 h-3.5 shrink-0" />
            Town Directorate Notice
          </span>
          <h2 className="section-heading mt-1" style={{ fontFamily: 'var(--font-inter)' }}>
            Executive Leadership Bulletin
          </h2>
          <p className="text-sm sm:text-base mt-2.5 leading-relaxed" style={{ color: '#445668' }}>
            Authoritative directives, gazette orders, and official notices issued
            directly by the Town Education Directorate.
          </p>
        </div>

        {/* Master Announcement Card */}
        <article
          className="rounded-3xl p-5 sm:p-8 lg:p-10 relative overflow-hidden"
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid rgba(75, 127, 58, 0.16)',
            boxShadow: '0 14px 36px rgba(16, 38, 25, 0.06)',
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-start">
            {/* Issuing Authority Panel */}
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-center sm:items-center lg:items-start text-center sm:text-left gap-4 pb-6 lg:pb-0 lg:pr-8 border-b lg:border-b-0 lg:border-r border-[#4B7F3A]/15">
              <div className="relative shrink-0">
                {activeAnnouncement.announcerPhotoUrl ? (
                  <div
                    className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden shadow-sm"
                    style={{
                      border: '2px solid #C9DFBC',
                      backgroundColor: '#F2F8EF',
                    }}
                  >
                    <SafeImage
                      src={activeAnnouncement.announcerPhotoUrl}
                      alt={activeAnnouncement.announcerName || 'Education Directorate Authority'}
                      fallbackVariant="avatar"
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl flex items-center justify-center p-3 shadow-sm"
                    style={{
                      backgroundColor: '#F2F8EF',
                      border: '1.5px solid #C9DFBC',
                    }}
                  >
                    <OfficialLogo
                      variant="custom"
                      useTransparent={true}
                      className="w-14 h-14 sm:w-16 sm:h-16"
                      alt="TMC Liaquatabad Official Emblem"
                    />
                  </div>
                )}

                <div
                  className="absolute -bottom-1.5 -right-1.5 p-1 rounded-full shadow-sm"
                  style={{ backgroundColor: '#38662D' }}
                  aria-hidden="true"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                </div>
              </div>

              <div className="min-w-0">
                <h3
                  className="text-base sm:text-lg font-bold leading-snug"
                  style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
                >
                  {activeAnnouncement.announcerName || 'Municipal Education Office'}
                </h3>
                <p
                  className="text-xs sm:text-sm font-semibold mt-0.5 leading-snug m-0"
                  style={{ color: '#38662D' }}
                >
                  {publicAuthorityTitle}
                </p>
                <p
                  className="text-xs mt-1 leading-snug m-0"
                  style={{ color: '#4E6275' }}
                >
                  Education Directorate • Liaquatabad Town Centre
                </p>

                <div
                  className="mt-3 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide inline-flex items-center gap-1.5"
                  style={{
                    backgroundColor: '#F2F8EF',
                    color: '#1B3E20',
                    border: '1px solid #C9DFBC',
                  }}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: '#38662D' }} />
                  <span>Verified Municipal Notice</span>
                </div>
              </div>
            </div>

            {/* Official Notice Body */}
            <div className="lg:col-span-8 flex flex-col justify-between min-w-0">
              <div>
                {/* Category & Effective Date Metadata */}
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase ${
                      currentCategory.shouldPulse ? 'animate-pulse' : ''
                    }`}
                    style={{
                      backgroundColor: currentCategory.badgeBackgroundColor,
                      border: `1px solid ${currentCategory.badgeBorderColor}`,
                      color: currentCategory.badgeTextColor,
                    }}
                  >
                    {currentCategory.iconElement}
                    {currentCategory.label}
                  </span>

                  {activeAnnouncement.eventDate && (
                    <span
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
                      style={{
                        backgroundColor: '#F2F8EF',
                        border: '1px solid rgba(75, 127, 58, 0.18)',
                        color: '#1B3E20',
                      }}
                    >
                      <Calendar className="w-3.5 h-3.5 shrink-0" style={{ color: '#38662D' }} />
                      <span>Effective Date: {activeAnnouncement.eventDate}</span>
                    </span>
                  )}
                </div>

                {/* Directive Headline */}
                <h3
                  className="text-xl sm:text-2xl font-extrabold leading-snug tracking-tight"
                  style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
                >
                  {activeAnnouncement.title}
                </h3>

                {/* Long-Form Notice Copy with Structured Paragraph Rhythm */}
                <div className="mt-4 space-y-3.5 max-w-[68ch]">
                  {messageParagraphs.length > 0 ? (
                    messageParagraphs.map((paragraphText, paragraphIndex) => (
                      <p
                        key={paragraphIndex}
                        className="text-sm sm:text-base leading-relaxed whitespace-pre-line m-0"
                        style={{ color: '#334155' }}
                      >
                        {paragraphText}
                      </p>
                    ))
                  ) : (
                    <p
                      className="text-sm sm:text-base leading-relaxed whitespace-pre-line m-0"
                      style={{ color: '#334155' }}
                    >
                      {activeAnnouncement.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Gazette Metadata Footer */}
              <div
                className="mt-6 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                style={{ borderTop: '1px solid rgba(75, 127, 58, 0.14)' }}
              >
                <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5" style={{ color: '#4E6275' }}>
                  <span className="font-medium">Government Gazette Reference:</span>
                  <strong className="font-mono text-xs" style={{ color: '#102033' }}>
                    DMC-LQT/EDU/{new Date().getFullYear()}
                  </strong>
                </div>

                <span
                  className="text-xs font-semibold shrink-0"
                  style={{ color: '#38662D' }}
                >
                  Official Public Education Gateway
                </span>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
