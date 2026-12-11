'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Search,
  Download,
  Eye,
  ChevronRight,
  X,
} from 'lucide-react';
import { STBB_CLASSES, STBB_EBOOKS } from '../../data/dynamicEbooks.js';
import SafeImage from '../../components/SafeImage.jsx';
import { PORTAL_URL } from '../../lib/siteConfig.js';

export default function EbooksLibraryPage() {
  const portalUrl = PORTAL_URL;
  const [selectedMedium, setSelectedMedium] = useState('ALL');
  const [selectedClassId, setSelectedClassId] = useState('1');
  const [searchQuery, setSearchQuery] = useState('');
  const [readingBook, setReadingBook] = useState(null);

  useEffect(() => {
    if (!readingBook) return undefined;

    const handleKeyDown = (keyboardEvent) => {
      if (keyboardEvent.key === 'Escape') {
        setReadingBook(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [readingBook]);

  const filteredBooks = STBB_EBOOKS.filter((book) => {
    const cleanedSearch = searchQuery.trim().toLowerCase();
    const matchesClass = selectedClassId === 'ALL' || book.classId === selectedClassId;
    const matchesMedium = selectedMedium === 'ALL' || book.medium === selectedMedium;
    const matchesSearch =
      !cleanedSearch ||
      book.title.toLowerCase().includes(cleanedSearch) ||
      book.urduTitle.toLowerCase().includes(cleanedSearch) ||
      book.subject.toLowerCase().includes(cleanedSearch) ||
      book.className.toLowerCase().includes(cleanedSearch);

    return matchesClass && matchesMedium && matchesSearch;
  });

  const recentBooks = STBB_EBOOKS.filter((bookItem) => bookItem.isRecent);
  const selectedClassObj = STBB_CLASSES.find((classItem) => classItem.id === selectedClassId);

  const mediumBadges = {
    URDU: { bg: '#38662D', label: 'Urdu' },
    ENGLISH: { bg: '#4B7F3A', label: 'English' },
    SINDHI: { bg: '#B45309', label: 'Sindhi' },
  };

  return (
    <div style={{ backgroundColor: '#F8FAF7' }}>
      <div className="section-container py-8 sm:py-10 space-y-8 sm:space-y-10">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs" style={{ color: '#445668' }}>
          <Link href="/" className="hover:text-[#38662D] transition-colors font-medium">
            <span>Home</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" style={{ color: '#4E6275' }} />
          <span className="font-semibold" style={{ color: '#38662D' }}>
            eBooks &amp; Sindh Textbooks Library
          </span>
          {selectedClassObj && (
            <>
              <ChevronRight className="w-3.5 h-3.5 shrink-0" style={{ color: '#4E6275' }} />
              <span className="font-semibold" style={{ color: '#102033' }}>
                {selectedClassObj.name}
              </span>
            </>
          )}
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
              <span>Sindh Textbook Board (STBB) Jamshoro E-Library</span>
            </div>

            <h1 className="section-heading leading-tight" style={{ fontFamily: 'var(--font-inter)' }}>
              Free Digital Textbooks &amp; Curriculum E-Books
            </h1>

            <p className="text-sm sm:text-base leading-relaxed m-0" style={{ color: '#445668' }}>
              Browse official Sindh curriculum textbooks from Class ECCE / Kachi to
              Class XII in Urdu, English, and Sindhi mediums.
            </p>
          </div>

          {/* Search Bar */}
          <div className="mt-6 sm:mt-8 relative max-w-2xl">
            <label htmlFor="ebook-search" className="sr-only">
              Search textbooks by title, subject, or class
            </label>
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none"
              style={{ color: '#38662D' }}
            />
            <input
              id="ebook-search"
              type="search"
              value={searchQuery}
              onChange={(inputChangeEvent) => setSearchQuery(inputChangeEvent.target.value)}
              placeholder="Search textbook by title, subject (e.g. Physics, Math, Riazi), or class..."
              className="w-full min-h-[48px] pl-12 pr-4 py-3.5 rounded-2xl text-sm bg-white border-[1.5px] border-[#4B7F3A]/25 text-[#102033] placeholder:text-[#4E6275] focus:outline-none focus:border-[#4B7F3A] focus:ring-4 focus:ring-[#4B7F3A]/10 transition-all"
            />
          </div>
        </div>

        {/* Medium Filter Selector Pills */}
        <div className="flex flex-wrap items-center gap-2.5">
          {[
            { id: 'ALL', label: 'All Mediums', activeBg: '#38662D', dot: null },
            { id: 'SINDHI', label: 'Sindhi', activeBg: '#B45309', dot: '#D97706' },
            { id: 'URDU', label: 'Urdu', activeBg: '#38662D', dot: '#4B7F3A' },
            { id: 'ENGLISH', label: 'English', activeBg: '#38662D', dot: '#7FAE6A' },
          ].map((mediumBtn) => {
            const isSelected = selectedMedium === mediumBtn.id;
            return (
              <button
                key={mediumBtn.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedMedium(mediumBtn.id)}
                className="min-h-[44px] flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer"
                style={{
                  backgroundColor: isSelected ? mediumBtn.activeBg : '#FFFFFF',
                  color: isSelected ? '#FFFFFF' : '#445668',
                  border: isSelected
                    ? `1px solid ${mediumBtn.activeBg}`
                    : '1px solid rgba(75, 127, 58, 0.18)',
                }}
              >
                {mediumBtn.dot && (
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: isSelected ? '#FFFFFF' : mediumBtn.dot }}
                  />
                )}
                <span>{mediumBtn.label}</span>
              </button>
            );
          })}
        </div>

        {/* 1. Browse by Class Grid */}
        <section className="space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2 border-l-4 pl-3" style={{ borderColor: '#4B7F3A' }}>
            <h2 className="text-lg sm:text-xl font-bold m-0" style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}>
              Browse by Class
            </h2>
            <button
              type="button"
              onClick={() => setSelectedClassId('ALL')}
              className="text-xs font-bold underline cursor-pointer py-1 px-2 rounded hover:bg-[#F2F8EF]"
              style={{ color: '#38662D' }}
            >
              Show All Classes
            </button>
          </div>

          <div className="grid grid-cols-2 min-[480px]:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {STBB_CLASSES.map((classOption) => {
              const isSelected = selectedClassId === classOption.id;
              return (
                <button
                  key={classOption.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setSelectedClassId(classOption.id);
                    setSearchQuery('');
                  }}
                  className="p-3.5 sm:p-4 rounded-2xl border text-center transition-all flex flex-col items-center justify-between min-h-[104px] group cursor-pointer"
                  style={{
                    backgroundColor: isSelected ? '#F2F8EF' : '#FFFFFF',
                    borderColor: isSelected ? '#38662D' : 'rgba(75, 127, 58, 0.14)',
                    boxShadow: isSelected
                      ? '0 4px 16px rgba(56,102,45,0.12)'
                      : '0 2px 10px rgba(16,38,25,0.04)',
                  }}
                >
                  <span className="text-2xl mb-1 group-hover:scale-110 transition-transform" aria-hidden="true">
                    {classOption.icon}
                  </span>
                  <span
                    className="text-xs font-bold block"
                    style={{ color: isSelected ? '#1B3E20' : '#102033' }}
                  >
                    {classOption.name}
                  </span>
                  <span className="text-[11px] mt-1 block" style={{ color: '#4E6275' }}>
                    {classOption.bookCount} books
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* 2. Class Dedicated Books View */}
        <section className="space-y-6 pt-6" style={{ borderTop: '1px solid rgba(75, 127, 58, 0.14)' }}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-l-4 pl-3" style={{ borderColor: '#4B7F3A' }}>
            <div>
              <h2 className="text-lg sm:text-2xl font-bold m-0" style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}>
                {selectedClassObj ? `${selectedClassObj.name} Textbooks` : 'All Available Textbooks'}
              </h2>
              <p className="text-xs mt-0.5 m-0" style={{ color: '#445668' }}>
                Approved curriculum catalog by Sindh Curriculum Council
              </p>
            </div>
            <span
              className="text-xs font-bold px-3.5 py-1.5 rounded-full shrink-0 self-start sm:self-auto"
              style={{
                backgroundColor: '#F2F8EF',
                color: '#1B3E20',
                border: '1px solid #C9DFBC',
              }}
            >
              {filteredBooks.length} textbook{filteredBooks.length === 1 ? '' : 's'} available
            </span>
          </div>

          {filteredBooks.length === 0 ? (
            <div className="glass-card p-10 text-center space-y-3 bg-white max-w-lg mx-auto">
              <BookOpen className="w-10 h-10 mx-auto" style={{ color: '#4B7F3A' }} />
              <h3 className="text-base font-bold m-0" style={{ color: '#102033' }}>
                No Textbooks Found
              </h3>
              <p className="text-sm m-0" style={{ color: '#445668' }}>
                No books matched your current class, medium, or search filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedMedium('ALL');
                  setSelectedClassId('ALL');
                  setSearchQuery('');
                }}
                className="btn-primary text-xs"
              >
                Show All Classes &amp; Mediums
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 min-[420px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
              {filteredBooks.map((book) => {
                const badge = mediumBadges[book.medium] || mediumBadges.ENGLISH;
                return (
                  <article
                    key={book.id}
                    className="glass-card glass-card-interactive flex flex-col justify-between group overflow-hidden bg-white"
                    style={{ borderRadius: '18px' }}
                  >
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F2F8EF]">
                      <SafeImage
                        src={book.coverImage}
                        alt={book.title}
                        fallbackTitle={book.title}
                        sizes="(max-width: 639px) 50vw, (max-width: 1023px) 25vw, 20vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent pointer-events-none"
                      />
                      <div className="absolute top-2.5 right-2.5">
                        <span
                          className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider text-white shadow-xs"
                          style={{ backgroundColor: badge.bg }}
                        >
                          {book.medium}
                        </span>
                      </div>
                      <div className="absolute bottom-2 left-2.5">
                        <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-white/95 text-[#102033]">
                          {book.year}
                        </span>
                      </div>
                    </div>

                    <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                      <div>
                        <h3
                          className="text-xs sm:text-sm font-bold group-hover:text-[#38662D] transition-colors line-clamp-2 leading-snug m-0"
                          style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
                        >
                          {book.title}
                        </h3>
                        <p className="text-xs line-clamp-1 mt-1 m-0" style={{ color: '#445668' }}>
                          {book.urduTitle}
                        </p>
                        <p className="text-[11px] mt-1 m-0" style={{ color: '#4E6275' }}>
                          {book.className} • {book.fileSize}
                        </p>
                      </div>

                      <div
                        className="pt-3 flex items-center gap-2"
                        style={{ borderTop: '1px solid rgba(75,127,58,0.12)' }}
                      >
                        <button
                          type="button"
                          onClick={() => setReadingBook(book)}
                          className="btn-secondary flex-1 py-2 px-3 text-xs"
                        >
                          <Eye className="w-3.5 h-3.5 shrink-0" />
                          <span>Inspect Book</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* 3. Recently Added Books */}
        <section className="space-y-4 pt-6" style={{ borderTop: '1px solid rgba(75, 127, 58, 0.14)' }}>
          <div className="flex flex-wrap items-center gap-3 border-l-4 pl-3" style={{ borderColor: '#4B7F3A' }}>
            <span
              className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider"
              style={{
                backgroundColor: '#E3F0DC',
                color: '#1B3E20',
                border: '1px solid #C9DFBC',
              }}
            >
              Featured
            </span>
            <h2 className="text-lg sm:text-xl font-bold m-0" style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}>
              Recently Added &amp; Updated Textbooks
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {recentBooks.map((book) => {
              const badge = mediumBadges[book.medium] || mediumBadges.ENGLISH;
              return (
                <button
                  key={`rec-${book.id}`}
                  type="button"
                  onClick={() => setReadingBook(book)}
                  className="glass-card glass-card-interactive p-3 flex flex-col justify-between group text-left bg-white cursor-pointer"
                  style={{ borderRadius: '16px' }}
                >
                  <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden mb-2.5 bg-[#F2F8EF]">
                    <SafeImage
                      src={book.coverImage}
                      alt={book.title}
                      fallbackTitle={book.title}
                      sizes="(max-width: 639px) 50vw, 16vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-1.5 right-1.5">
                      <span
                        className="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase text-white shadow-xs"
                        style={{ backgroundColor: badge.bg }}
                      >
                        {book.medium}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3
                      className="text-xs font-bold line-clamp-1 group-hover:text-[#38662D] transition-colors m-0"
                      style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
                    >
                      {book.title}
                    </h3>
                    <p className="text-[11px] mt-0.5 m-0" style={{ color: '#4E6275' }}>
                      {book.className} • {book.year}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Accessible Book Details Modal */}
        {readingBook && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ebook-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
            style={{ backgroundColor: 'rgba(16, 32, 51, 0.65)', backdropFilter: 'blur(6px)' }}
            onClick={() => setReadingBook(null)}
          >
            <div
              className="relative w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col bg-white border border-[#4B7F3A]/20"
              onClick={(modalClickEvent) => modalClickEvent.stopPropagation()}
            >
              <div
                className="p-4 sm:p-5 flex items-center justify-between gap-3"
                style={{
                  backgroundColor: '#F2F8EF',
                  borderBottom: '1px solid rgba(75,127,58,0.14)',
                }}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="p-2.5 rounded-xl text-white shrink-0"
                    style={{ backgroundColor: '#38662D' }}
                  >
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3
                      id="ebook-modal-title"
                      className="text-sm sm:text-base font-bold truncate m-0"
                      style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
                    >
                      {readingBook.title}
                    </h3>
                    <p className="text-xs m-0 mt-0.5" style={{ color: '#445668' }}>
                      {readingBook.className} • {readingBook.medium} Medium • {readingBook.pages} Pages
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setReadingBook(null)}
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors cursor-pointer bg-white hover:bg-[#E3F0DC] border border-[#4B7F3A]/20 text-[#102033]"
                  aria-label="Close textbook preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8 overflow-y-auto text-center space-y-5 flex-1">
                <div
                  className="relative w-44 sm:w-48 aspect-[3/4] mx-auto rounded-2xl overflow-hidden shadow-md bg-[#F2F8EF]"
                  style={{ border: '1px solid rgba(75,127,58,0.18)' }}
                >
                  <SafeImage
                    src={readingBook.coverImage}
                    alt={readingBook.title}
                    fallbackTitle={readingBook.title}
                    sizes="192px"
                    className="object-cover"
                  />
                </div>

                <div className="max-w-md mx-auto space-y-2">
                  <h4
                    className="text-base sm:text-lg font-bold m-0"
                    style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
                  >
                    Official Sindh Textbook Board Edition
                  </h4>
                  <p className="text-xs sm:text-sm m-0" style={{ color: '#445668' }}>
                    Approved for government schools across Sindh ({readingBook.fileSize}). Sign in to the student or teacher portal for full classroom distribution and syllabus downloads.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
                  {readingBook.downloadUrl && readingBook.downloadUrl !== '#' ? (
                    <a
                      href={readingBook.downloadUrl}
                      className="btn-primary text-xs sm:text-sm"
                    >
                      <Download className="w-4 h-4 shrink-0" />
                      <span>Download PDF ({readingBook.fileSize})</span>
                    </a>
                  ) : (
                    <a
                      href={`${portalUrl}/login`}
                      className="btn-primary text-xs sm:text-sm"
                    >
                      <BookOpen className="w-4 h-4 shrink-0" />
                      <span>Access Digital Library in Portal</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setReadingBook(null)}
                    className="btn-secondary text-xs sm:text-sm"
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
