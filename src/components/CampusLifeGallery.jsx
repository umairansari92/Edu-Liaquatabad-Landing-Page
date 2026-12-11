'use client';

import React from 'react';
import { Camera, ShieldCheck, FlaskConical, BookOpen, Sun, HeartHandshake } from 'lucide-react';

const campusFocusAreas = [
  {
    icon: FlaskConical,
    category: 'STEM & Computing',
    title: 'Practical Classrooms & Science Focus',
    description:
      'Schools prioritize structured science instruction, inquiry demonstrations, and foundational digital literacy.',
  },
  {
    icon: BookOpen,
    category: 'Multilingual Study',
    title: 'Reading & Textbook Access',
    description:
      'Aligned across Urdu, English, and Sindhi instruction mediums under Sindh curriculum guidelines.',
  },
  {
    icon: Sun,
    category: 'Campus Operations',
    title: 'Daily Campus Timings & Readiness',
    description:
      'Configured opening windows, attendance verification, and drinking water access monitored by campus HMs.',
  },
  {
    icon: HeartHandshake,
    category: 'Student Welfare',
    title: 'Safe, Verified Learning Spaces',
    description:
      'Student dignity and privacy are protected across all public communications with strict zero-PII media governance.',
  },
];

/**
 * 12 — Campus Standards & Safeguarded Media Notice
 * Eliminates misleading foreign stock photos previously captioned as local schools,
 * while retaining the campus-life section cleanly until verified municipal photography exists.
 */
export default function CampusLifeGallery() {
  return (
    <section
      id="gallery"
      className="section-padding"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div className="section-container">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className="section-label justify-center">
            <Camera className="w-3.5 h-3.5 shrink-0" style={{ color: '#4B7F3A' }} />
            Campus Standards &amp; Privacy Governance
          </span>
          <h2 className="section-heading mt-1" style={{ fontFamily: 'var(--font-inter)' }}>
            Inside Our Public School Environment
          </h2>
          <p className="text-sm sm:text-base mt-2.5 leading-relaxed m-0" style={{ color: '#445668' }}>
            Core learning standards upheld across Liaquatabad Town government campuses,
            paired with strict child-privacy safeguards for any public gallery photography.
          </p>
        </div>

        {/* Verified Campus Standards Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {campusFocusAreas.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="glass-card p-5 sm:p-6 flex flex-col gap-3.5 bg-[#F8FAF7]"
                style={{ borderRadius: '20px' }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: '#E3F0DC', border: '1px solid #C9DFBC' }}
                  >
                    <Icon className="w-5 h-5" style={{ color: '#38662D' }} />
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white text-[#1B3E20] border border-[#C9DFBC]">
                    {item.category}
                  </span>
                </div>
                <div>
                  <h3
                    className="text-sm sm:text-base font-bold leading-snug m-0"
                    style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm mt-1.5 leading-relaxed m-0" style={{ color: '#445668' }}>
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Transparent Media Notice */}
        <div
          className="mt-8 p-4 sm:p-5 rounded-2xl flex items-start sm:items-center gap-3 text-xs sm:text-sm"
          style={{
            backgroundColor: '#F2F8EF',
            border: '1px solid #C9DFBC',
            color: '#1B3E20',
          }}
        >
          <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5 sm:mt-0" style={{ color: '#38662D' }} />
          <span>
            Verified campus photography is published only after municipal authorization and
            student privacy review. Placeholder stock photos are never displayed as real
            school campuses.
          </span>
        </div>
      </div>
    </section>
  );
}
