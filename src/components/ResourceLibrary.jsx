'use client';

import React from 'react';
import Link from 'next/link';
import { BookOpen, FileText, GraduationCap, ArrowRight } from 'lucide-react';

const resourceCategories = [
  {
    icon: BookOpen,
    title: 'Textbooks',
    count: '120+ Books',
    description: 'Official Sindh Textbook Board PDFs',
    href: '/ebooks',
  },
  {
    icon: FileText,
    title: 'Circulars & Orders',
    count: '85+ Documents',
    description: 'Government official notices',
    href: '#notices',
  },
  {
    icon: GraduationCap,
    title: 'Syllabus & Curriculum',
    count: 'All Classes',
    description: 'Class 1 to 12 curriculum resources',
    href: '/ebooks',
  },
];

const featuredBooks = [
  { title: 'Mathematics Class 9', subject: 'Mathematics', className: 'Class 9', size: '26.3 MB' },
  { title: 'Computer Education Class 8', subject: 'Computer Science', className: 'Class 8', size: '24.1 MB' },
  { title: 'Urdu Reader Class 1', subject: 'Urdu', className: 'Class 1', size: '16.5 MB' },
  { title: 'Chemistry Class 10', subject: 'Chemistry', className: 'Class 10', size: '31.2 MB' },
];

export default function ResourceLibrary() {
  return (
    <section
      id="resources"
      className="section-padding"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div className="section-container">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="section-label">
              <span
                className="w-1.5 h-1.5 rounded-full inline-block"
                style={{ backgroundColor: '#4B7F3A' }}
              />
              Public Resource Library
            </span>
            <h2 className="section-heading" style={{ fontFamily: 'var(--font-inter)' }}>
              Sindh Education Resource Hub
            </h2>
            <p className="mt-2 text-sm sm:text-base m-0" style={{ color: '#445668' }}>
              Free digital textbooks, syllabi &amp; official documents for all students
            </p>
          </div>
          <Link href="/ebooks" className="btn-primary text-xs sm:text-sm shrink-0 self-start sm:self-auto">
            <span>Browse Full Library</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>
        </div>

        {/* Resource Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {resourceCategories.map((categoryItem) => {
            const Icon = categoryItem.icon;

            return (
              <a
                key={categoryItem.title}
                href={categoryItem.href}
                className="glass-card glass-card-interactive p-5 sm:p-6 flex flex-col gap-3 no-underline group"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors group-hover:bg-[#E3F0DC]"
                  style={{ backgroundColor: 'rgba(75,127,58,0.10)' }}
                >
                  <Icon className="w-5 h-5" style={{ color: '#38662D' }} />
                </div>
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3
                      className="font-bold text-sm sm:text-base group-hover:text-[#38662D] transition-colors m-0"
                      style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
                    >
                      {categoryItem.title}
                    </h3>
                    <span className="text-xs font-bold" style={{ color: '#38662D' }}>
                      {categoryItem.count}
                    </span>
                  </div>
                  <p className="text-xs mt-1 m-0" style={{ color: '#4E6275' }}>
                    {categoryItem.description}
                  </p>
                </div>
              </a>
            );
          })}
        </div>

        {/* Featured Books Rows */}
        <div>
          <h3 className="text-sm font-bold mb-3.5" style={{ color: '#445668' }}>
            Popular Textbooks
          </h3>
          <div
            className="rounded-2xl overflow-hidden bg-white"
            style={{
              border: '1px solid rgba(75,127,58,0.16)',
              boxShadow: '0 8px 28px rgba(16,38,25,0.05)',
            }}
          >
            {featuredBooks.map((featuredBook, bookIndex) => {
              const isLast = bookIndex === featuredBooks.length - 1;
              return (
                <div
                  key={featuredBook.title}
                  className="flex items-center justify-between gap-3 sm:gap-4 px-4 sm:px-6 py-3.5 hover:bg-[#F8FAF7] transition-colors"
                  style={{
                    borderBottom: isLast ? 'none' : '1px solid rgba(75,127,58,0.12)',
                  }}
                >
                  <div className="flex items-center gap-3.5 min-w-0 flex-1">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: '#F2F8EF', border: '1px solid #C9DFBC' }}
                    >
                      <BookOpen className="w-4 h-4" style={{ color: '#38662D' }} />
                    </div>

                    <div className="min-w-0">
                      <p
                        className="font-bold text-sm truncate m-0"
                        style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
                      >
                        {featuredBook.title}
                      </p>
                      <p className="text-xs m-0 mt-0.5" style={{ color: '#4E6275' }}>
                        {featuredBook.className} · {featuredBook.size}
                      </p>
                    </div>
                  </div>

                  <Link
                    href="/ebooks"
                    className="shrink-0 inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors hover:bg-[#E3F0DC] no-underline"
                    style={{
                      color: '#1B3E20',
                      backgroundColor: '#F2F8EF',
                      border: '1px solid #C9DFBC',
                    }}
                  >
                    <span>Open Library</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
