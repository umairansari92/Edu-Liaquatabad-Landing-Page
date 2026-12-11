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
      ? `${totalSchools} active public schools`
      : 'public schools across Liaquatabad Town';

  const studentsPhrase =
    townData.statsAvailable && typeof enrolledStudents === 'number'
      ? ` for ${enrolledStudents.toLocaleString()} actively enrolled students`
      : '';

  return (
    <div>
      {/* 02 & 03. Hero Section & Verified Live Statistics */}
      <HeroSection
        initialMetrics={townData.metrics}
        initialStatsAvailable={townData.statsAvailable}
      />

      {/* 04. Live Public Notice Board (Real Non-Expired Announcements & Gazetted Holidays) */}
      <PublicNoticeBoard
        initialAnnouncement={townData.activeAnnouncement}
        initialHoliday={townData.upcomingHoliday}
        initialAvailable={townData.announcementAvailable || townData.statsAvailable}
      />

      {/* 05. Quick Services */}
      <QuickAccessTiles />

      {/* 06. Institutional Mandate & Mission */}
      <section
        id="about"
        className="section-padding"
        style={{ backgroundColor: '#FFFFFF' }}
      >
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left: Institutional Mission */}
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
                Department oversees {schoolsNetworkPhrase}, supporting universal free
                schooling, structured curriculum delivery, daily attendance governance, and
                transparent academic record-keeping{studentsPhrase}.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  'Sindh Education Governance Standards',
                  'Role-Isolated Campus Accountability',
                  'Verified Parent-School Coordination',
                  'Digital Attendance & Leave Oversight',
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

            {/* Right: Institutional Network Card (No Fabricated Personal Names) */}
            <div className="glass-card p-6 sm:p-7" style={{ backgroundColor: '#F8FAF7' }}>
              <h3
                className="font-bold text-base sm:text-lg flex items-center gap-2 mb-3.5 m-0"
                style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
              >
                <School className="w-5 h-5 shrink-0" style={{ color: '#38662D' }} />
                <span>One Connected Education Network</span>
              </h3>
              <p className="text-sm leading-relaxed m-0" style={{ color: '#445668' }}>
                Municipal schools in Liaquatabad connect directly to the Town Directorate
                platform, empowering Head Masters, teachers, support staff, students, and
                verified parents to collaborate securely.
              </p>

              <div className="mt-5 space-y-2.5">
                {[
                  {
                    label: 'Administrative Authority:',
                    value: 'Office of the Town Education Officer (DDO)',
                    valueColor: '#102033',
                  },
                  {
                    label: 'Supervisory Coverage:',
                    value: 'Boys, Girls & Co-Education Wings',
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

      {/* 07. Live Town Schools Directory (Backend Connected) */}
      <SchoolFinder
        initialSchools={townData.schools}
        initialSchoolsAvailable={townData.schoolsAvailable}
      />

      {/* 08. Academic & Co-Curricular Focus */}
      <EducationalPrograms />

      {/* 09. Academic Calendar & Upcoming Town Holidays */}
      <EventsAndConferences
        initialHoliday={townData.upcomingHoliday}
        initialAnnouncement={townData.activeAnnouncement}
      />

      {/* 10. Municipal Governance & Accountability Structure */}
      <LeadershipTeam />

      {/* 11. Sindh Education Resource Hub */}
      <ResourceLibrary />

      {/* 12. Campus Standards & Safeguarded Media Policy */}
      <CampusLifeGallery />
    </div>
  );
}
