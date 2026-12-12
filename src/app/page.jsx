import React from 'react';
import HeroSection from '../components/HeroSection.jsx';
import PublicNoticeBoard from '../components/PublicNoticeBoard.jsx';
import QuickAccessTiles from '../components/QuickAccessTiles.jsx';
import SchoolFinder from '../components/SchoolFinder.jsx';
import EducationalPrograms from '../components/EducationalPrograms.jsx';
import EventsAndConferences from '../components/EventsAndConferences.jsx';
import LeadershipTeam from '../components/LeadershipTeam.jsx';
import ResourceLibrary from '../components/ResourceLibrary.jsx';
import CampusLifeGallery from '../components/CampusLifeGallery.jsx';
import { fetchPublicTownData } from '../lib/publicData.js';
import {
  School,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

export default async function HomePage() {
  const townData = await fetchPublicTownData();
  const totalSchools = townData.metrics?.totalSchools;
  const enrolledStudents = townData.metrics?.enrolledStudents;

  const schoolsNetworkPhrase =
    townData.statsAvailable && typeof totalSchools === 'number'
      ? `${totalSchools} government schools`
      : 'government schools across Liaquatabad Town';

  const studentsPhrase =
    townData.statsAvailable && typeof enrolledStudents === 'number'
      ? ` for our ${enrolledStudents.toLocaleString()} enrolled students`
      : '';

  return (
    <div>
      {/* 02 & 03. Hero Section & School Statistics */}
      <HeroSection
        initialMetrics={townData.metrics}
        initialStatsAvailable={townData.statsAvailable}
      />

      {/* 04. Public Notice Board */}
      <PublicNoticeBoard
        initialAnnouncement={townData.activeAnnouncement}
        initialHoliday={townData.upcomingHoliday}
        initialAvailable={townData.announcementAvailable || townData.statsAvailable}
      />

      {/* 05. Quick Services */}
      <QuickAccessTiles />

      {/* 06. About Our Schools & Mission */}
      <section
        id="about"
        className="section-padding"
        style={{ backgroundColor: '#FFFFFF' }}
      >
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left: Mission Narrative */}
            <div>
              <span className="section-label">
                <span
                  className="w-1.5 h-1.5 rounded-full inline-block"
                  style={{ backgroundColor: '#4B7F3A' }}
                />
                About Our Department
              </span>
              <h2 className="section-heading" style={{ fontFamily: 'var(--font-inter)' }}>
                Education Department, Liaquatabad Town
              </h2>
              <p className="text-sm sm:text-base mt-4 leading-relaxed m-0" style={{ color: '#445668' }}>
                Part of Town Municipal Corporation (TMC) Liaquatabad, our department oversees{' '}
                {schoolsNetworkPhrase}. We focus on free public education, accurate daily
                attendance, strong classroom teaching, and clear communication with families
                {studentsPhrase}.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  'Free Public Schooling',
                  'Verified Student & Attendance Records',
                  'Clear Parent & School Communication',
                  'Daily Staff & Student Attendance',
                ].map((highlightItem) => (
                  <div key={highlightItem} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" style={{ color: '#38662D' }} />
                    <span className="text-sm font-medium" style={{ color: '#445668' }}>
                      {highlightItem}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Town Network Overview */}
            <div className="glass-card p-6 sm:p-7" style={{ backgroundColor: '#F8FAF7' }}>
              <h3
                className="font-bold text-base sm:text-lg flex items-center gap-2 mb-3.5 m-0"
                style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
              >
                <School className="w-5 h-5 shrink-0" style={{ color: '#38662D' }} />
                <span>Connected Schools Across Town</span>
              </h3>
              <p className="text-sm leading-relaxed m-0" style={{ color: '#445668' }}>
                Every government school in Liaquatabad uses one shared platform, making it
                simple for Head Masters, teachers, non-teaching staff, students, and
                parents to stay connected.
              </p>

              <div className="mt-5 space-y-2.5">
                {[
                  {
                    label: 'Town Office:',
                    value: 'Office of the Town Education Officer (DDO)',
                    valueColor: '#102033',
                  },
                  {
                    label: 'Schools Served:',
                    value: 'Boys, Girls & Co-Education Schools',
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

              <a href="#schools" className="btn-primary w-full mt-6 text-sm">
                <span>
                  {townData.statsAvailable && typeof totalSchools === 'number'
                    ? `Browse All ${totalSchools} Schools`
                    : 'Browse Town Schools'}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 07. Live Town Schools Directory */}
      <SchoolFinder
        initialSchools={townData.schools}
        initialSchoolsAvailable={townData.schoolsAvailable}
      />

      {/* 08. Learning & Student Activities */}
      <EducationalPrograms />

      {/* 09. School Calendar & Upcoming Holidays */}
      <EventsAndConferences
        initialHoliday={townData.upcomingHoliday}
        initialAnnouncement={townData.activeAnnouncement}
      />

      {/* 10. School Leadership & Support Teams */}
      <LeadershipTeam />

      {/* 11. Textbooks & Study Resources */}
      <ResourceLibrary />

      {/* 12. Student Life & Privacy */}
      <CampusLifeGallery />
    </div>
  );
}
