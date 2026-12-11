import React from 'react';
import HeroSection from '../components/HeroSection.jsx';
import ExecutiveAnnouncementCard from '../components/ExecutiveAnnouncementCard.jsx';
import QuickAccessTiles from '../components/QuickAccessTiles.jsx';
import SchoolFinder from '../components/SchoolFinder.jsx';
import EducationalPrograms from '../components/EducationalPrograms.jsx';
import EventsAndConferences from '../components/EventsAndConferences.jsx';
import LeadershipTeam from '../components/LeadershipTeam.jsx';
import PublicNotices from '../components/PublicNotices.jsx';
import ResourceLibrary from '../components/ResourceLibrary.jsx';
import CampusLifeGallery from '../components/CampusLifeGallery.jsx';
import { fetchTownStats } from '../lib/fetchTownStats.js';
import { PORTAL_URL } from '../lib/siteConfig.js';
import {
  ShieldCheck,
  School,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

export default async function HomePage() {
  const portalUrl = PORTAL_URL;
  const townStats = await fetchTownStats();

  const enrolledStudentsFormatted =
    typeof townStats.metrics.enrolledStudents === 'number'
      ? townStats.metrics.enrolledStudents.toLocaleString()
      : townStats.metrics.enrolledStudents;

  const currentDdoName =
    townStats.activeAnnouncement?.announcerDesignation?.includes('DDO')
      ? townStats.activeAnnouncement.announcerName
      : 'Muhammad Asif Khan';

  return (
    <div>
      {/* 1. Hero Section with Live Initial Metrics */}
      <HeroSection initialMetrics={townStats.metrics} />

      {/* 2. DDO / Directorate Executive Announcement Bulletin */}
      <ExecutiveAnnouncementCard initialAnnouncement={townStats.activeAnnouncement} />

      {/* 3. Quick Access Tiles */}
      <QuickAccessTiles />

      {/* 4. About the Department */}
      <section
        id="about"
        className="section-padding"
        style={{ backgroundColor: '#FFFFFF' }}
      >
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left: Narrative */}
            <div>
              <span className="section-label">
                <span
                  className="w-1.5 h-1.5 rounded-full inline-block"
                  style={{ backgroundColor: '#4B7F3A' }}
                />
                Institutional Mandate &amp; Mission
              </span>
              <h2 className="section-heading" style={{ fontFamily: 'var(--font-inter)' }}>
                Education Department Liaquatabad Town
              </h2>
              <p className="text-sm sm:text-base mt-4 leading-relaxed m-0" style={{ color: '#445668' }}>
                Operating under Town Municipal Corporation (TMC) Liaquatabad, the Education
                Department oversees {townStats.metrics.totalSchools}+ public schools, providing
                universal free education, standardized science curriculum, continuous teacher
                professional development, and rigorous examination integrity for over{' '}
                {enrolledStudentsFormatted} students.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  'Sindh Education Act 2013 Compliance',
                  '100% Free Textbooks & Stationery',
                  'Solar-Powered Classrooms & Labs',
                  'Digital Attendance Monitoring',
                ].map((complianceItem) => (
                  <div key={complianceItem} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" style={{ color: '#38662D' }} />
                    <span className="text-sm font-medium" style={{ color: '#445668' }}>
                      {complianceItem}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Network Overview Card */}
            <div className="glass-card p-6 sm:p-7" style={{ backgroundColor: '#F8FAF7' }}>
              <h3
                className="font-bold text-base sm:text-lg flex items-center gap-2 mb-3.5 m-0"
                style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
              >
                <School className="w-5 h-5 shrink-0" style={{ color: '#38662D' }} />
                <span>One Connected Education Network</span>
              </h3>
              <p className="text-sm leading-relaxed m-0" style={{ color: '#445668' }}>
                Every public school in Liaquatabad is digitally linked to the central Town
                Directorate. School Head Masters, class teachers, students, and parents
                collaborate in real time through our unified platform.
              </p>

              <div className="mt-5 space-y-2.5">
                {[
                  {
                    label: 'Town Education Officer (DDO):',
                    value: currentDdoName,
                    valueColor: '#102033',
                  },
                  {
                    label: 'Supervisory Wings:',
                    value: 'Male & Female Sectors Active',
                    valueColor: '#38662D',
                  },
                ].map((infoRow) => (
                  <div
                    key={infoRow.label}
                    className="flex flex-col min-[420px]:flex-row min-[420px]:items-center justify-between gap-1 px-4 py-3 rounded-xl text-xs bg-white"
                    style={{
                      border: '1px solid rgba(75,127,58,0.14)',
                    }}
                  >
                    <span style={{ color: '#445668' }}>{infoRow.label}</span>
                    <strong style={{ color: infoRow.valueColor }}>{infoRow.value}</strong>
                  </div>
                ))}
              </div>

              <a
                href="#schools"
                className="btn-primary w-full mt-6 text-sm"
              >
                <span>Browse All {townStats.metrics.totalSchools}+ Schools</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. School Finder */}
      <SchoolFinder />

      {/* 6. Educational Programs */}
      <EducationalPrograms />

      {/* 7. Conferences & Events */}
      <EventsAndConferences />

      {/* 8. Leadership Team */}
      <LeadershipTeam />

      {/* 9. Public Notices */}
      <PublicNotices />

      {/* 10. Resource Library */}
      <ResourceLibrary />

      {/* 11. Campus Life Gallery */}
      <CampusLifeGallery />

      {/* 12. Final CTA Banner */}
      <section className="section-padding" style={{ backgroundColor: '#F2F8EF' }}>
        <div className="section-container">
          <div
            className="rounded-3xl px-5 sm:px-10 lg:px-14 py-10 sm:py-12 text-center relative overflow-hidden bg-white"
            style={{
              border: '1px solid rgba(75,127,58,0.16)',
              boxShadow: '0 12px 36px rgba(16,38,25,0.06)',
            }}
          >
            {/* Subtle Green Ambient Accent */}
            <div
              aria-hidden="true"
              className="absolute pointer-events-none"
              style={{
                top: '-60px',
                right: '-60px',
                width: '260px',
                height: '260px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(75,127,58,0.08) 0%, transparent 70%)',
              }}
            />

            <div className="relative z-10 max-w-2xl mx-auto">
              <span className="section-label justify-center">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                Secure Government Access
              </span>
              <h2 className="section-heading mt-1" style={{ fontFamily: 'var(--font-inter)' }}>
                Ready to Access the Official Portal?
              </h2>
              <p
                className="mt-3 text-sm sm:text-base leading-relaxed m-0"
                style={{ color: '#445668' }}
              >
                Students, parents, teachers, and school leadership can sign in with their
                verified government credentials for attendance, report cards, and
                administrative tasks.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
                <a
                  href={`${portalUrl}/login`}
                  className="btn-primary px-7 py-3.5 text-sm group w-full sm:w-auto"
                >
                  <span>Access Secure Portal</span>
                  <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href={`${portalUrl}/register-student`}
                  className="btn-secondary px-7 py-3.5 text-sm w-full sm:w-auto"
                >
                  <span>Student Admission Verification</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
