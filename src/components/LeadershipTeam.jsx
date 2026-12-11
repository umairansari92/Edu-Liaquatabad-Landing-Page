'use client';

import React, { useState } from 'react';
import { Users, ShieldCheck, Award, MapPin, Briefcase } from 'lucide-react';
import { dynamicTeamData } from '../data/dynamicTeam.js';
import SafeImage from './SafeImage.jsx';

export default function LeadershipTeam() {
  const [activeTab, setActiveTab] = useState('ALL');

  const tabs = [
    { id: 'ALL', label: 'All Leadership' },
    { id: 'SUPERVISORS', label: 'Inspection Squad' },
    { id: 'HEAD_MASTERS', label: 'Head Masters' },
    { id: 'INVIGILATORS', label: 'Examination Board' },
  ];

  const filtered =
    activeTab === 'ALL'
      ? dynamicTeamData
      : dynamicTeamData.filter((teamMember) => teamMember.category === activeTab);

  return (
    <section
      id="team"
      className="section-padding"
      style={{ backgroundColor: '#F8FAF7' }}
    >
      <div className="section-container">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="section-label">
              <Users className="w-3.5 h-3.5 shrink-0" style={{ color: '#4B7F3A' }} />
              Administrative Governance & Field Leadership
            </span>
            <h2 className="section-heading mt-1" style={{ fontFamily: 'var(--font-inter)' }}>
              Supervisory Squad & Academic Council
            </h2>
            <p className="text-sm sm:text-base mt-2.5 leading-relaxed m-0" style={{ color: '#445668' }}>
              Meet the educational officers, supervisors, school head masters, and exam
              invigilators ensuring quality instruction and daily accountability across
              Liaquatabad Town.
            </p>
          </div>

          {/* DDO Card */}
          <div
            className="p-4 rounded-2xl flex items-center gap-3.5 shadow-sm shrink-0 self-start lg:self-auto"
            style={{
              backgroundColor: '#FFFFFF',
              border: '1.5px solid rgba(75, 127, 58, 0.20)',
            }}
          >
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold text-xs tracking-wider shadow-xs shrink-0"
              style={{ backgroundColor: '#38662D' }}
            >
              DDO
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider m-0" style={{ color: '#38662D' }}>
                Town Education Officer
              </p>
              <p className="text-sm font-bold m-0 mt-0.5" style={{ color: '#102033' }}>
                Muhammad Asif Khan (DDO)
              </p>
            </div>
          </div>
        </div>

        {/* Accessible Filter Tabs */}
        <div
          role="group"
          aria-label="Filter leadership roster by category"
          className="flex flex-wrap items-center gap-2 mb-8"
        >
          {tabs.map((tabOption) => {
            const isSelected = activeTab === tabOption.id;
            return (
              <button
                key={tabOption.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveTab(tabOption.id)}
                className="min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer"
                style={{
                  backgroundColor: isSelected ? '#38662D' : '#FFFFFF',
                  color: isSelected ? '#FFFFFF' : '#445668',
                  border: isSelected
                    ? '1px solid #38662D'
                    : '1px solid rgba(75,127,58,0.18)',
                  boxShadow: isSelected ? '0 4px 14px rgba(56,102,45,0.22)' : 'none',
                }}
              >
                {tabOption.label}
              </button>
            );
          })}
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filtered.map((teamMember) => (
            <article
              key={teamMember.id}
              className="glass-card glass-card-interactive p-5 sm:p-6 flex flex-col justify-between group"
              style={{
                borderRadius: '20px',
                backgroundColor: '#FFFFFF',
              }}
            >
              <div>
                {/* Avatar & Badge */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative shrink-0">
                    <div
                      className="relative w-16 h-16 rounded-2xl overflow-hidden shadow-xs"
                      style={{
                        border: '2px solid #C9DFBC',
                        backgroundColor: '#F2F8EF',
                      }}
                    >
                      <SafeImage
                        src={teamMember.avatar}
                        alt={teamMember.name}
                        fallbackVariant="avatar"
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div
                      className="absolute -bottom-1 -right-1 p-1 rounded-md text-white shadow-xs"
                      style={{ backgroundColor: '#38662D' }}
                      aria-hidden="true"
                    >
                      <ShieldCheck className="w-3 h-3" />
                    </div>
                  </div>
                  <div className="min-w-0">
                    <span
                      className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full"
                      style={{
                        backgroundColor: '#F2F8EF',
                        color: '#1B3E20',
                        border: '1px solid #C9DFBC',
                      }}
                    >
                      {teamMember.wing || teamMember.category}
                    </span>
                    <h3
                      className="text-base font-bold mt-1.5 transition-colors group-hover:text-[#38662D] leading-snug"
                      style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
                    >
                      {teamMember.name}
                    </h3>
                    <p className="text-xs font-medium mt-0.5 m-0 leading-snug" style={{ color: '#445668' }}>
                      {teamMember.designation}
                    </p>
                  </div>
                </div>

                {/* Details */}
                <div
                  className="space-y-1.5 pt-3 text-xs"
                  style={{ borderTop: '1px solid rgba(75,127,58,0.12)', color: '#445668' }}
                >
                  {teamMember.area && (
                    <div className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: '#4B7F3A' }} />
                      <span>{teamMember.area}</span>
                    </div>
                  )}
                  {teamMember.schoolName && (
                    <div className="flex items-start gap-2">
                      <Briefcase className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: '#4B7F3A' }} />
                      <span className="line-clamp-2">{teamMember.schoolName}</span>
                    </div>
                  )}
                  {teamMember.experience && (
                    <div className="flex items-start gap-2">
                      <Award className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: '#4B7F3A' }} />
                      <span>{teamMember.experience}</span>
                    </div>
                  )}
                </div>

                {teamMember.quote && (
                  <blockquote
                    className="mt-4 p-3 rounded-xl text-xs italic leading-relaxed m-0"
                    style={{
                      backgroundColor: '#F8FAF7',
                      border: '1px solid rgba(75,127,58,0.14)',
                      color: '#445668',
                    }}
                  >
                    “{teamMember.quote}”
                  </blockquote>
                )}
              </div>

              <div
                className="mt-5 pt-3 flex items-center justify-between text-[11px] font-semibold"
                style={{
                  borderTop: '1px solid rgba(75,127,58,0.12)',
                  color: '#38662D',
                }}
              >
                <span>Verified Public Officer</span>
                <span style={{ color: '#4E6275' }}>TMC Liaquatabad</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
