'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Search, ArrowRight } from 'lucide-react';
import OfficialLogo from './OfficialLogo';
import { PORTAL_URL } from '../lib/siteConfig.js';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Notices', href: '/#notice-board' },
  { label: 'Services', href: '/#quick-access' },
  { label: 'About', href: '/#about' },
  { label: 'Schools', href: '/#schools' },
  { label: 'E-Books', href: '/ebooks' },
  { label: 'Docs', href: '/documentation' },
  { label: 'Contact', href: '/#contact' },
];

export default function CivicNavbar() {
  const portalUrl = PORTAL_URL;
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuToggleRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const handleKeyDown = (keyboardEvent) => {
      if (keyboardEvent.key === 'Escape') {
        setIsMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  return (
    <header
      className="sticky top-0 z-50 transition-all duration-300"
      style={{
        background: isScrolled ? 'rgba(255,255,255,0.94)' : 'rgba(255,255,255,0.84)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        borderBottom: '1px solid rgba(75,127,58,0.14)',
        boxShadow: isScrolled
          ? '0 4px 24px rgba(16,38,25,0.08)'
          : '0 1px 16px rgba(16,38,25,0.04)',
      }}
    >
      <nav
        aria-label="Primary Navigation"
        className="section-container py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-4"
      >
        {/* Official Institutional Logo & Title */}
        <a
          href="/"
          className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1 sm:flex-initial"
          aria-label="Education Department TMC Liaquatabad Home"
        >
          <OfficialLogo
            variant="header"
            useTransparent={true}
            className="w-9 h-9 sm:w-10 sm:h-10 shrink-0"
          />
          <div className="leading-tight hidden sm:block min-w-0">
            <div
              className="font-bold text-sm leading-tight truncate"
              style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
            >
              Education Department
            </div>
            <div
              className="text-xs font-medium leading-tight mt-0.5 truncate"
              style={{ color: '#4E6275' }}
            >
              Town Municipal Corporation (TMC) Liaquatabad
            </div>
          </div>
          {/* Concise mobile title that scales down gracefully without collision */}
          <div className="sm:hidden leading-tight min-w-0">
            <div
              className="font-bold text-sm truncate"
              style={{ color: '#102033' }}
            >
              Edu Liaquatabad
            </div>
            <div
              className="text-[11px] font-medium truncate"
              style={{ color: '#4E6275' }}
            >
              TMC Education Department
            </div>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden xl:flex items-center gap-1">
          {navLinks.map((navLink) => (
            <a
              key={navLink.label}
              href={navLink.href}
              className="px-3 py-2.5 rounded-xl text-sm font-medium text-[#445668] hover:text-[#1B3E20] hover:bg-[#4B7F3A]/10 transition-colors whitespace-nowrap"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              {navLink.label}
            </a>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Search Icon */}
          <a
            href="/#schools"
            aria-label="Search Government Schools"
            className="w-11 h-11 rounded-xl hidden md:inline-flex items-center justify-center text-[#445668] hover:text-[#1B3E20] hover:bg-[#4B7F3A]/10 transition-colors"
          >
            <Search className="w-4 h-4" />
          </a>

          {/* Tablet / Desktop Access Portal Button — hidden on <640px so header never crowds */}
          <a
            href={`${portalUrl}/login`}
            className="btn-primary hidden sm:inline-flex text-xs md:text-sm px-4 py-2.5"
          >
            <span>Access Portal</span>
          </a>

          {/* Touch-Friendly Hamburger Button (44x44px minimum target) */}
          <button
            ref={menuToggleRef}
            type="button"
            className="xl:hidden w-11 h-11 rounded-xl flex items-center justify-center text-[#102033] bg-[#F2F8EF] hover:bg-[#E3F0DC] border border-[#4B7F3A]/20 transition-colors cursor-pointer"
            onClick={() => setIsMenuOpen((prevOpen) => !prevOpen)}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation-drawer"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Responsive Mobile / Tablet Navigation Drawer */}
      {isMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="xl:hidden border-t shadow-lg max-h-[calc(100vh-4rem)] overflow-y-auto"
          style={{
            backgroundColor: 'rgba(255,255,255,0.98)',
            borderColor: 'rgba(75,127,58,0.14)',
          }}
        >
          <div className="section-container py-4 flex flex-col gap-1">
            {navLinks.map((navLink) => (
              <a
                key={navLink.label}
                href={navLink.href}
                className="px-4 py-3 min-h-[44px] flex items-center rounded-xl text-sm font-medium text-[#102033] hover:text-[#1B3E20] hover:bg-[#F2F8EF] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {navLink.label}
              </a>
            ))}

            {/* Quick Mobile School Search */}
            <a
              href="/#schools"
              className="px-4 py-3 min-h-[44px] flex items-center gap-2.5 rounded-xl text-sm font-medium text-[#38662D] hover:bg-[#F2F8EF] transition-colors md:hidden"
              onClick={() => setIsMenuOpen(false)}
            >
              <Search className="w-4 h-4 shrink-0" />
              <span>Find a School</span>
            </a>

            {/* Login CTA in Mobile Menu */}
            <div
              className="mt-2 pt-3"
              style={{ borderTop: '1px solid rgba(75,127,58,0.14)' }}
            >
              <a
                href={`${portalUrl}/login`}
                className="btn-primary w-full justify-center text-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                <span>Access Education Portal</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
