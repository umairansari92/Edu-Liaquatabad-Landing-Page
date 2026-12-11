'use client';

import React from 'react';
import Link from 'next/link';
import { BookOpen, FileText, GraduationCap, ArrowRight, ExternalLink } from 'lucide-react';
import { PORTAL_URL } from '../lib/siteConfig.js';

export default function ResourceLibrary() {
  const portalUrl = PORTAL_URL;

  const resourceCategories = [
    {
      icon: BookOpen,
      title: 'Sindh Curriculum Guide',
      badge: 'Classes ECCE–XII',
      description: 'Browse subjects and Urdu, English & Sindhi instruction mediums',
      href: '/ebooks',
    },
    {
      icon: FileText,
      title: 'Official Circulars & Orders',
      badge: 'Portal Archive',
      description: 'School notices and official circulars distributed inside the portal',
      href: `${portalUrl}/login`,
    },
    {
      icon: GraduationCap,
      title: 'Homework & Syllabi',
      badge: 'Student & Parent Access',
      description: 'Verified class homework and academic schedules per enrolled school',
      href: `${portalUrl}/login`,
    },
  ];

  return (
    <section
      id="resources"
      className="section-padding"
      style={{ backgroundColor: '#F2F8EF' }}
    >
      <div className="section-container">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <span className="section-label">
              <span
                className="w-1.5 h-1.5 rounded-full inline-block"
                style={{ backgroundColor: '#4B7F3A' }}
              />
              Public Education Resources
            </span>
            <h2 className="section-heading" style={{ fontFamily: 'var(--font-inter)' }}>
              Sindh Education Resource Hub
            </h2>
            <p className="mt-2 text-sm sm:text-base m-0" style={{ color: '#445668' }}>
              Curriculum overview for Sindh Textbook Board subjects and direct pathways to
              verified school documents inside the portal.
            </p>
          </div>
          <Link href="/ebooks" className="btn-primary text-xs sm:text-sm shrink-0 self-start sm:self-auto">
            <span>Open Curriculum Guide</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>
        </div>

        {/* Resource Access Cards (Zero Fake Counts / Zero Dead Downloads) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {resourceCategories.map((categoryItem) => {
            const Icon = categoryItem.icon;

            return (
              <a
                key={categoryItem.title}
                href={categoryItem.href}
                className="glass-card glass-card-interactive p-5 sm:p-6 flex flex-col justify-between gap-4 no-underline group bg-white"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors group-hover:bg-[#E3F0DC]"
                      style={{ backgroundColor: 'rgba(75,127,58,0.10)' }}
                    >
                      <Icon className="w-5 h-5" style={{ color: '#38662D' }} />
                    </div>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#F2F8EF] text-[#1B3E20] border border-[#C9DFBC]">
                      {categoryItem.badge}
                    </span>
                  </div>

                  <h3
                    className="font-bold text-base group-hover:text-[#38662D] transition-colors m-0"
                    style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
                  >
                    {categoryItem.title}
                  </h3>
                  <p className="text-xs sm:text-sm mt-1.5 m-0 leading-relaxed" style={{ color: '#445668' }}>
                    {categoryItem.description}
                  </p>
                </div>

                <div
                  className="pt-3 flex items-center justify-between text-xs font-bold"
                  style={{
                    borderTop: '1px solid rgba(75,127,58,0.12)',
                    color: '#38662D',
                  }}
                >
                  <span>Open Resource</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
