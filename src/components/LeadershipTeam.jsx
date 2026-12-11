'use client';

import React, { useState } from 'react';
import { ShieldCheck, Building2, Users, GraduationCap, Briefcase } from 'lucide-react';

const governanceTiers = [
  {
    id: 'directorate',
    category: 'ADMIN',
    tier: 'Tier 01 • Town Directorate',
    roleTitle: 'Town Education Office (DDO & Town Administration)',
    icon: Building2,
    scope: 'Liaquatabad Town Wide',
    responsibilities:
      'Oversees all active municipal schools, publishes town-wide notices and holiday schedules, manages school registration, and authorizes staff transfers.',
  },
  {
    id: 'supervisors',
    category: 'OVERSIGHT',
    tier: 'Tier 02 • Cluster Oversight',
    roleTitle: 'Supervisory Inspection Squad',
    icon: ShieldCheck,
    scope: 'Assigned School Clusters',
    responsibilities:
      'Conducts digital school inspections, reviews campus compliance and attendance trends across assigned clusters, and escalates operational needs to Town Administration.',
  },
  {
    id: 'headmasters',
    category: 'CAMPUS',
    tier: 'Tier 03 • Campus Leadership',
    roleTitle: 'School Head Masters (HMs)',
    icon: Briefcase,
    scope: 'Individual School Campus',
    responsibilities:
      'Leads daily school operations, verifies parent-student link requests, approves faculty attendance and leaves, manages timetables, and oversees examination integrity.',
  },
  {
    id: 'faculty',
    category: 'CAMPUS',
    tier: 'Tier 04 • Academic & Support Staff',
    roleTitle: 'Class Teachers & Support Personnel',
    icon: GraduationCap,
    scope: 'Assigned Classes & Campus Duty',
    responsibilities:
      'Maintains daily student attendance, assigns homework, enters verified exam marks, and supports safe campus operations alongside lower-grade support staff.',
  },
];

/**
 * 10 — Municipal Governance & Oversight Structure
 * Presents verified institutional roles and accountability hierarchy from docs/RBAC.md
 * without displaying fabricated officer names, years of experience, or stock photos.
 */
export default function LeadershipTeam() {
  const [activeTab, setActiveTab] = useState('ALL');

  const tabs = [
    { id: 'ALL', label: 'All Governance Tiers' },
    { id: 'ADMIN', label: 'Town Directorate' },
    { id: 'OVERSIGHT', label: 'Inspection Oversight' },
    { id: 'CAMPUS', label: 'School Leadership & Staff' },
  ];

  const filtered =
    activeTab === 'ALL'
      ? governanceTiers
      : governanceTiers.filter((item) => item.category === activeTab);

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
              Municipal Accountability Framework
            </span>
            <h2 className="section-heading mt-1" style={{ fontFamily: 'var(--font-inter)' }}>
              Education Governance &amp; Oversight Structure
            </h2>
            <p className="text-sm sm:text-base mt-2.5 leading-relaxed m-0" style={{ color: '#445668' }}>
              Each level of Liaquatabad Town&apos;s municipal education hierarchy operates
              within clear school-scoped permissions and auditable digital accountability.
            </p>
          </div>
        </div>

        {/* Accessible Filter Tabs */}
        <div
          role="group"
          aria-label="Filter governance tiers"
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

        {/* Governance Hierarchy Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {filtered.map((tierItem) => {
            const Icon = tierItem.icon;
            return (
              <article
                key={tierItem.id}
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
                      {tierItem.tier}
                    </span>
                  </div>

                  <h3
                    className="text-base sm:text-lg font-bold m-0 leading-snug"
                    style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
                  >
                    {tierItem.roleTitle}
                  </h3>

                  <p className="text-sm mt-2.5 leading-relaxed m-0" style={{ color: '#445668' }}>
                    {tierItem.responsibilities}
                  </p>
                </div>

                <div
                  className="mt-5 pt-3.5 flex items-center justify-between text-xs font-semibold"
                  style={{
                    borderTop: '1px solid rgba(75,127,58,0.12)',
                    color: '#38662D',
                  }}
                >
                  <span>Operational Boundary: {tierItem.scope}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
