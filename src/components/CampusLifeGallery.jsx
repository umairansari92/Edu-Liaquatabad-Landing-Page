'use client';

import React from 'react';
import { Camera, ShieldCheck, FlaskConical, BookOpen, Sun, HeartHandshake } from 'lucide-react';

const schoolLifePillars = [
  {
    icon: FlaskConical,
    category: 'Science & Computers',
    title: 'Practical Classroom Learning',
    description:
      'Schools focus on clear science lessons, classroom demonstrations, and basic computer skills.',
  },
  {
    icon: BookOpen,
    category: 'Reading & Writing',
    title: 'Urdu, English & Sindhi Learning',
    description:
      'Students learn in Urdu, English, and Sindhi using official Sindh textbooks.',
  },
  {
    icon: Sun,
    category: 'Daily Routines',
    title: 'Consistent School Hours',
    description:
      'Every school follows regular daily school hours, attendance checks, and clean water access.',
  },
  {
    icon: HeartHandshake,
    category: 'Student Safety',
    title: 'Safe, Respectful Campuses',
    description:
      'We protect student privacy and never share personal student details or photos publicly without permission.',
  },
];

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
            Student Life &amp; Privacy
          </span>
          <h2 className="section-heading mt-1" style={{ fontFamily: 'var(--font-inter)' }}>
            What Matters Inside Our Schools
          </h2>
          <p className="text-sm sm:text-base mt-2.5 leading-relaxed m-0" style={{ color: '#445668' }}>
            Every campus focuses on safe classrooms, practical learning, and protecting
            student privacy.
          </p>
        </div>

        {/* School Environment Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {schoolLifePillars.map((item) => {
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

        {/* Clear Photo Policy Note */}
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
            Real photos from local campuses will be shared here once approved by the
            Education Department. We never use generic stock photos in place of our schools.
          </span>
        </div>
      </div>
    </section>
  );
}
