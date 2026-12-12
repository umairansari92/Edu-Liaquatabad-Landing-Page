'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  School,
  Search,
  MapPin,
  GraduationCap,
  Phone,
  Mail,
  BookOpen,
  Users,
  Layers,
  Clock,
  Building2,
  X,
  ExternalLink,
  RefreshCw,
  AlertCircle,
} from 'lucide-react';
import OfficialLogo from './OfficialLogo.jsx';
import { PORTAL_URL } from '../lib/siteConfig.js';
import { extractSchoolBlock } from '../lib/publicData.js';

const GENDER_LABELS = {
  BOYS: 'Boys School',
  GIRLS: 'Girls School',
  CO_EDUCATION: 'Co-Education',
};

const LEVEL_LABELS = {
  ECE: 'Early Childhood (ECE)',
  PRIMARY: 'Primary',
  ELEMENTARY: 'Elementary',
  SECONDARY: 'Secondary',
  HIGHER_SECONDARY: 'Higher Secondary',
};

function formatGradeRange(gradeRange) {
  if (!gradeRange || (!gradeRange.lowestGrade && !gradeRange.highestGrade)) {
    return null;
  }
  const low = gradeRange.lowestGrade || '1';
  const high = gradeRange.highestGrade || '';
  if (!high || low === high) return `Grade ${low}`;
  return `Grades ${low} to ${high}`;
}

function formatMediumLabel(medium) {
  const upper = String(medium || '').toUpperCase();
  if (upper === 'URDU') return 'Urdu';
  if (upper === 'ENGLISH') return 'English';
  if (upper === 'SINDHI') return 'Sindhi';
  return medium;
}

function formatCountValue(numericValue) {
  return typeof numericValue === 'number' ? numericValue.toLocaleString() : '—';
}

/**
 * 07 — Live Town Schools Directory
 * Connected directly to GET /api/v1/public/schools displaying real registered
 * school profile statistics (enrolled students, teachers, support staff, classes,
 * sections, Head Master, EMIS/code, office contact, and daily/Friday timings).
 */
export default function SchoolFinder({
  initialSchools = [],
  initialSchoolsAvailable = false,
}) {
  const portalUrl = PORTAL_URL;

  const [schools, setSchools] = useState(Array.isArray(initialSchools) ? initialSchools : []);
  const [schoolsAvailable, setSchoolsAvailable] = useState(Boolean(initialSchoolsAvailable));
  const [isLoading, setIsLoading] = useState(!initialSchoolsAvailable && initialSchools.length === 0);
  const [hasError, setHasError] = useState(false);

  const [query, setQuery] = useState('');
  const [selectedArea, setSelectedArea] = useState('ALL');
  const [selectedGender, setSelectedGender] = useState('ALL');
  const [selectedLevel, setSelectedLevel] = useState('ALL');
  const [selectedSchool, setSelectedSchool] = useState(null);

  const fetchLiveSchools = useCallback(async () => {
    setIsLoading(true);
    setHasError(false);
    try {
      const response = await fetch('/api/v1/public/schools');
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const payload = await response.json();
      if (payload?.success && Array.isArray(payload?.data?.schools)) {
        setSchools(payload.data.schools);
        setSchoolsAvailable(true);
      } else {
        throw new Error('Unexpected response format');
      }
    } catch {
      if (!initialSchoolsAvailable) {
        setHasError(true);
      }
    } finally {
      setIsLoading(false);
    }
  }, [initialSchoolsAvailable]);

  useEffect(() => {
    fetchLiveSchools();
  }, [fetchLiveSchools]);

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

  const areaOptions = useMemo(() => {
    const blocks = new Set();
    for (const item of schools) {
      blocks.add(extractSchoolBlock(item.address));
    }
    return ['ALL', ...Array.from(blocks).sort((a, b) => a.localeCompare(b))];
  }, [schools]);

  const levelOptions = useMemo(() => {
    const presentLevels = new Set(schools.map((item) => item.schoolType).filter(Boolean));
    const ordered = ['ECE', 'PRIMARY', 'ELEMENTARY', 'SECONDARY', 'HIGHER_SECONDARY'];
    return [
      { id: 'ALL', label: 'All Levels' },
      ...ordered
        .filter((lvl) => presentLevels.has(lvl))
        .map((lvl) => ({ id: lvl, label: LEVEL_LABELS[lvl] || lvl })),
    ];
  }, [schools]);

  const filteredSchools = useMemo(() => {
    const cleanedQuery = query.trim().toLowerCase();
    return schools.filter((schoolItem) => {
      const nameText = String(schoolItem.name || '').toLowerCase();
      const codeText = String(schoolItem.schoolCode || '').toLowerCase();
      const addressText = String(schoolItem.address || '').toLowerCase();
      const emisText = String(schoolItem.emisCode || '').toLowerCase();
      const hmText = String(schoolItem.headMaster || '').toLowerCase();

      const matchesQuery =
        !cleanedQuery ||
        nameText.includes(cleanedQuery) ||
        codeText.includes(cleanedQuery) ||
        addressText.includes(cleanedQuery) ||
        emisText.includes(cleanedQuery) ||
        hmText.includes(cleanedQuery);

      const schoolBlock = extractSchoolBlock(schoolItem.address);
      const matchesArea = selectedArea === 'ALL' || schoolBlock === selectedArea;
      const matchesGender =
        selectedGender === 'ALL' || schoolItem.genderType === selectedGender;
      const matchesLevel =
        selectedLevel === 'ALL' || schoolItem.schoolType === selectedLevel;

      return matchesQuery && matchesArea && matchesGender && matchesLevel;
    });
  }, [schools, query, selectedArea, selectedGender, selectedLevel]);

  const hasActiveFilters =
    Boolean(query.trim()) ||
    selectedArea !== 'ALL' ||
    selectedGender !== 'ALL' ||
    selectedLevel !== 'ALL';

  const resetFilters = () => {
    setQuery('');
    setSelectedArea('ALL');
    setSelectedGender('ALL');
    setSelectedLevel('ALL');
  };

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
            Official Government Schools in Liaquatabad
          </h2>
          <p className="text-sm sm:text-base mt-2.5 leading-relaxed m-0" style={{ color: '#445668' }}>
            Search active public schools registered in the municipal database. Select any
            school card to view its verified Institutional Profile, Head Master, staff
            strength, enrolled students, and daily timings.
          </p>
        </div>

        {/* Search & Filter Toolbar */}
        <div
          className="p-4 sm:p-6 rounded-2xl mb-8 sm:mb-10 space-y-4 sm:space-y-5 bg-white shadow-sm"
          style={{
            border: '1px solid rgba(75,127,58,0.16)',
          }}
        >
          <div className="relative">
            <label htmlFor="school-search-input" className="sr-only">
              Search government schools by name, code, EMIS, HM name, or block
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
              placeholder="Search by school name, code, EMIS, Head Master, or block..."
              className="w-full min-h-[46px] pl-11 pr-4 py-3 rounded-xl text-sm bg-white border-[1.5px] border-[#4B7F3A]/25 text-[#102033] placeholder:text-[#4E6275] focus:outline-none focus:border-[#4B7F3A] focus:ring-4 focus:ring-[#4B7F3A]/10 transition-all"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            <div>
              <label
                htmlFor="filter-area"
                className="block text-[11px] font-bold uppercase tracking-wider mb-1.5"
                style={{ color: '#4E6275' }}
              >
                Block / Location
              </label>
              <select
                id="filter-area"
                value={selectedArea}
                onChange={(event) => setSelectedArea(event.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-xs sm:text-sm bg-white border-[1.5px] border-[#4B7F3A]/20 text-[#102033] focus:outline-none focus:border-[#4B7F3A]"
              >
                {areaOptions.map((areaItem) => (
                  <option key={areaItem} value={areaItem}>
                    {areaItem === 'ALL' ? 'All Liaquatabad Blocks' : areaItem}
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
                onChange={(event) => setSelectedGender(event.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-xs sm:text-sm bg-white border-[1.5px] border-[#4B7F3A]/20 text-[#102033] focus:outline-none focus:border-[#4B7F3A]"
              >
                <option value="ALL">All Schools</option>
                <option value="BOYS">Boys Schools</option>
                <option value="GIRLS">Girls Schools</option>
                <option value="CO_EDUCATION">Co-Education</option>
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
                onChange={(event) => setSelectedLevel(event.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-xs sm:text-sm bg-white border-[1.5px] border-[#4B7F3A]/20 text-[#102033] focus:outline-none focus:border-[#4B7F3A]"
              >
                {levelOptions.map((levelOption) => (
                  <option key={levelOption.id} value={levelOption.id}>
                    {levelOption.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div
            className="flex flex-wrap items-center justify-between gap-2 text-xs pt-3"
            style={{ borderTop: '1px solid rgba(75,127,58,0.12)', color: '#445668' }}
          >
            <span>
              {schoolsAvailable ? (
                <>
                  Showing <strong style={{ color: '#102033' }}>{filteredSchools.length}</strong> of{' '}
                  <strong style={{ color: '#102033' }}>{schools.length}</strong> active government schools
                </>
              ) : isLoading ? (
                'Synchronizing town schools directory...'
              ) : (
                'Directory status unavailable'
              )}
            </span>

            <div className="flex items-center gap-3">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="font-bold underline cursor-pointer py-1 px-2 rounded hover:bg-[#F2F8EF]"
                  style={{ color: '#38662D' }}
                >
                  Reset Filters
                </button>
              )}
              <button
                type="button"
                onClick={fetchLiveSchools}
                disabled={isLoading}
                className="inline-flex items-center gap-1 font-semibold py-1 px-2 rounded hover:bg-[#F2F8EF] cursor-pointer"
                style={{ color: '#38662D' }}
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </button>
            </div>
          </div>
        </div>

        {/* Loading / Error / Empty / Schools Grid States */}
        {hasError && schools.length === 0 ? (
          <div className="glass-card p-10 text-center space-y-3 max-w-lg mx-auto bg-white">
            <AlertCircle className="w-10 h-10 mx-auto" style={{ color: '#B45309' }} />
            <h3 className="text-base font-bold m-0" style={{ color: '#102033' }}>
              Schools Directory Temporarily Unavailable
            </h3>
            <p className="text-sm m-0" style={{ color: '#445668' }}>
              Unable to reach the live school registry right now. Please retry or sign in
              to the portal.
            </p>
            <button type="button" onClick={fetchLiveSchools} className="btn-primary text-xs">
              Retry Loading Schools
            </button>
          </div>
        ) : isLoading && schools.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {[1, 2, 3].map((placeholder) => (
              <div
                key={placeholder}
                className="glass-card p-6 bg-white space-y-3 animate-pulse"
                style={{ borderRadius: '20px' }}
              >
                <div className="h-5 w-24 rounded bg-[#E3F0DC]" />
                <div className="h-6 w-3/4 rounded bg-[#F2F8EF]" />
                <div className="h-4 w-full rounded bg-[#F2F8EF]" />
                <div className="h-16 w-full rounded bg-[#F8FAF7]" />
              </div>
            ))}
          </div>
        ) : schools.length === 0 ? (
          <div className="glass-card p-10 text-center space-y-3 max-w-lg mx-auto bg-white">
            <School className="w-10 h-10 mx-auto" style={{ color: '#4B7F3A' }} />
            <h3 className="text-base font-bold m-0" style={{ color: '#102033' }}>
              No Active Public Schools Published Yet
            </h3>
            <p className="text-sm m-0" style={{ color: '#445668' }}>
              Active school records registered by Education Department administrators will
              appear here automatically.
            </p>
          </div>
        ) : filteredSchools.length === 0 ? (
          <div className="glass-card p-10 text-center space-y-3 max-w-lg mx-auto bg-white">
            <School className="w-10 h-10 mx-auto" style={{ color: '#4B7F3A' }} />
            <h3 className="text-base font-bold m-0" style={{ color: '#102033' }}>
              No Matching Schools Found
            </h3>
            <p className="text-sm m-0" style={{ color: '#445668' }}>
              Try adjusting your search keywords or clearing active filters.
            </p>
            <button type="button" onClick={resetFilters} className="btn-primary text-xs">
              Show All {schools.length} Schools
            </button>
          </div>
        ) : (
          /* Real Backend Schools Cards Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredSchools.map((schoolItem) => {
              const gradeLabel = formatGradeRange(schoolItem.gradeRange);
              const genderLabel =
                GENDER_LABELS[schoolItem.genderType] || schoolItem.genderType || 'Government School';
              const levelLabel =
                LEVEL_LABELS[schoolItem.schoolType] || schoolItem.schoolType || 'Public School';
              const mediums = Array.isArray(schoolItem.supportedMediums)
                ? schoolItem.supportedMediums.map(formatMediumLabel)
                : [];

              return (
                <article
                  key={schoolItem._id || schoolItem.schoolCode || schoolItem.name}
                  onClick={() => setSelectedSchool(schoolItem)}
                  className="glass-card glass-card-interactive p-5 sm:p-6 flex flex-col justify-between group cursor-pointer bg-white"
                  style={{ borderRadius: '20px' }}
                >
                  <div>
                    {/* Header Badges & Official Crest */}
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {schoolItem.schoolCode && (
                          <span
                            className="px-2.5 py-1 rounded-lg text-[11px] font-bold text-white tracking-wider font-mono shadow-xs"
                            style={{ backgroundColor: '#38662D' }}
                          >
                            {schoolItem.schoolCode}
                          </span>
                        )}
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#F2F8EF] text-[#1B3E20] border border-[#C9DFBC]">
                          {levelLabel}
                        </span>
                      </div>

                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                        style={{ backgroundColor: '#F2F8EF', border: '1px solid #C9DFBC' }}
                      >
                        <OfficialLogo
                          variant="custom"
                          useTransparent={true}
                          className="w-6 h-6"
                          alt="TMC Liaquatabad Emblem"
                        />
                      </div>
                    </div>

                    {/* School Name */}
                    <h3
                      className="text-base sm:text-[17px] font-bold transition-colors group-hover:text-[#38662D] leading-snug m-0"
                      style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
                    >
                      {schoolItem.name}
                    </h3>

                    {/* Core Profile Details */}
                    <div className="mt-3.5 space-y-2 text-xs" style={{ color: '#445668' }}>
                      <div className="flex items-start gap-2">
                        <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: '#4B7F3A' }} />
                        <span className="line-clamp-2">{schoolItem.address || 'Liaquatabad Town, Karachi'}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <GraduationCap className="w-3.5 h-3.5 shrink-0" style={{ color: '#4B7F3A' }} />
                        <span className="truncate">
                          <strong>HM:</strong> {schoolItem.headMaster || 'Appointment pending'}
                        </span>
                      </div>

                      {schoolItem.contactPhone && (
                        <div className="flex items-center gap-2">
                          <Phone className="w-3.5 h-3.5 shrink-0" style={{ color: '#4B7F3A' }} />
                          <span>{schoolItem.contactPhone}</span>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <Users className="w-3.5 h-3.5 shrink-0" style={{ color: '#4B7F3A' }} />
                        <span>{genderLabel}</span>
                        {gradeLabel && (
                          <>
                            <span aria-hidden="true">•</span>
                            <span>{gradeLabel}</span>
                          </>
                        )}
                        {mediums.length > 0 && (
                          <>
                            <span aria-hidden="true">•</span>
                            <span>{mediums.join(' & ')}</span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Live Strength Counters (Matching Institutional Profile) */}
                    <div
                      className="mt-4 pt-3.5 grid grid-cols-2 sm:grid-cols-4 gap-2 text-center"
                      style={{ borderTop: '1px solid rgba(75,127,58,0.12)' }}
                    >
                      <div className="p-2 rounded-xl bg-[#F8FAF7] border border-[#4B7F3A]/15">
                        <span className="text-sm font-bold tabular-nums" style={{ color: '#102033' }}>
                          {formatCountValue(schoolItem.studentCount)}
                        </span>
                        <p className="text-[11px] m-0" style={{ color: '#4E6275' }}>
                          Students
                        </p>
                      </div>
                      <div className="p-2 rounded-xl bg-[#F2F8EF] border border-[#C9DFBC]">
                        <span className="text-sm font-bold tabular-nums" style={{ color: '#38662D' }}>
                          {formatCountValue(schoolItem.teacherCount)}
                        </span>
                        <p className="text-[11px] m-0" style={{ color: '#1B3E20' }}>
                          Teachers
                        </p>
                      </div>
                      <div className="p-2 rounded-xl bg-[#F8FAF7] border border-[#4B7F3A]/15">
                        <span className="text-sm font-bold tabular-nums" style={{ color: '#102033' }}>
                          {formatCountValue(schoolItem.nonTeachingStaffCount)}
                        </span>
                        <p className="text-[11px] m-0" style={{ color: '#4E6275' }}>
                          Support
                        </p>
                      </div>
                      <div className="p-2 rounded-xl bg-[#F2F8EF] border border-[#C9DFBC]">
                        <span className="text-sm font-bold tabular-nums" style={{ color: '#38662D' }}>
                          {formatCountValue(schoolItem.classesCount)}
                        </span>
                        <p className="text-[11px] m-0" style={{ color: '#1B3E20' }}>
                          Classes
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Action */}
                  <div className="mt-4 pt-3" style={{ borderTop: '1px solid rgba(75,127,58,0.12)' }}>
                    <button
                      type="button"
                      onClick={(clickEvent) => {
                        clickEvent.stopPropagation();
                        setSelectedSchool(schoolItem);
                      }}
                      className="w-full min-h-[40px] flex items-center justify-between text-xs font-bold text-[#38662D] hover:text-[#1B3E20] transition-colors cursor-pointer text-left"
                    >
                      <span>View Institutional Profile</span>
                      <ExternalLink className="w-4 h-4 shrink-0" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Accessible Full Institutional Profile Modal */}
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
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 shadow-xs bg-white"
                    style={{ border: '1px solid #C9DFBC' }}
                  >
                    <OfficialLogo
                      variant="custom"
                      useTransparent={true}
                      className="w-8 h-8"
                      alt="TMC Liaquatabad Emblem"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      {selectedSchool.schoolCode && (
                        <span
                          className="px-2 py-0.5 rounded text-[11px] font-bold font-mono text-white"
                          style={{ backgroundColor: '#38662D' }}
                        >
                          {selectedSchool.schoolCode}
                        </span>
                      )}
                      {selectedSchool.emisCode && (
                        <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-white text-[#102033] border border-[#C9DFBC]">
                          EMIS: {selectedSchool.emisCode}
                        </span>
                      )}
                      <span className="text-xs font-semibold" style={{ color: '#38662D' }}>
                        {LEVEL_LABELS[selectedSchool.schoolType] || selectedSchool.schoolType} •{' '}
                        {GENDER_LABELS[selectedSchool.genderType] || selectedSchool.genderType}
                      </span>
                    </div>
                    <h3
                      id="school-modal-title"
                      className="text-base sm:text-xl font-bold leading-snug m-0"
                      style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
                    >
                      {selectedSchool.name}
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedSchool(null)}
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors cursor-pointer bg-white hover:bg-[#E3F0DC] border border-[#4B7F3A]/20 text-[#102033]"
                  aria-label="Close school profile"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-4 sm:p-6 lg:p-8 overflow-y-auto space-y-6">
                {/* 4 Live Institutional Strength KPIs (Matching Institutional Profile) */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                  <div className="p-4 rounded-2xl bg-[#F8FAF7] border border-[#4B7F3A]/15 flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-[#E3F0DC] text-[#38662D]">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-bold uppercase tracking-wider block" style={{ color: '#4E6275' }}>
                        Registered Students
                      </span>
                      <span className="text-xl sm:text-2xl font-extrabold tabular-nums block" style={{ color: '#102033' }}>
                        {formatCountValue(selectedSchool.studentCount)}
                      </span>
                      <span className="text-[11px] block" style={{ color: '#445668' }}>
                        Active enrollments
                      </span>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F2F8EF] border border-[#C9DFBC] flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-white text-[#38662D] border border-[#C9DFBC]">
                      <Users className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-bold uppercase tracking-wider block" style={{ color: '#1B3E20' }}>
                        Teaching Faculty
                      </span>
                      <span className="text-xl sm:text-2xl font-extrabold tabular-nums block" style={{ color: '#38662D' }}>
                        {formatCountValue(selectedSchool.teacherCount)}
                      </span>
                      <span className="text-[11px] block" style={{ color: '#38662D' }}>
                        Active teachers
                      </span>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F8FAF7] border border-[#4B7F3A]/15 flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-white text-[#102033] border border-[#4B7F3A]/15">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-bold uppercase tracking-wider block" style={{ color: '#4E6275' }}>
                        Support Staff
                      </span>
                      <span className="text-xl sm:text-2xl font-extrabold tabular-nums block" style={{ color: '#102033' }}>
                        {formatCountValue(selectedSchool.nonTeachingStaffCount)}
                      </span>
                      <span className="text-[11px] block" style={{ color: '#445668' }}>
                        Administrative &amp; facility staff
                      </span>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F2F8EF] border border-[#C9DFBC] flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-white text-[#38662D] border border-[#C9DFBC]">
                      <Layers className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-bold uppercase tracking-wider block" style={{ color: '#1B3E20' }}>
                        Academic Units
                      </span>
                      <span className="text-xl sm:text-2xl font-extrabold tabular-nums block" style={{ color: '#38662D' }}>
                        {formatCountValue(selectedSchool.classesCount)}{' '}
                        <span className="text-xs font-semibold">Classes</span>
                      </span>
                      <span className="text-[11px] block" style={{ color: '#38662D' }}>
                        {formatCountValue(selectedSchool.sectionsCount)} active sections
                      </span>
                    </div>
                  </div>
                </div>

                {/* 3 Institutional Metadata Columns */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Card 1: Registration */}
                  <div className="p-5 rounded-2xl bg-[#F8FAF7] border border-[#4B7F3A]/15 space-y-3 text-xs sm:text-sm">
                    <h4 className="text-xs font-bold uppercase tracking-wider m-0" style={{ color: '#38662D' }}>
                      Institutional Registration
                    </h4>
                    <div>
                      <span className="text-xs block" style={{ color: '#4E6275' }}>
                        SEMIS / School Code
                      </span>
                      <strong className="font-mono" style={{ color: '#102033' }}>
                        {selectedSchool.emisCode || selectedSchool.schoolCode || '—'}
                      </strong>
                    </div>
                    <div>
                      <span className="text-xs block" style={{ color: '#4E6275' }}>
                        Institution Category
                      </span>
                      <strong style={{ color: '#102033' }}>
                        {LEVEL_LABELS[selectedSchool.schoolType] || selectedSchool.schoolType}
                      </strong>
                    </div>
                    <div>
                      <span className="text-xs block" style={{ color: '#4E6275' }}>
                        Instruction Mediums
                      </span>
                      <strong style={{ color: '#38662D' }}>
                        {Array.isArray(selectedSchool.supportedMediums) && selectedSchool.supportedMediums.length > 0
                          ? selectedSchool.supportedMediums.map(formatMediumLabel).join(', ')
                          : 'Urdu, English'}
                      </strong>
                    </div>
                  </div>

                  {/* Card 2: Academic Structure */}
                  <div className="p-5 rounded-2xl bg-[#F8FAF7] border border-[#4B7F3A]/15 space-y-3 text-xs sm:text-sm">
                    <h4 className="text-xs font-bold uppercase tracking-wider m-0" style={{ color: '#38662D' }}>
                      Academic Structure
                    </h4>
                    <div>
                      <span className="text-xs block" style={{ color: '#4E6275' }}>
                        Grade Levels
                      </span>
                      <strong style={{ color: '#102033' }}>
                        {formatGradeRange(selectedSchool.gradeRange) || 'Configured per campus'}
                      </strong>
                    </div>
                    <div>
                      <span className="text-xs block" style={{ color: '#4E6275' }}>
                        Daily Schedule
                      </span>
                      <strong style={{ color: '#102033' }}>
                        {selectedSchool.timings?.regular
                          ? `${selectedSchool.timings.regular.startTime} – ${selectedSchool.timings.regular.endTime}`
                          : '08:00 – 13:30'}
                      </strong>
                    </div>
                    <div>
                      <span className="text-xs block" style={{ color: '#4E6275' }}>
                        Active Sections
                      </span>
                      <strong style={{ color: '#102033' }}>
                        {typeof selectedSchool.sectionsCount === 'number'
                          ? `${selectedSchool.sectionsCount} active sections`
                          : '—'}
                      </strong>
                    </div>
                  </div>

                  {/* Card 3: Administration & Location */}
                  <div className="p-5 rounded-2xl bg-[#F8FAF7] border border-[#4B7F3A]/15 space-y-3 text-xs sm:text-sm">
                    <h4 className="text-xs font-bold uppercase tracking-wider m-0" style={{ color: '#38662D' }}>
                      School Administration &amp; Contact
                    </h4>
                    <div>
                      <span className="text-xs block" style={{ color: '#4E6275' }}>
                        Head Master in Charge
                      </span>
                      <strong style={{ color: '#102033' }}>
                        {selectedSchool.headMaster || 'Appointment pending'}
                      </strong>
                      {selectedSchool.headMasterDesignation && (
                        <span className="text-xs block mt-0.5" style={{ color: '#38662D' }}>
                          {selectedSchool.headMasterDesignation}
                        </span>
                      )}
                    </div>
                    <div className="flex items-start gap-2">
                      <Phone className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#4B7F3A' }} />
                      <span style={{ color: '#445668' }}>
                        {selectedSchool.contactPhone || 'Campus contact not listed publicly'}
                      </span>
                    </div>
                    {selectedSchool.contactEmail && (
                      <div className="flex items-start gap-2">
                        <Mail className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#4B7F3A' }} />
                        <span className="font-mono text-xs break-all" style={{ color: '#445668' }}>
                          {selectedSchool.contactEmail}
                        </span>
                      </div>
                    )}
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#4B7F3A' }} />
                      <span style={{ color: '#445668' }}>
                        {selectedSchool.address || 'Liaquatabad Town Centre, Karachi'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Operational Timings Panel (PKT UTC+5) */}
                {selectedSchool.timings && (
                  <div className="p-5 rounded-2xl bg-white border border-[#4B7F3A]/16 space-y-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-[#F2F8EF] text-[#38662D] border border-[#C9DFBC] shrink-0">
                        <Clock className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold m-0" style={{ color: '#102033' }}>
                          School Operational Timings
                        </h4>
                        <p className="text-xs m-0" style={{ color: '#4E6275' }}>
                          Enforced in Pakistan Standard Time (Asia/Karachi PKT, UTC+5)
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div className="p-4 rounded-xl bg-[#F8FAF7] border border-[#4B7F3A]/15">
                        <span className="text-[11px] font-bold uppercase tracking-wider block" style={{ color: '#38662D' }}>
                          Regular Days (Mon – Thu, Sat)
                        </span>
                        <span className="text-base font-bold mt-1 block tabular-nums" style={{ color: '#102033' }}>
                          {selectedSchool.timings.regular?.startTime} – {selectedSchool.timings.regular?.endTime}
                        </span>
                      </div>

                      <div className="p-4 rounded-xl bg-[#F2F8EF] border border-[#C9DFBC]">
                        <span className="text-[11px] font-bold uppercase tracking-wider block" style={{ color: '#1B3E20' }}>
                          Friday Special (Jummah)
                        </span>
                        <span className="text-base font-bold mt-1 block tabular-nums" style={{ color: '#102033' }}>
                          {selectedSchool.timings.friday?.startTime} – {selectedSchool.timings.friday?.endTime}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Action CTA Footer */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setSelectedSchool(null)}
                    className="btn-secondary w-full sm:w-auto px-5 py-2.5 text-xs sm:text-sm"
                  >
                    Close Details
                  </button>
                  <a
                    href={`${portalUrl}/login`}
                    className="btn-primary w-full sm:w-auto px-6 py-2.5 text-xs sm:text-sm"
                  >
                    <span>Open School Portal</span>
                    <ExternalLink className="w-4 h-4 shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
