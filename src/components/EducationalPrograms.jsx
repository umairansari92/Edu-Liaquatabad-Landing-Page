'use client';

import React from 'react';
import { Sparkles, Microscope, BookOpenCheck, Trophy, ArrowRight, Bell } from 'lucide-react';

const departmentalPillars = [
  {
    id: 'stem',
    icon: Microscope,
    tag: 'STEM & Inquiry',
    title: 'Science & Digital Skills Initiatives',
    summary:
      'Schools coordinate practical classroom science demonstrations, foundational computing exposure, and analytical problem-solving across secondary and elementary grades.',
    scopeNote: 'Primary, Elementary & Secondary Campuses',
  },
  {
    id: 'literacy',
    icon: BookOpenCheck,
    tag: 'Oratory & Literacy',
    title: 'Urdu, English & Sindhi Reading Programs',
    summary:
      'Multilingual reading corners, handwriting drives, and classroom debates strengthen comprehension and communication across all three Sindh instruction mediums.',
    scopeNote: 'All Class Levels (ECCE – Class XII)',
  },
  {
    id: 'sports',
    icon: Trophy,
    tag: 'Athletics & Wellness',
    title: 'Physical Education & Healthy Campuses',
    summary:
      'Guided morning assemblies, physical fitness activities, and school health awareness support holistic student well-being throughout the academic session.',
    scopeNote: 'Scheduled by Individual Campuses',
  },
];

export default function EducationalPrograms() {
  return (
    <section
      id="programs"
      className="section-padding"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div className="section-container">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className="section-label justify-center">
            <Sparkles className="w-3.5 h-3.5 shrink-0" style={{ color: '#4B7F3A' }} />
            Academic &amp; Co-Curricular Focus
          </span>
          <h2 className="section-heading mt-1" style={{ fontFamily: 'var(--font-inter)' }}>
            Educational Programs &amp; Student Development
          </h2>
          <p className="text-sm sm:text-base mt-2.5 leading-relaxed m-0" style={{ color: '#445668' }}>
            Core learning and co-curricular focus areas supported across municipal
            government schools in Liaquatabad Town.
          </p>
        </div>

        {/* Departmental Program Pillars (Editorial — Zero Fabricated Dates or Stock Photos) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {departmentalPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.id}
                className="glass-card glass-card-interactive p-6 flex flex-col justify-between bg-[#F8FAF7]"
                style={{ borderRadius: '20px' }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: '#E3F0DC', border: '1px solid #C9DFBC' }}
                    >
                      <Icon className="w-5 h-5" style={{ color: '#38662D' }} />
                    </div>
                    <span
                      className="px-3 py-1 rounded-full text-[11px] font-bold"
                      style={{
                        backgroundColor: '#FFFFFF',
                        color: '#1B3E20',
                        border: '1px solid #C9DFBC',
                      }}
                    >
                      {pillar.tag}
                    </span>
                  </div>

                  <h3
                    className="text-base sm:text-lg font-bold leading-snug m-0"
                    style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
                  >
                    {pillar.title}
                  </h3>

                  <p className="text-sm mt-2.5 leading-relaxed m-0" style={{ color: '#445668' }}>
                    {pillar.summary}
                  </p>
                </div>

                <div
                  className="mt-5 pt-3.5 text-xs font-semibold"
                  style={{
                    borderTop: '1px solid rgba(75,127,58,0.12)',
                    color: '#38662D',
                  }}
                >
                  {pillar.scopeNote}
                </div>
              </article>
            );
          })}
        </div>

        {/* Link to Official Schedules on Notice Board */}
        <div
          className="mt-8 p-4 sm:p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{
            backgroundColor: '#F2F8EF',
            border: '1px solid #C9DFBC',
          }}
        >
          <div className="flex items-start sm:items-center gap-3">
            <Bell className="w-5 h-5 shrink-0 mt-0.5 sm:mt-0" style={{ color: '#38662D' }} />
            <p className="text-xs sm:text-sm m-0" style={{ color: '#1B3E20' }}>
              Official inter-school gala dates, schedules, and circulars appear on the
              Public Notice Board when announced by the Education Directorate.
            </p>
          </div>
          <a href="#notice-board" className="btn-secondary text-xs sm:text-sm shrink-0">
            <span>Check Notice Board</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
}
