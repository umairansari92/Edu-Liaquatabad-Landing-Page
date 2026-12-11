'use client';

import React, { useState } from 'react';
import { Bell, FileText, ClipboardCheck, ArrowRight, X } from 'lucide-react';
import { PORTAL_URL } from '../lib/siteConfig.js';

const notices = [
  {
    id: 1,
    type: 'CIRCULAR',
    title: 'School Timing Notification — Winter Schedule 2026',
    date: '30 August 2026',
    audience: 'Town Wide',
    dot: 'green',
    summary:
      'Updated morning and afternoon arrival windows take effect across all municipal primary and secondary campuses in Liaquatabad Town.',
  },
  {
    id: 2,
    type: 'MEETING',
    title: 'Monthly HM & Teachers Coordination Meeting',
    date: '29 August 2026',
    audience: 'Teachers',
    dot: 'green',
    summary:
      'Head Masters and cluster supervisors review attendance compliance, syllabus pacing, and parent link verifications.',
  },
  {
    id: 3,
    type: 'CIRCULAR',
    title: 'Academic Circular — Mid-Term Examination Schedule',
    date: '28 August 2026',
    audience: 'All Schools',
    dot: 'green',
    summary:
      'Centralized examination timetables and marksheet submission deadlines published for municipal schools.',
  },
  {
    id: 4,
    type: 'NOTICE',
    title: 'Attendance Verification Deadline — September 2026',
    date: '27 August 2026',
    audience: 'HMs & Supervisors',
    dot: 'amber',
    summary:
      'Monthly student and staff attendance registers must be reconciled before close of reporting window.',
  },
  {
    id: 5,
    type: 'CIRCULAR',
    title: 'Official Gazette: Defence Day Holiday — 6 September 2026',
    date: '25 August 2026',
    audience: 'All Schools',
    dot: 'green',
    summary:
      'All municipal schools under TMC Liaquatabad Education Department remain closed in observance of Defence Day.',
  },
];

const dotColors = {
  green: '#4B7F3A',
  amber: '#B45309',
};

const typeIcons = {
  CIRCULAR: FileText,
  MEETING: ClipboardCheck,
  NOTICE: Bell,
};

export default function PublicNotices() {
  const portalUrl = PORTAL_URL;
  const [selectedNotice, setSelectedNotice] = useState(null);

  return (
    <section
      id="notices"
      className="section-padding"
      style={{ backgroundColor: '#F2F8EF' }}
    >
      <div className="section-container">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <span className="section-label">
              <span
                className="w-1.5 h-1.5 rounded-full inline-block"
                style={{ backgroundColor: '#4B7F3A' }}
              />
              Official Communications
            </span>
            <h2 className="section-heading" style={{ fontFamily: 'var(--font-inter)' }}>
              Latest Notices &amp; Circulars
            </h2>
          </div>
          <a href={`${portalUrl}/login`} className="btn-accent text-xs sm:text-sm shrink-0">
            <span>View All Notices in Portal</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </a>
        </div>

        {/* Notice Accordion List */}
        <div
          className="rounded-2xl overflow-hidden bg-white shadow-sm"
          style={{
            border: '1px solid rgba(75,127,58,0.16)',
          }}
        >
          {notices.map((noticeItem, noticeIndex) => {
            const Icon = typeIcons[noticeItem.type] || Bell;
            const dotColor = dotColors[noticeItem.dot] || '#4B7F3A';
            const isLast = noticeIndex === notices.length - 1;
            const isExpanded = selectedNotice?.id === noticeItem.id;

            return (
              <div
                key={noticeItem.id}
                style={{
                  borderBottom: isLast ? 'none' : '1px solid rgba(75,127,58,0.12)',
                }}
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => setSelectedNotice(isExpanded ? null : noticeItem)}
                  className="w-full min-h-[64px] text-left flex items-center gap-3.5 sm:gap-4 px-4 sm:px-6 py-4 hover:bg-[#F8FAF7] transition-colors group cursor-pointer"
                >
                  {/* Type Icon */}
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: '#F2F8EF', border: '1px solid #C9DFBC' }}
                  >
                    <Icon className="w-4 h-4" style={{ color: '#38662D' }} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start sm:items-center gap-2 mb-0.5">
                      <span
                        className="w-2 h-2 rounded-full shrink-0 mt-1.5 sm:mt-0"
                        style={{ backgroundColor: dotColor }}
                        aria-hidden="true"
                      />
                      <p
                        className="font-bold text-sm leading-snug line-clamp-2 sm:truncate m-0"
                        style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
                      >
                        {noticeItem.title}
                      </p>
                    </div>
                    <p className="text-xs m-0" style={{ color: '#4E6275' }}>
                      {noticeItem.date} · {noticeItem.audience}
                    </p>
                  </div>

                  {/* Expand / Collapse Chevron */}
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isExpanded ? 'rotate-90' : 'group-hover:translate-x-1'
                    }`}
                    style={{ color: '#38662D' }}
                  />
                </button>

                {isExpanded && (
                  <div
                    className="px-4 sm:px-6 pb-4 pt-3 flex items-start justify-between gap-4 text-xs sm:text-sm"
                    style={{
                      color: '#334155',
                      backgroundColor: '#F8FAF7',
                      borderTop: '1px solid rgba(75,127,58,0.10)',
                    }}
                  >
                    <p className="leading-relaxed m-0 max-w-3xl">{noticeItem.summary}</p>
                    <button
                      type="button"
                      onClick={() => setSelectedNotice(null)}
                      aria-label="Close notice details"
                      className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-white border border-[#4B7F3A]/15 text-[#445668] cursor-pointer shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
