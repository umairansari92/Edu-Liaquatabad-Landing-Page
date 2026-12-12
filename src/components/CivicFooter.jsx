'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Mail, MapPin } from 'lucide-react';
import OfficialLogo from './OfficialLogo';
import { PORTAL_URL } from '../lib/siteConfig.js';

export default function CivicFooter({ totalSchools = null }) {
  const portalUrl = PORTAL_URL;

  const schoolsPhrase =
    typeof totalSchools === 'number' && totalSchools > 0
      ? `across ${totalSchools} government schools`
      : 'across government schools in Liaquatabad Town';

  const quickLinks = [
    { label: 'Notice Board', href: '/#notice-board' },
    { label: 'Quick Services', href: '/#quick-access' },
    { label: 'About Schools', href: '/#about' },
    { label: 'Schools Directory', href: '/#schools' },
    { label: 'Curriculum Guide', href: '/ebooks' },
    { label: 'Holidays & Events', href: '/#events' },
  ];

  const portalLinks = [
    { label: 'Portal Sign In', href: `${portalUrl}/login` },
    { label: 'Student Registration', href: `${portalUrl}/register-student` },
    { label: 'Staff Registration', href: `${portalUrl}/register-teacher` },
    { label: 'Report Cards & Parent Portal', href: `${portalUrl}/login` },
  ];

  const governanceLinks = [
    { label: 'School Teams & Leadership', href: '/#governance' },
    { label: 'System Documentation', href: '/documentation' },
    { label: 'Security Overview', href: '/documentation#security-scorecard' },
    { label: 'User Roles', href: '/documentation#roles-catalogue' },
    { label: 'Sitemap', href: '/sitemap.xml' },
  ];

  return (
    <footer id="contact" style={{ backgroundColor: '#102619', color: '#FFFFFF' }}>
      {/* Portal Call to Action Strip */}
      <div
        className="py-10 sm:py-12 border-b"
        style={{ borderColor: 'rgba(255,255,255,0.10)' }}
      >
        <div className="section-container flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2
              className="text-xl sm:text-2xl font-bold m-0"
              style={{ color: '#FFFFFF', fontFamily: 'var(--font-inter)' }}
            >
              Ready to Sign In to the School Portal?
            </h2>
            <p className="mt-2 text-sm m-0" style={{ color: 'rgba(255,255,255,0.78)' }}>
              Students, parents, teachers, and Head Masters can sign in with their school accounts.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <a
              href={`${portalUrl}/login`}
              className="btn-primary w-full sm:w-auto px-6 py-3 text-sm"
            >
              <span>Sign In to Portal</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
            <a
              href={`${portalUrl}/register-student`}
              className="btn-secondary w-full sm:w-auto px-5 py-3 text-sm hover:bg-white/15"
              style={{
                background: 'rgba(255,255,255,0.08)',
                borderColor: 'rgba(255,255,255,0.28)',
                color: '#FFFFFF',
              }}
            >
              <span>Student Registration</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="py-12 sm:py-14">
        <div className="section-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <OfficialLogo
                variant="footer"
                useTransparent={true}
                className="w-10 h-10 shrink-0"
              />
              <div className="min-w-0">
                <div
                  className="font-bold text-sm leading-snug"
                  style={{ color: '#FFFFFF', fontFamily: 'var(--font-inter)' }}
                >
                  Education Department
                </div>
                <div
                  className="text-xs leading-snug mt-0.5"
                  style={{ color: 'rgba(255,255,255,0.72)' }}
                >
                  Town Municipal Corporation (TMC) Liaquatabad
                </div>
              </div>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed m-0" style={{ color: 'rgba(255,255,255,0.75)' }}>
              Official public education website for Town Municipal Corporation (TMC) Liaquatabad,
              helping families, teachers, and staff stay connected {schoolsPhrase}.
            </p>

            {/* Town Office Address */}
            <address className="mt-5 space-y-2.5 not-italic">
              <div className="flex items-start gap-2.5 text-xs" style={{ color: 'rgba(255,255,255,0.78)' }}>
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#A7C895' }} />
                <span>Education Department, Town Office Liaquatabad, Karachi, Sindh, Pakistan</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs" style={{ color: 'rgba(255,255,255,0.78)' }}>
                <Mail className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#A7C895' }} />
                <span>For school questions, contact your school office or sign in to the portal.</span>
              </div>
            </address>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              className="font-bold text-sm mb-4"
              style={{ color: '#FFFFFF', fontFamily: 'var(--font-inter)' }}
            >
              Quick Access
            </h3>
            <ul className="space-y-1.5 m-0 p-0 list-none">
              {quickLinks.map((quickLink) => (
                <li key={quickLink.label}>
                  <Link
                    href={quickLink.href}
                    className="inline-block py-1.5 text-sm text-white/75 hover:text-[#A7C895] transition-colors no-underline"
                  >
                    {quickLink.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Portal Links */}
          <div>
            <h3
              className="font-bold text-sm mb-4"
              style={{ color: '#FFFFFF', fontFamily: 'var(--font-inter)' }}
            >
              Staff &amp; Student Portal
            </h3>
            <ul className="space-y-1.5 m-0 p-0 list-none">
              {portalLinks.map((portalLink) => (
                <li key={portalLink.label}>
                  <a
                    href={portalLink.href}
                    className="inline-block py-1.5 text-sm text-white/75 hover:text-[#A7C895] transition-colors no-underline"
                  >
                    {portalLink.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Governance & Docs */}
          <div>
            <h3
              className="font-bold text-sm mb-4"
              style={{ color: '#FFFFFF', fontFamily: 'var(--font-inter)' }}
            >
              About &amp; Documentation
            </h3>
            <ul className="space-y-1.5 m-0 p-0 list-none">
              {governanceLinks.map((governanceLink) => (
                <li key={governanceLink.label}>
                  <a
                    href={governanceLink.href}
                    className="inline-block py-1.5 text-sm text-white/75 hover:text-[#A7C895] transition-colors no-underline"
                  >
                    {governanceLink.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        className="py-5 border-t"
        style={{ borderColor: 'rgba(255,255,255,0.10)' }}
      >
        <div
          className="section-container flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-center md:text-left"
          style={{ color: 'rgba(255,255,255,0.70)' }}
        >
          <span>
            © {new Date().getFullYear()} Town Municipal Corporation (TMC) • Education Department Liaquatabad Town. All rights reserved.
          </span>
          <span className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1">
            <span>Powered by</span>
            <a
              href="https://dataversetechnologies.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#A7C895] hover:text-[#C9DFBC] transition-colors no-underline"
            >
              DataVerse Technologies
            </a>
            <span aria-hidden="true">|</span>
            <span>Designed &amp; Developed by</span>
            <a
              href="https://app-cvifypro.vercel.app/p/umairansari92"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#FCD34D] hover:text-[#FDE68A] transition-colors no-underline"
            >
              Umair Ahmed
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
