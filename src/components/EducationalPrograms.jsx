'use client';

import React from 'react';
import { Sparkles, Microscope, BookOpenCheck, Trophy, ArrowRight, Bell } from 'lucide-react';

const schoolPrograms = [
  {
    id: 'stem',
    icon: Microscope,
    tag: 'Science & Computers',
    title: 'Science & Digital Learning',
    summary:
      'Hands-on science lessons, classroom demonstrations, and basic computer skills in primary and secondary classes.',
    scopeNote: 'Primary, Elementary & Secondary Schools',
  },
  {
    id: 'literacy',
    icon: BookOpenCheck,
    tag: 'Reading & Writing',
    title: 'Urdu, English & Sindhi Reading',
    summary:
      'Guided reading corners, writing practice, and speaking activities in Urdu, English, and Sindhi across all grades.',
    scopeNote: 'All Classes (Kachi to Class XII)',
  },
  {
    id: 'sports',
    icon: Trophy,
    tag: 'Sports & Health',
    title: 'Sports & Student Health',
    summary:
      'Morning physical activity, school games, and basic health awareness to help students stay active and well.',
    scopeNote: 'Organized at Each School',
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
            Student Activities
          </span>
          <h2 className="section-heading mt-1" style={{ fontFamily: 'var(--font-inter)' }}>
            Learning &amp; Student Activities
          </h2>
          <p className="text-sm sm:text-base mt-2.5 leading-relaxed m-0" style={{ color: '#445668' }}>
            Core learning programs and student activities offered across public schools in
            Liaquatabad Town.
          </p>
        </div>

        {/* Program Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {schoolPrograms.map((program) => {
            const Icon = program.icon;
            return (
              <article
                key={program.id}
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
                      {program.tag}
                    </span>
                  </div>

                  <h3
                    className="text-base sm:text-lg font-bold leading-snug m-0"
                    style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
                  >
                    {program.title}
                  </h3>

                  <p className="text-sm mt-2.5 leading-relaxed m-0" style={{ color: '#445668' }}>
                    {program.summary}
                  </p>
                </div>

                <div
                  className="mt-5 pt-3.5 text-xs font-semibold"
                  style={{
                    borderTop: '1px solid rgba(75,127,58,0.12)',
                    color: '#38662D',
                  }}
                >
                  {program.scopeNote}
                </div>
              </article>
            );
          })}
        </div>

        {/* Link to Official Notice Board */}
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
              Check the Notice Board for upcoming town-wide events, competitions, and
              official dates.
            </p>
          </div>
          <a href="#notice-board" className="btn-secondary text-xs sm:text-sm shrink-0">
            <span>Go to Notice Board</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
}
