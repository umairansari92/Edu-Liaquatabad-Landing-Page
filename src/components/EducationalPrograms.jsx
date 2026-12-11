'use client';

import React from 'react';
import { Award, Calendar, MapPin, Users, Sparkles, ArrowRight } from 'lucide-react';
import { dynamicProgramsData } from '../data/dynamicPrograms.js';
import SafeImage from './SafeImage.jsx';

export default function EducationalPrograms() {
  return (
    <section
      id="programs"
      className="section-padding"
      style={{ backgroundColor: '#F8FAF7' }}
    >
      <div className="section-container">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className="section-label justify-center">
            <Sparkles className="w-3.5 h-3.5 shrink-0" style={{ color: '#4B7F3A' }} />
            Town-Wide Co-Curricular & Academic Galas
          </span>
          <h2 className="section-heading mt-1" style={{ fontFamily: 'var(--font-inter)' }}>
            Educational Programs & Competitions
          </h2>
          <p className="text-sm sm:text-base mt-2.5 leading-relaxed" style={{ color: '#445668' }}>
            Fostering scientific innovation, public speaking, athletic excellence, and
            reading culture across all government schools in Liaquatabad Town.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {dynamicProgramsData.map((programItem) => (
            <article
              key={programItem.id}
              className="glass-card glass-card-interactive overflow-hidden flex flex-col justify-between group"
              style={{
                borderRadius: '22px',
                backgroundColor: '#FFFFFF',
              }}
            >
              <div>
                {/* Responsive 16:10 Cover Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F2F8EF]">
                  <SafeImage
                    src={programItem.image}
                    alt={programItem.title}
                    fallbackTitle={programItem.title}
                    sizes="(max-width: 767px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-900/10 to-transparent pointer-events-none"
                  />
                  <div className="absolute top-3 left-3 right-3 flex flex-wrap gap-2">
                    <span
                      className="px-3 py-1 rounded-full text-[11px] font-bold text-white shadow-sm"
                      style={{ backgroundColor: '#38662D' }}
                    >
                      {programItem.badge}
                    </span>
                    <span className="px-3 py-1 rounded-full text-[11px] font-semibold text-[#102033] bg-white/95 border border-slate-200/80 shadow-xs">
                      {programItem.category}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-5 sm:p-6">
                  <h3
                    className="text-lg sm:text-xl font-bold transition-colors group-hover:text-[#38662D] leading-snug"
                    style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
                  >
                    {programItem.title}
                  </h3>
                  <p className="text-sm mt-2.5 leading-relaxed m-0" style={{ color: '#445668' }}>
                    {programItem.description}
                  </p>

                  {/* Metadata */}
                  <div
                    className="mt-5 pt-4 space-y-2 text-xs"
                    style={{ borderTop: '1px solid rgba(75,127,58,0.12)', color: '#445668' }}
                  >
                    <div className="flex items-start gap-2">
                      <Calendar className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#4B7F3A' }} />
                      <span>
                        <strong>Date:</strong> {programItem.date}
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#4B7F3A' }} />
                      <span>
                        <strong>Host:</strong> {programItem.hostSchool}
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Users className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#4B7F3A' }} />
                      <span>
                        <strong>Eligibility:</strong> {programItem.targetGrades}
                      </span>
                    </div>
                  </div>

                  {/* Awards */}
                  <div
                    className="mt-4 p-3 rounded-xl text-xs flex items-start gap-2"
                    style={{
                      backgroundColor: '#F2F8EF',
                      border: '1px solid rgba(75,127,58,0.22)',
                      color: '#1B3E20',
                    }}
                  >
                    <Award className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#38662D' }} />
                    <span>
                      <strong>Recognition:</strong> {programItem.awards}
                    </span>
                  </div>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                <a
                  href="#schools"
                  className="btn-secondary w-full text-xs sm:text-sm"
                >
                  <span>View Participating Schools</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
