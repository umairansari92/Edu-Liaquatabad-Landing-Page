'use client';

import React, { useState, useEffect } from 'react';
import {
  School,
  Search,
  MapPin,
  GraduationCap,
  Phone,
  Smartphone,
  Mail,
  Building2,
  CheckCircle2,
  XCircle,
  X,
  ExternalLink,
  Sparkles,
  Layers,
  Sun,
  Droplets,
  HeartPulse,
  BookOpen,
  Monitor,
  Activity,
  Award,
  UtensilsCrossed,
} from 'lucide-react';
import { dynamicSchoolsData } from '../data/dynamicSchools.js';
import { PORTAL_URL } from '../lib/siteConfig.js';
import SafeImage from './SafeImage.jsx';

export default function SchoolFinder() {
  const portalUrl = PORTAL_URL;

  const [query, setQuery] = useState('');
  const [selectedArea, setSelectedArea] = useState('ALL');
  const [selectedGender, setSelectedGender] = useState('ALL');
  const [selectedLevel, setSelectedLevel] = useState('ALL');
  const [selectedSchool, setSelectedSchool] = useState(null);

  useEffect(() => {
    if (!selectedSchool) return undefined;

    const handleKeyDown = (keyboardEvent) => {
      if (keyboardEvent.key === 'Escape') {
        setSelectedSchool(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedSchool]);

  const areas = [
    'ALL',
    'Liaquatabad No. 4',
    'Liaquatabad No. 2',
    'Liaquatabad No. 10',
    'Sharifabad',
    'Bandhani Colony',
    'Ishaqabad',
  ];

  const genders = [
    { id: 'ALL', label: 'All Schools' },
    { id: 'BOYS', label: 'Boys Only' },
    { id: 'GIRLS', label: 'Girls Only' },
    { id: 'CO_EDUCATION', label: 'Co-Education' },
  ];

  const levels = [
    { id: 'ALL', label: 'All Levels' },
    { id: 'PRIMARY', label: 'Primary (1–5)' },
    { id: 'ELEMENTARY', label: 'Elementary (1–8)' },
    { id: 'SECONDARY', label: 'Secondary (6–10)' },
    { id: 'HIGHER_SECONDARY', label: 'Higher Secondary (6–12)' },
  ];

  const filteredSchools = dynamicSchoolsData.filter((schoolItem) => {
    const cleanedQuery = query.trim().toLowerCase();
    const matchesQuery =
      !cleanedQuery ||
      schoolItem.name.toLowerCase().includes(cleanedQuery) ||
      schoolItem.schoolCode.toLowerCase().includes(cleanedQuery) ||
      schoolItem.emisCode.toLowerCase().includes(cleanedQuery) ||
      schoolItem.address.toLowerCase().includes(cleanedQuery) ||
      schoolItem.area.toLowerCase().includes(cleanedQuery);

    const matchesArea = selectedArea === 'ALL' || schoolItem.area === selectedArea;
    const matchesGender =
      selectedGender === 'ALL' || schoolItem.genderType === selectedGender;
    const matchesLevel = selectedLevel === 'ALL' || schoolItem.level === selectedLevel;

    return matchesQuery && matchesArea && matchesGender && matchesLevel;
  });

  const facilityLabels = [
    { key: 'computerLab', label: 'Computer / IT Lab', icon: <Monitor className="w-4 h-4 shrink-0" style={{ color: '#4B7F3A' }} /> },
    { key: 'scienceLab', label: 'General Science Lab', icon: <Sparkles className="w-4 h-4 shrink-0" style={{ color: '#4B7F3A' }} /> },
    { key: 'physicsLab', label: 'Physics & Chemistry Lab', icon: <Activity className="w-4 h-4 shrink-0" style={{ color: '#4B7F3A' }} /> },
    { key: 'library', label: 'Library & Reading Room', icon: <BookOpen className="w-4 h-4 shrink-0" style={{ color: '#4B7F3A' }} /> },
    { key: 'playground', label: 'Sports Playground', icon: <Award className="w-4 h-4 shrink-0" style={{ color: '#4B7F3A' }} /> },
    { key: 'solarPower', label: 'Solar Backup Power', icon: <Sun className="w-4 h-4 shrink-0" style={{ color: '#B45309' }} /> },
    { key: 'drinkingWater', label: 'Filtered Drinking Water', icon: <Droplets className="w-4 h-4 shrink-0" style={{ color: '#4B7F3A' }} /> },
    { key: 'firstAid', label: 'First Aid & Health Corner', icon: <HeartPulse className="w-4 h-4 shrink-0" style={{ color: '#DC2626' }} /> },
    { key: 'canteen', label: 'School Canteen / Tuck Shop', icon: <UtensilsCrossed className="w-4 h-4 shrink-0" style={{ color: '#B45309' }} /> },
    { key: 'auditorium', label: 'School Auditorium', icon: <Building2 className="w-4 h-4 shrink-0" style={{ color: '#4B7F3A' }} /> },
    { key: 'smartClassrooms', label: 'Digital Smart Classrooms', icon: <Layers className="w-4 h-4 shrink-0" style={{ color: '#4B7F3A' }} /> },
  ];

  const hasActiveFilters =
    Boolean(query.trim()) ||
    selectedArea !== 'ALL' ||
    selectedGender !== 'ALL' ||
    selectedLevel !== 'ALL';

  return (
    <section
      id="schools"
      className="section-padding"
      style={{ backgroundColor: '#F2F8EF' }}
    >
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className="section-label justify-center">
            <School className="w-3.5 h-3.5 shrink-0" />
            Town Schools Directory
          </span>
          <h2 className="section-heading mt-1" style={{ fontFamily: 'var(--font-inter)' }}>
            Find Your Local Government School
          </h2>
          <p className="text-sm sm:text-base mt-2.5 leading-relaxed" style={{ color: '#445668' }}>
            Explore verified primary, elementary, and secondary public schools across
            Liaquatabad Town Centre. Select any school to inspect facilities, faculty
            counts, and Head Master contact information.
          </p>
        </div>

        {/* Search & Filter Toolbar */}
        <div
          className="p-4 sm:p-6 rounded-2xl mb-8 sm:mb-10 space-y-4 sm:space-y-5"
          style={{
            background: 'rgba(255,255,255,0.92)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            border: '1px solid rgba(75,127,58,0.16)',
            boxShadow: '0 8px 28px rgba(16,38,25,0.05)',
          }}
        >
          {/* Search Input */}
          <div className="relative">
            <label htmlFor="school-search-input" className="sr-only">
              Search government schools by name, code, EMIS, or area
            </label>
            <Search
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none"
              style={{ color: '#38662D' }}
            />
            <input
              id="school-search-input"
              type="search"
              value={query}
              onChange={(inputChangeEvent) => setQuery(inputChangeEvent.target.value)}
              placeholder="Search by school name, code (e.g. MMHA), EMIS, or area..."
              className="w-full min-h-[46px] pl-11 pr-4 py-3 rounded-xl text-sm bg-white border-[1.5px] border-[#4B7F3A]/25 text-[#102033] placeholder:text-[#4E6275] focus:outline-none focus:border-[#4B7F3A] focus:ring-4 focus:ring-[#4B7F3A]/10 transition-all"
            />
          </div>

          {/* Filter Dropdowns */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            <div>
              <label
                htmlFor="filter-area"
                className="block text-[11px] font-bold uppercase tracking-wider mb-1.5"
                style={{ color: '#4E6275' }}
              >
                Sector / Area
              </label>
              <select
                id="filter-area"
                value={selectedArea}
                onChange={(selectionChangeEvent) => setSelectedArea(selectionChangeEvent.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-xs sm:text-sm bg-white border-[1.5px] border-[#4B7F3A]/20 text-[#102033] focus:outline-none focus:border-[#4B7F3A]"
              >
                {areas.map((areaItem) => (
                  <option key={areaItem} value={areaItem}>
                    {areaItem === 'ALL' ? 'All Liaquatabad Areas' : areaItem}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-gender"
                className="block text-[11px] font-bold uppercase tracking-wider mb-1.5"
                style={{ color: '#4E6275' }}
              >
                School Wing
              </label>
              <select
                id="filter-gender"
                value={selectedGender}
                onChange={(selectionChangeEvent) => setSelectedGender(selectionChangeEvent.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-xs sm:text-sm bg-white border-[1.5px] border-[#4B7F3A]/20 text-[#102033] focus:outline-none focus:border-[#4B7F3A]"
              >
                {genders.map((genderOption) => (
                  <option key={genderOption.id} value={genderOption.id}>
                    {genderOption.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-level"
                className="block text-[11px] font-bold uppercase tracking-wider mb-1.5"
                style={{ color: '#4E6275' }}
              >
                Education Level
              </label>
              <select
                id="filter-level"
                value={selectedLevel}
                onChange={(selectionChangeEvent) => setSelectedLevel(selectionChangeEvent.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-xs sm:text-sm bg-white border-[1.5px] border-[#4B7F3A]/20 text-[#102033] focus:outline-none focus:border-[#4B7F3A]"
              >
                {levels.map((levelOption) => (
                  <option key={levelOption.id} value={levelOption.id}>
                    {levelOption.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Results Counter */}
          <div
            className="flex flex-wrap items-center justify-between gap-2 text-xs pt-3"
            style={{ borderTop: '1px solid rgba(75,127,58,0.12)', color: '#445668' }}
          >
            <span>
              Showing <strong style={{ color: '#102033' }}>{filteredSchools.length}</strong>{' '}
              verified government school{filteredSchools.length === 1 ? '' : 's'}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedArea('ALL');
                  setSelectedGender('ALL');
                  setSelectedLevel('ALL');
                }}
                className="font-bold underline cursor-pointer py-1 px-2 rounded hover:bg-[#F2F8EF]"
                style={{ color: '#38662D' }}
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* Empty State */}
        {filteredSchools.length === 0 ? (
          <div className="glass-card p-10 text-center space-y-3 max-w-lg mx-auto">
            <School className="w-10 h-10 mx-auto" style={{ color: '#4B7F3A' }} />
            <h3 className="text-base font-bold" style={{ color: '#102033' }}>
              No Matching Schools Found
            </h3>
            <p className="text-sm m-0" style={{ color: '#445668' }}>
              Try adjusting your search keywords or clearing one of the filters above.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedArea('ALL');
                setSelectedGender('ALL');
                setSelectedLevel('ALL');
              }}
              className="btn-primary text-xs"
            >
              Show All Schools
            </button>
          </div>
        ) : (
          /* Responsive School Cards Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredSchools.map((schoolItem) => (
              <article
                key={schoolItem.id}
                onClick={() => setSelectedSchool(schoolItem)}
                className="glass-card glass-card-interactive overflow-hidden flex flex-col justify-between group cursor-pointer"
                style={{ borderRadius: '20px', backgroundColor: '#FFFFFF' }}
              >
                <div>
                  {/* Explicit 16:10 Campus Banner preventing aspect ratio shift */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F2F8EF]">
                    <SafeImage
                      src={schoolItem.image}
                      alt={schoolItem.name}
                      fallbackTitle={schoolItem.name}
                      sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-900/10 to-transparent pointer-events-none"
                    />
                    <div className="absolute top-3 left-3 right-3 flex flex-wrap gap-1.5">
                      <span
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-bold text-white tracking-wider font-mono shadow-sm"
                        style={{ backgroundColor: '#38662D' }}
                      >
                        {schoolItem.schoolCode}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white/95 text-[#102033] border border-slate-200/80 shadow-xs">
                        {schoolItem.levelLabel}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 sm:p-6">
                    <h3
                      className="text-base sm:text-[17px] font-bold transition-colors group-hover:text-[#38662D] leading-snug"
                      style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
                    >
                      {schoolItem.name}
                    </h3>

                    <div className="mt-3.5 space-y-2 text-xs" style={{ color: '#445668' }}>
                      <div className="flex items-start gap-2">
                        <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: '#4B7F3A' }} />
                        <span className="line-clamp-2">{schoolItem.address}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <GraduationCap className="w-3.5 h-3.5 shrink-0" style={{ color: '#4B7F3A' }} />
                        <span className="truncate">
                          <strong>HM:</strong> {schoolItem.headMaster}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5 shrink-0" style={{ color: '#4B7F3A' }} />
                        <span>{schoolItem.phone}</span>
                      </div>
                    </div>

                    {/* Strength Indicators */}
                    <div
                      className="mt-4 pt-3.5 grid grid-cols-2 gap-2.5 text-center"
                      style={{ borderTop: '1px solid rgba(75,127,58,0.12)' }}
                    >
                      <div
                        className="p-2.5 rounded-xl"
                        style={{
                          backgroundColor: '#F8FAF7',
                          border: '1px solid rgba(75,127,58,0.14)',
                        }}
                      >
                        <span className="text-sm sm:text-base font-bold tabular-nums" style={{ color: '#102033' }}>
                          {schoolItem.totalStudents}
                        </span>
                        <p className="text-[11px] font-medium m-0 mt-0.5" style={{ color: '#4E6275' }}>
                          Students
                        </p>
                      </div>
                      <div
                        className="p-2.5 rounded-xl"
                        style={{
                          backgroundColor: '#F2F8EF',
                          border: '1px solid rgba(75,127,58,0.18)',
                        }}
                      >
                        <span className="text-sm sm:text-base font-bold tabular-nums" style={{ color: '#1B3E20' }}>
                          {schoolItem.totalTeachers}
                        </span>
                        <p className="text-[11px] font-medium m-0 mt-0.5" style={{ color: '#38662D' }}>
                          Teachers
                        </p>
                      </div>
                    </div>

                    {/* Top Facilities Pills */}
                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {schoolItem.facilities?.physicsLab && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#F2F8EF] text-[#1B3E20] border border-[#C9DFBC]">
                          Physics Lab
                        </span>
                      )}
                      {schoolItem.facilities?.computerLab && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#F2F8EF] text-[#1B3E20] border border-[#C9DFBC]">
                          Computer Lab
                        </span>
                      )}
                      {schoolItem.facilities?.playground && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#F2F8EF] text-[#1B3E20] border border-[#C9DFBC]">
                          Playground
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Accessible Card Action Footer */}
                <div className="px-5 sm:px-6 pb-5">
                  <button
                    type="button"
                    onClick={(clickEvent) => {
                      clickEvent.stopPropagation();
                      setSelectedSchool(schoolItem);
                    }}
                    className="w-full min-h-[44px] pt-3 flex items-center justify-between text-xs font-bold text-[#38662D] hover:text-[#1B3E20] transition-colors cursor-pointer text-left"
                    style={{ borderTop: '1px solid rgba(75,127,58,0.12)' }}
                  >
                    <span>View Full School Details</span>
                    <ExternalLink className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Accessible Detailed School Modal */}
        {selectedSchool && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="school-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
            style={{ backgroundColor: 'rgba(16, 32, 51, 0.65)', backdropFilter: 'blur(6px)' }}
            onClick={() => setSelectedSchool(null)}
          >
            <div
              className="relative w-full max-w-5xl rounded-3xl shadow-2xl overflow-hidden my-4 max-h-[92vh] flex flex-col bg-white border border-[#4B7F3A]/20"
              onClick={(modalClickEvent) => modalClickEvent.stopPropagation()}
            >
              {/* Modal Header */}
              <div
                className="p-4 sm:p-6 flex items-start sm:items-center justify-between gap-3 shrink-0"
                style={{
                  backgroundColor: '#F2F8EF',
                  borderBottom: '1px solid rgba(75,127,58,0.14)',
                }}
              >
                <div className="flex items-start sm:items-center gap-3 min-w-0">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-mono text-xs font-bold shrink-0 shadow-sm"
                    style={{ backgroundColor: '#38662D' }}
                  >
                    {selectedSchool.schoolCode}
                  </div>
                  <div className="min-w-0">
                    <h3
                      id="school-modal-title"
                      className="text-base sm:text-xl font-bold leading-snug"
                      style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
                    >
                      {selectedSchool.name}
                    </h3>
                    <p className="text-xs mt-0.5 m-0" style={{ color: '#445668' }}>
                      EMIS: <strong style={{ color: '#102033' }}>{selectedSchool.emisCode}</strong> •{' '}
                      {selectedSchool.levelLabel} • {selectedSchool.area}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedSchool(null)}
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors cursor-pointer bg-white hover:bg-[#E3F0DC] border border-[#4B7F3A]/20 text-[#102033]"
                  aria-label="Close school details"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-4 sm:p-6 lg:p-8 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
                {/* Left Column: Campus Image & Contacts */}
                <div className="lg:col-span-5 space-y-5 min-w-0">
                  <div
                    className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden shadow-sm bg-[#F2F8EF]"
                    style={{ border: '1px solid rgba(75,127,58,0.16)' }}
                  >
                    <SafeImage
                      src={selectedSchool.image}
                      alt={selectedSchool.name}
                      fallbackTitle={selectedSchool.name}
                      sizes="(max-width: 1023px) 100vw, 40vw"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none"
                    />
                    <div
                      className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg text-white"
                      style={{ backgroundColor: 'rgba(16, 38, 25, 0.85)' }}
                    >
                      <span>{selectedSchool.shift}</span>
                      <span style={{ color: '#C9DFBC' }}>Verified Campus</span>
                    </div>
                  </div>

                  {/* HM & Direct Contact */}
                  <div
                    className="p-4 sm:p-5 rounded-2xl space-y-3 text-xs"
                    style={{
                      backgroundColor: '#F8FAF7',
                      border: '1px solid rgba(75,127,58,0.14)',
                    }}
                  >
                    <h4
                      className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 m-0"
                      style={{ color: '#38662D' }}
                    >
                      <GraduationCap className="w-4 h-4 shrink-0" />
                      School Leadership & Contact
                    </h4>

                    <div
                      className="p-3 rounded-xl bg-white"
                      style={{ border: '1px solid rgba(75,127,58,0.12)' }}
                    >
                      <p className="text-[11px] m-0" style={{ color: '#4E6275' }}>
                        Head Master / Principal
                      </p>
                      <p className="text-sm font-bold mt-0.5 m-0" style={{ color: '#102033' }}>
                        {selectedSchool.headMaster}
                      </p>
                    </div>

                    <div className="space-y-2" style={{ color: '#445668' }}>
                      <div className="flex items-center gap-2.5">
                        <Smartphone className="w-4 h-4 shrink-0" style={{ color: '#4B7F3A' }} />
                        <span>
                          <strong>HM Mobile:</strong> {selectedSchool.hmMobile || 'Official Cell Connected'}
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Phone className="w-4 h-4 shrink-0" style={{ color: '#4B7F3A' }} />
                        <span>
                          <strong>School Landline:</strong> {selectedSchool.phone}
                        </span>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <Mail className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#4B7F3A' }} />
                        <span className="text-xs font-mono break-all">{selectedSchool.email}</span>
                      </div>
                      <div className="flex items-start gap-2.5 pt-0.5">
                        <MapPin className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#4B7F3A' }} />
                        <span>{selectedSchool.address}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: About School & Facilities */}
                <div className="lg:col-span-7 space-y-5 min-w-0">
                  <div
                    className="p-5 sm:p-6 rounded-2xl"
                    style={{
                      backgroundColor: '#F8FAF7',
                      border: '1px solid rgba(75,127,58,0.14)',
                    }}
                  >
                    <h4
                      className="text-sm font-bold flex items-center gap-2 mb-2 m-0"
                      style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
                    >
                      <School className="w-4 h-4 shrink-0" style={{ color: '#4B7F3A' }} />
                      <span>About {selectedSchool.name}</span>
                    </h4>
                    <p className="text-xs sm:text-sm leading-relaxed m-0" style={{ color: '#445668' }}>
                      {selectedSchool.about}
                    </p>
                  </div>

                  {/* Key Stats */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                    <div className="p-3.5 rounded-xl bg-white border border-[#4B7F3A]/15">
                      <span className="text-lg font-bold tabular-nums" style={{ color: '#102033' }}>
                        {selectedSchool.totalStudents}
                      </span>
                      <p className="text-[11px] mt-0.5 m-0" style={{ color: '#4E6275' }}>
                        Students
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white border border-[#4B7F3A]/15">
                      <span className="text-lg font-bold tabular-nums" style={{ color: '#38662D' }}>
                        {selectedSchool.totalTeachers}
                      </span>
                      <p className="text-[11px] mt-0.5 m-0" style={{ color: '#4E6275' }}>
                        Faculty
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white border border-[#4B7F3A]/15">
                      <span className="text-lg font-bold tabular-nums" style={{ color: '#38662D' }}>
                        {selectedSchool.classroomsCount || 18}
                      </span>
                      <p className="text-[11px] mt-0.5 m-0" style={{ color: '#4E6275' }}>
                        Classrooms
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white border border-[#4B7F3A]/15">
                      <span className="text-lg font-bold tabular-nums" style={{ color: '#B45309' }}>
                        {selectedSchool.establishedYear || 1974}
                      </span>
                      <p className="text-[11px] mt-0.5 m-0" style={{ color: '#4E6275' }}>
                        Est. Year
                      </p>
                    </div>
                  </div>

                  {/* Multi-Facility Checklist */}
                  <div
                    className="p-5 sm:p-6 rounded-2xl space-y-3"
                    style={{
                      backgroundColor: '#F8FAF7',
                      border: '1px solid rgba(75,127,58,0.14)',
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4
                        className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 m-0"
                        style={{ color: '#38662D' }}
                      >
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        Campus Facilities & Labs
                      </h4>
                      <span className="text-[11px]" style={{ color: '#4E6275' }}>
                        Verified by Inspection Officers
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                      {facilityLabels.map((facilityItem) => {
                        const isAvailable = selectedSchool.facilities?.[facilityItem.key] === true;
                        return (
                          <div
                            key={facilityItem.key}
                            className="p-2.5 rounded-xl border flex items-center justify-between gap-2 text-xs"
                            style={{
                              backgroundColor: isAvailable ? 'rgba(75,127,58,0.08)' : '#FFFFFF',
                              borderColor: isAvailable ? 'rgba(75,127,58,0.22)' : 'rgba(16,32,51,0.10)',
                            }}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              {facilityItem.icon}
                              <span
                                className="truncate"
                                style={{
                                  fontWeight: isAvailable ? 600 : 400,
                                  color: isAvailable ? '#102033' : '#4E6275',
                                }}
                              >
                                {facilityItem.label}
                              </span>
                            </div>

                            {isAvailable ? (
                              <span className="flex items-center gap-1 text-[11px] font-bold shrink-0" style={{ color: '#1B3E20' }}>
                                <CheckCircle2 className="w-3.5 h-3.5" style={{ color: '#38662D' }} /> Yes
                              </span>
                            ) : (
                              <span className="flex items-center gap-1 text-[11px] shrink-0" style={{ color: '#4E6275' }}>
                                <XCircle className="w-3.5 h-3.5" /> No
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Modal Action Footer */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setSelectedSchool(null)}
                      className="btn-secondary w-full sm:w-auto px-5 py-2.5 text-xs"
                    >
                      Close Profile
                    </button>
                    <a
                      href={`${portalUrl}/login`}
                      className="btn-primary w-full sm:w-auto px-6 py-2.5 text-xs"
                    >
                      <span>Access School Portal</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
