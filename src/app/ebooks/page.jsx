'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Search,
  ChevronRight,
  ExternalLink,
  Layers,
  Info,
} from 'lucide-react';
import { PORTAL_URL } from '../../lib/siteConfig.js';

/**
 * Verified Sindh Textbook Board (STBB) Jamshoro Class & Subject Framework
 * Preserves public curriculum reference without fabricated file sizes, invented book counts,
 * stock cover photos, or non-functional download links.
 */
const CURRICULUM_STAGES = [
  {
    id: 'kachi',
    name: 'ECCE / Kachi',
    stage: 'Early Childhood',
    mediums: ['URDU', 'ENGLISH', 'SINDHI'],
    subjects: ['Urdu Primer', 'English Readiness', 'Early Numeracy', 'General Awareness'],
  },
  {
    id: '1-5',
    name: 'Classes I – V',
    stage: 'Primary Wing',
    mediums: ['URDU', 'ENGLISH', 'SINDHI'],
    subjects: [
      'Urdu / Sindhi Compulsory',
      'English',
      'Mathematics',
      'General Knowledge & Science',
      'Islamiat / Ethics',
      'Social Studies',
    ],
  },
  {
    id: '6-8',
    name: 'Classes VI – VIII',
    stage: 'Elementary / Middle',
    mediums: ['URDU', 'ENGLISH', 'SINDHI'],
    subjects: [
      'Urdu',
      'English',
      'Sindhi Salees / Asan Sindhi',
      'Mathematics',
      'General Science',
      'Computer Education',
      'History & Geography',
      'Islamiat / Ethics',
    ],
  },
  {
    id: '9-10',
    name: 'Classes IX – X',
    stage: 'Secondary (Matric)',
    mediums: ['URDU', 'ENGLISH', 'SINDHI'],
    subjects: [
      'English Compulsory',
      'Urdu Lazmi / Sindhi',
      'Pakistan Studies & Islamiat',
      'Mathematics',
      'Physics & Chemistry',
      'Biology / Computer Science',
    ],
  },
  {
    id: '11-12',
    name: 'Classes XI – XII',
    stage: 'Higher Secondary',
    mediums: ['URDU', 'ENGLISH', 'SINDHI'],
    subjects: [
      'English',
      'Urdu / Sindhi',
      'Pakistan Studies & Islamiat',
      'Pre-Engineering / Pre-Medical / Computer Science / Commerce Electives',
    ],
  },
];

export default function EbooksLibraryPage() {
  const portalUrl = PORTAL_URL;
  const [selectedMedium, setSelectedMedium] = useState('ALL');
  const [selectedStageId, setSelectedStageId] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStages = CURRICULUM_STAGES.filter((stageItem) => {
    const matchesStage = selectedStageId === 'ALL' || stageItem.id === selectedStageId;
    const matchesMedium =
      selectedMedium === 'ALL' || stageItem.mediums.includes(selectedMedium);
    const cleanedSearch = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !cleanedSearch ||
      stageItem.name.toLowerCase().includes(cleanedSearch) ||
      stageItem.stage.toLowerCase().includes(cleanedSearch) ||
      stageItem.subjects.some((subj) => subj.toLowerCase().includes(cleanedSearch));

    return matchesStage && matchesMedium && matchesSearch;
  });

  return (
    <div style={{ backgroundColor: '#F8FAF7' }}>
      <div className="section-container py-8 sm:py-10 space-y-8 sm:space-y-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs"
          style={{ color: '#445668' }}
        >
          <Link href="/" className="hover:text-[#38662D] transition-colors font-medium">
            <span>Home</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" style={{ color: '#4E6275' }} />
          <span className="font-semibold" style={{ color: '#38662D' }}>
            Sindh Curriculum &amp; Textbook Access Guide
          </span>
        </nav>

        {/* Header Banner */}
        <div
          className="p-6 sm:p-10 rounded-3xl relative overflow-hidden"
          style={{
            backgroundColor: '#F2F8EF',
            border: '1px solid rgba(75, 127, 58, 0.16)',
            boxShadow: '0 8px 28px rgba(16, 38, 25, 0.05)',
          }}
        >
          <div className="max-w-3xl space-y-3.5">
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #C9DFBC',
                color: '#1B3E20',
              }}
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" style={{ color: '#38662D' }} />
              <span>Sindh Textbook Board (STBB) Curriculum Framework</span>
            </div>

            <h1 className="section-heading leading-tight" style={{ fontFamily: 'var(--font-inter)' }}>
              Sindh Curriculum Stages &amp; Textbook Guide
            </h1>

            <p className="text-sm sm:text-base leading-relaxed m-0" style={{ color: '#445668' }}>
              Explore class-wise curriculum structure across Urdu, English, and Sindhi
              mediums from ECCE / Kachi through Class XII. Verified digital handouts and
              syllabus circulars are shared with students inside the School Portal.
            </p>
          </div>

          {/* Search Input */}
          <div className="mt-6 sm:mt-8 relative max-w-2xl">
            <label htmlFor="curriculum-search" className="sr-only">
              Search curriculum stages or subjects
            </label>
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none"
              style={{ color: '#38662D' }}
            />
            <input
              id="curriculum-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search by class range (e.g. Primary, Matric) or subject (Mathematics, Physics, Urdu)..."
              className="w-full min-h-[48px] pl-12 pr-4 py-3.5 rounded-2xl text-sm bg-white border-[1.5px] border-[#4B7F3A]/25 text-[#102033] placeholder:text-[#4E6275] focus:outline-none focus:border-[#4B7F3A] focus:ring-4 focus:ring-[#4B7F3A]/10 transition-all"
            />
          </div>
        </div>

        {/* Medium & Stage Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by medium">
            {[
              { id: 'ALL', label: 'All Mediums' },
              { id: 'URDU', label: 'Urdu Medium' },
              { id: 'ENGLISH', label: 'English Medium' },
              { id: 'SINDHI', label: 'Sindhi Medium' },
            ].map((mediumBtn) => {
              const isSelected = selectedMedium === mediumBtn.id;
              return (
                <button
                  key={mediumBtn.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedMedium(mediumBtn.id)}
                  className="min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer"
                  style={{
                    backgroundColor: isSelected ? '#38662D' : '#FFFFFF',
                    color: isSelected ? '#FFFFFF' : '#445668',
                    border: isSelected ? '1px solid #38662D' : '1px solid rgba(75,127,58,0.18)',
                  }}
                >
                  {mediumBtn.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by stage">
            <button
              type="button"
              aria-pressed={selectedStageId === 'ALL'}
              onClick={() => setSelectedStageId('ALL')}
              className="min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer"
              style={{
                backgroundColor: selectedStageId === 'ALL' ? '#E3F0DC' : '#FFFFFF',
                color: '#1B3E20',
                border: '1px solid #C9DFBC',
              }}
            >
              All Stages
            </button>
            {CURRICULUM_STAGES.map((stage) => (
              <button
                key={stage.id}
                type="button"
                aria-pressed={selectedStageId === stage.id}
                onClick={() => setSelectedStageId(stage.id)}
                className="min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer"
                style={{
                  backgroundColor: selectedStageId === stage.id ? '#38662D' : '#FFFFFF',
                  color: selectedStageId === stage.id ? '#FFFFFF' : '#445668',
                  border:
                    selectedStageId === stage.id
                      ? '1px solid #38662D'
                      : '1px solid rgba(75,127,58,0.18)',
                }}
              >
                {stage.name}
              </button>
            ))}
          </div>
        </div>

        {/* Curriculum Stage Cards */}
        {filteredStages.length === 0 ? (
          <div className="glass-card p-10 text-center space-y-3 bg-white max-w-lg mx-auto">
            <BookOpen className="w-10 h-10 mx-auto" style={{ color: '#4B7F3A' }} />
            <h2 className="text-base font-bold m-0" style={{ color: '#102033' }}>
              No Matching Curriculum Stages Found
            </h2>
            <p className="text-sm m-0" style={{ color: '#445668' }}>
              Clear your search filter to view all Sindh curriculum stages.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedMedium('ALL');
                setSelectedStageId('ALL');
                setSearchQuery('');
              }}
              className="btn-primary text-xs"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredStages.map((stageItem) => (
              <article
                key={stageItem.id}
                className="glass-card p-6 flex flex-col justify-between bg-white"
                style={{ borderRadius: '20px' }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: '#E3F0DC', border: '1px solid #C9DFBC' }}
                    >
                      <Layers className="w-5 h-5" style={{ color: '#38662D' }} />
                    </div>
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[#F2F8EF] text-[#1B3E20] border border-[#C9DFBC]">
                      {stageItem.stage}
                    </span>
                  </div>

                  <h2
                    className="text-lg font-bold m-0"
                    style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
                  >
                    {stageItem.name}
                  </h2>

                  <p className="text-xs font-semibold mt-1 m-0" style={{ color: '#38662D' }}>
                    Mediums: Urdu, English &amp; Sindhi
                  </p>

                  <ul className="mt-4 space-y-1.5 pl-4 text-xs sm:text-sm m-0" style={{ color: '#445668' }}>
                    {stageItem.subjects.map((subj) => (
                      <li key={subj}>{subj}</li>
                    ))}
                  </ul>
                </div>

                <div
                  className="mt-5 pt-4 flex items-center justify-between text-xs"
                  style={{ borderTop: '1px solid rgba(75,127,58,0.12)' }}
                >
                  <a
                    href={`${portalUrl}/login`}
                    className="font-bold text-[#38662D] hover:text-[#1B3E20] inline-flex items-center gap-1.5 no-underline"
                  >
                    <span>View School Documents in Portal</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Transparent Public Catalog Notice */}
        <div
          className="p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{
            backgroundColor: '#F2F8EF',
            border: '1px solid #C9DFBC',
          }}
        >
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 shrink-0 mt-0.5" style={{ color: '#38662D' }} />
            <p className="text-xs sm:text-sm m-0 leading-relaxed" style={{ color: '#1B3E20' }}>
              Direct public textbook PDF hosting requires a dedicated public resource
              catalog endpoint. Enrolled students and teachers can access school-published
              syllabi and study notices directly inside the authenticated portal.
            </p>
          </div>
          <a href={`${portalUrl}/login`} className="btn-primary text-xs sm:text-sm shrink-0">
            <span>Open Portal</span>
            <ExternalLink className="w-4 h-4 shrink-0" />
          </a>
        </div>
      </div>
    </div>
  );
}
