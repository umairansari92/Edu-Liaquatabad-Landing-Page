'use client';

import React, { useState } from 'react';
import { ShieldCheck, Building2, Users, GraduationCap, Briefcase } from 'lucide-react';

const schoolManagementTeams = [
  {
    id: 'town-office',
    category: 'TOWN',
    tier: 'Town Office',
    roleTitle: 'Town Education Officer (DDO) & Town Administration',
    icon: Building2,
    scope: 'Across Liaquatabad Town',
    responsibilities:
      'Coordinates public schools across the town, publishes public notices and holiday schedules, registers schools, and manages staff assignments.',
  },
  {
    id: 'supervisors',
    category: 'OVERSIGHT',
    tier: 'School Supervision',
    roleTitle: 'School Supervisors',
    icon: ShieldCheck,
    scope: 'Assigned Schools',
    responsibilities:
      'Visits assigned schools, reviews daily attendance and classroom needs, and helps solve day-to-day issues with the Town Education Office.',
  },
  {
    id: 'headmasters',
    category: 'SCHOOL',
    tier: 'School Leadership',
    roleTitle: 'Head Masters',
    icon: Briefcase,
    scope: 'Individual School',
    responsibilities:
      'Leads daily school operations, reviews parent link requests, approves staff attendance and leave, and oversees classes and exams.',
  },
  {
    id: 'staff',
    category: 'SCHOOL',
    tier: 'Classroom & Campus Team',
    roleTitle: 'Teachers & Non-Teaching Staff',
    icon: GraduationCap,
    scope: 'Classes & Campus',
    responsibilities:
      'Teachers record daily student attendance, share homework, and enter exam marks, while non-teaching staff help keep school campuses safe, clean, and welcoming.',
  },
];

/**
 * 10 — How Schools Are Managed
 * Clear, everyday overview of town and campus roles without invented personal names
 * or bureaucratic wording.
 */
export default function LeadershipTeam() {
  const [activeTab, setActiveTab] = useState('ALL');

  const tabs = [
    { id: 'ALL', label: 'All Teams' },
    { id: 'TOWN', label: 'Town Office' },
    { id: 'OVERSIGHT', label: 'School Supervision' },
    { id: 'SCHOOL', label: 'School Staff' },
  ];

  const filtered =
    activeTab === 'ALL'
      ? schoolManagementTeams
      : schoolManagementTeams.filter((item) => item.category === activeTab);

  return (
    <section
      id="governance"
      className="section-padding"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div id="team" className="section-container">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <span className="section-label">
              <Users className="w-3.5 h-3.5 shrink-0" style={{ color: '#4B7F3A' }} />
              How Our Schools Are Managed
            </span>
            <h2 className="section-heading mt-1" style={{ fontFamily: 'var(--font-inter)' }}>
              School Teams &amp; Leadership
            </h2>
            <p className="text-sm sm:text-base mt-2.5 leading-relaxed m-0" style={{ color: '#445668' }}>
              See how the Town Education Office, supervisors, Head Masters, teachers, and
              non-teaching staff work together to support students.
            </p>
          </div>
        </div>

        {/* Accessible Filter Tabs */}
        <div
          role="group"
          aria-label="Filter school teams"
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
                  backgroundColor: isSelected ? '#38662D' : '#F8FAF7',
                  color: isSelected ? '#FFFFFF' : '#445668',
                  border: isSelected
                    ? '1px solid #38662D'
                    : '1px solid rgba(75,127,58,0.18)',
                }}
              >
                {tabOption.label}
              </button>
            );
          })}
        </div>

        {/* Team Role Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {filtered.map((teamItem) => {
            const Icon = teamItem.icon;
            return (
              <article
                key={teamItem.id}
                className="glass-card glass-card-interactive p-6 flex flex-col justify-between bg-[#F8FAF7]"
                style={{ borderRadius: '20px' }}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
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
                      {teamItem.tier}
                    </span>
                  </div>

                  <h3
                    className="text-base sm:text-lg font-bold m-0 leading-snug"
                    style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
                  >
                    {teamItem.roleTitle}
                  </h3>

                  <p className="text-sm mt-2.5 leading-relaxed m-0" style={{ color: '#445668' }}>
                    {teamItem.responsibilities}
                  </p>
                </div>

                <div
                  className="mt-5 pt-3.5 flex items-center justify-between text-xs font-semibold"
                  style={{
                    borderTop: '1px solid rgba(75,127,58,0.12)',
                    color: '#38662D',
                  }}
                >
                  <span>Area of Work: {teamItem.scope}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
