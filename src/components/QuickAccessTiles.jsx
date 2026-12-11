'use client';

import React from 'react';
import {
  School,
  Bell,
  BookOpen,
  LogIn,
  ClipboardList,
  UserPlus,
  Calendar,
  FileCode2,
} from 'lucide-react';
import { PORTAL_URL } from '../lib/siteConfig.js';

export default function QuickAccessTiles() {
  const portalUrl = PORTAL_URL;

  const tiles = [
    {
      icon: School,
      title: 'School Directory',
      description: 'Browse verified government schools',
      href: '#schools',
    },
    {
      icon: Bell,
      title: 'Public Notice Board',
      description: 'Active town announcements & closures',
      href: '#notice-board',
    },
    {
      icon: BookOpen,
      title: 'Digital Textbook Guide',
      description: 'Sindh curriculum classes & mediums',
      href: '/ebooks',
    },
    {
      icon: LogIn,
      title: 'Portal Sign In',
      description: 'Students, parents, teachers & HMs',
      href: `${portalUrl}/login`,
    },
    {
      icon: ClipboardList,
      title: 'Student Admission',
      description: 'Self-registration & verification',
      href: `${portalUrl}/register-student`,
    },
    {
      icon: UserPlus,
      title: 'Faculty Onboarding',
      description: 'Teacher & staff account registration',
      href: `${portalUrl}/register-teacher`,
    },
    {
      icon: Calendar,
      title: 'Academic Calendar',
      description: 'Gazetted holidays & schedules',
      href: '#events',
    },
    {
      icon: FileCode2,
      title: 'System Documentation',
      description: 'Platform manuals & governance guides',
      href: '/documentation',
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
          <p className="mt-2 text-sm sm:text-base m-0" style={{ color: '#445668' }}>
            Direct access to publicly available civic resources and secure portal gateways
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
                    className="font-bold text-sm leading-snug group-hover:text-[#38662D] transition-colors m-0"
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
