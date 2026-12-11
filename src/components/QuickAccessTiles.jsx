'use client';

import React from 'react';
import {
  School,
  Bell,
  FileText,
  BookOpen,
  BarChart2,
  Calendar,
  ClipboardList,
  LogIn,
} from 'lucide-react';
import { PORTAL_URL } from '../lib/siteConfig.js';

export default function QuickAccessTiles() {
  const portalUrl = PORTAL_URL;

  const tiles = [
    {
      icon: School,
      title: 'School Directory',
      description: 'Find local government schools',
      href: '#schools',
    },
    {
      icon: Bell,
      title: 'Latest Notices',
      description: 'Public announcements',
      href: '#notices',
    },
    {
      icon: FileText,
      title: 'Directorate Directives',
      description: 'Official town orders',
      href: '#announcement',
    },
    {
      icon: BookOpen,
      title: 'Textbooks & Syllabus',
      description: 'Free Sindh Textbook PDFs',
      href: '/ebooks',
    },
    {
      icon: BarChart2,
      title: 'Exam Results',
      description: 'Student report card portal',
      href: `${portalUrl}/login`,
    },
    {
      icon: Calendar,
      title: 'Academic Calendar',
      description: 'Summits & official events',
      href: '#events',
    },
    {
      icon: ClipboardList,
      title: 'Student Admission',
      description: 'Verification & enrollment',
      href: `${portalUrl}/register-student`,
    },
    {
      icon: LogIn,
      title: 'Teacher & Staff Login',
      description: 'Faculty sign-in portal',
      href: `${portalUrl}/login`,
    },
  ];

  return (
    <section
      id="quick-access"
      className="section-padding"
      style={{ backgroundColor: '#F8FAF7' }}
    >
      <div className="section-container">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10 text-center max-w-2xl mx-auto">
          <span className="section-label justify-center">
            <span
              className="w-1.5 h-1.5 rounded-full inline-block"
              style={{ backgroundColor: '#4B7F3A' }}
            />
            Quick Services
          </span>
          <h2 className="section-heading" style={{ fontFamily: 'var(--font-inter)' }}>
            Frequently Accessed Services
          </h2>
          <p className="mt-2 text-sm sm:text-base" style={{ color: '#445668' }}>
            Fast access to essential civic education resources
          </p>
        </div>

        {/* Responsive Tiles Grid */}
        <div className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {tiles.map((tileItem) => {
            const Icon = tileItem.icon;

            return (
              <a
                key={tileItem.title}
                href={tileItem.href}
                className="glass-card glass-card-interactive p-4 sm:p-5 flex flex-col gap-3 min-h-[116px] min-w-0 no-underline group"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors group-hover:bg-[#E3F0DC]"
                  style={{ backgroundColor: 'rgba(75,127,58,0.10)' }}
                >
                  <Icon className="w-5 h-5" style={{ color: '#38662D' }} />
                </div>
                <div className="min-w-0">
                  <h3
                    className="font-bold text-sm leading-snug group-hover:text-[#38662D] transition-colors"
                    style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
                  >
                    {tileItem.title}
                  </h3>
                  <p className="text-xs mt-1 leading-snug m-0" style={{ color: '#4E6275' }}>
                    {tileItem.description}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
