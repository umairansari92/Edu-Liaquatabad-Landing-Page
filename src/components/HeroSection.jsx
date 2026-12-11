'use client';

import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  ArrowRight,
  School,
  Users,
  GraduationCap,
  Award,
  BookOpen,
} from 'lucide-react';
import OfficialLogo from './OfficialLogo.jsx';
import { PORTAL_URL } from '../lib/siteConfig.js';

export default function HeroSection({ initialMetrics = null }) {
  const portalUrl = PORTAL_URL;

  const [metrics, setMetrics] = useState({
    totalSchools: initialMetrics?.totalSchools
      ? `${initialMetrics.totalSchools}+`
      : '45+',
    enrolledStudents: initialMetrics?.enrolledStudents
      ? typeof initialMetrics.enrolledStudents === 'number'
        ? `${initialMetrics.enrolledStudents.toLocaleString()}+`
        : initialMetrics.enrolledStudents
      : '18,500+',
    totalTeachers: initialMetrics?.totalTeachers
      ? `${initialMetrics.totalTeachers}+`
      : '650+',
    passedOutGraduates: initialMetrics?.passedOutGraduates
      ? typeof initialMetrics.passedOutGraduates === 'number'
        ? `${initialMetrics.passedOutGraduates.toLocaleString()}+`
        : initialMetrics.passedOutGraduates
      : '50,000+',
    digitalAttendanceRate:
      initialMetrics?.overallAttendanceRate || '96.4%',
  });

  useEffect(() => {
    let isComponentMounted = true;

    async function synchronizePublicMetrics() {
      try {
        const statsResponse = await fetch('/api/v1/public/town-stats');
        if (statsResponse.ok) {
          const statsJsonPayload = await statsResponse.json();
          if (statsJsonPayload.success && statsJsonPayload.data && isComponentMounted) {
            const receivedData = statsJsonPayload.data;
            const liveMetrics = receivedData.metrics || {};
            setMetrics({
              totalSchools: liveMetrics.totalSchools
                ? `${liveMetrics.totalSchools}+`
                : receivedData.totalSchools || '45+',
              enrolledStudents: liveMetrics.enrolledStudents
                ? typeof liveMetrics.enrolledStudents === 'number'
                  ? `${liveMetrics.enrolledStudents.toLocaleString()}+`
                  : liveMetrics.enrolledStudents
                : receivedData.enrolledStudents || '18,500+',
              totalTeachers: liveMetrics.totalTeachers
                ? `${liveMetrics.totalTeachers}+`
                : receivedData.totalTeachers || '650+',
              passedOutGraduates: liveMetrics.passedOutGraduates
                ? typeof liveMetrics.passedOutGraduates === 'number'
                  ? `${liveMetrics.passedOutGraduates.toLocaleString()}+`
                  : liveMetrics.passedOutGraduates
                : receivedData.passedOutGraduates || '50,000+',
              digitalAttendanceRate:
                liveMetrics.overallAttendanceRate ||
                receivedData.digitalAttendanceRate ||
                '96.4%',
            });
          }
        }
      } catch (metricsFetchError) {
        // Retain initial metrics
      }
    }

    synchronizePublicMetrics();
    return () => {
      isComponentMounted = false;
    };
  }, []);

  const statCards = [
    {
      value: metrics.totalSchools,
      label: 'Government Schools',
      sub: 'Primary & Secondary',
      icon: School,
      color: '#4B7F3A',
      bgColor: 'rgba(75,127,58,0.10)',
    },
    {
      value: metrics.enrolledStudents,
      label: 'Enrolled Students',
      sub: 'Dual GR & Global IDs',
      icon: GraduationCap,
      color: '#38662D',
      bgColor: 'rgba(56,102,45,0.10)',
    },
    {
      value: metrics.totalTeachers,
      label: 'Dedicated Teachers',
      sub: 'Qualified Faculty',
      icon: Users,
      color: '#4B7F3A',
      bgColor: 'rgba(75,127,58,0.10)',
    },
    {
      value: metrics.passedOutGraduates || '50,000+',
      label: 'Passed Out Alumni',
      sub: 'Matric & Higher Sec',
      icon: Award,
      color: '#38662D',
      bgColor: 'rgba(75,127,58,0.10)',
    },
    {
      value: metrics.digitalAttendanceRate || '96.4%',
      label: 'Digital Attendance',
      sub: 'Daily Campus Tracking',
      icon: ShieldCheck,
      color: '#1B3E20',
      bgColor: 'rgba(27,62,32,0.10)',
    },
  ];

  return (
    <section
      className="relative py-12 sm:py-16 lg:py-20 overflow-hidden"
      style={{ backgroundColor: '#F2F8EF' }}
    >
      {/* Subtle Ambient Background Glows */}
      <div
        aria-hidden="true"
        className="absolute pointer-events-none"
        style={{
          top: '-80px',
          left: '-80px',
          width: '420px',
          height: '420px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(75,127,58,0.09) 0%, transparent 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute pointer-events-none"
        style={{
          bottom: '-60px',
          right: '-60px',
          width: '340px',
          height: '340px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(75,127,58,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="section-container relative z-10 text-center">
        {/* Institutional Eyebrow with Authentic Emblem */}
        <div
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full mb-6 max-w-full"
          style={{
            background: 'rgba(255,255,255,0.75)',
            border: '1px solid rgba(75,127,58,0.24)',
            color: '#1B3E20',
          }}
        >
          <OfficialLogo
            variant="custom"
            useTransparent={true}
            className="w-5 h-5 shrink-0"
            alt="TMC Liaquatabad Emblem"
          />
          <span className="text-[11px] sm:text-xs font-bold tracking-wider uppercase truncate">
            Official Government Education Platform • Session 2026–27
          </span>
        </div>

        {/* Hero Headline with Fluid Typography */}
        <h1
          className="font-extrabold tracking-tight max-w-4xl mx-auto text-[clamp(1.85rem,4.4vw,3.5rem)] leading-[1.14]"
          style={{
            color: '#102033',
            fontFamily: 'var(--font-inter)',
          }}
        >
          Education for Every Child.{' '}
          <span className="block sm:inline" style={{ color: '#38662D' }}>
            A Stronger Future for Liaquatabad.
          </span>
        </h1>

        {/* Sub-headline */}
        <p
          className="mt-5 text-[clamp(0.95rem,1.4vw,1.125rem)] max-w-2xl mx-auto leading-relaxed"
          style={{ color: '#445668', fontFamily: 'var(--font-inter)' }}
        >
          The official digital gateway connecting 45+ public schools, dedicated faculty,
          students, parents, and supervisory leadership under Town Municipal
          Corporation (TMC) Liaquatabad and the Education Department.
        </p>

        {/* Call to Actions */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-3.5 max-w-md sm:max-w-none mx-auto">
          <a
            href={`${portalUrl}/login`}
            className="btn-primary w-full sm:w-auto px-7 py-3.5 text-sm group"
          >
            <span>Access Education Portal</span>
            <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" />
          </a>

          <a
            href="#schools"
            className="btn-secondary w-full sm:w-auto px-6 py-3.5 text-sm"
          >
            <School className="w-4 h-4 shrink-0" />
            <span>Explore Town Schools</span>
          </a>

          <a
            href="#resources"
            className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 text-[#1B3E20] hover:bg-[#E3F0DC]/70 transition-colors"
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>Free Sindh Textbooks</span>
          </a>
        </div>

        {/* Responsive Balanced Stats Grid (1 col on <=374px, 2+2+1 on mobile, 3+2 on tablet, 5 on desktop) */}
        <div
          className="mt-12 sm:mt-14 pt-8 sm:pt-10 grid grid-cols-1 min-[375px]:grid-cols-2 md:grid-cols-6 lg:grid-cols-5 gap-3 sm:gap-4"
          style={{ borderTop: '1px solid rgba(75,127,58,0.16)' }}
        >
          {statCards.map((statCard, statIndex) => {
            const Icon = statCard.icon;
            let spanClass = 'md:col-span-2 lg:col-span-1';
            if (statIndex === 3) {
              spanClass = 'md:col-span-3 lg:col-span-1';
            } else if (statIndex === 4) {
              spanClass = 'min-[375px]:col-span-2 md:col-span-3 lg:col-span-1';
            }

            return (
              <div
                key={statCard.label}
                className={`glass-card glass-card-interactive p-4 sm:p-5 text-left min-w-0 flex flex-col justify-between ${spanClass}`}
              >
                <div className="flex items-start justify-between gap-2 mb-2.5 min-w-0">
                  <span
                    className="font-extrabold tracking-tight tabular-nums leading-none text-[clamp(1.3rem,2.5vw,1.75rem)] min-w-0"
                    style={{ color: statCard.color, fontFamily: 'var(--font-inter)' }}
                  >
                    {statCard.value}
                  </span>
                  <div
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: statCard.bgColor }}
                  >
                    <Icon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" style={{ color: statCard.color }} />
                  </div>
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-bold leading-snug m-0" style={{ color: '#102033' }}>
                    {statCard.label}
                  </p>
                  <p className="text-[11px] sm:text-xs mt-0.5 leading-snug m-0" style={{ color: '#4E6275' }}>
                    {statCard.sub}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
