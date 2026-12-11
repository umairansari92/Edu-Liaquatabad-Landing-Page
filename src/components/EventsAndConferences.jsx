'use client';

import React from 'react';
import { Calendar, Clock, MapPin, UserCheck } from 'lucide-react';
import { dynamicEventsData } from '../data/dynamicEvents.js';

export default function EventsAndConferences() {
  return (
    <section
      id="events"
      className="section-padding"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div className="section-container">
        {/* Header */}
        <div className="mb-10 sm:mb-12 max-w-2xl">
          <span className="section-label">
            <Calendar className="w-3.5 h-3.5 shrink-0" style={{ color: '#4B7F3A' }} />
            Academic Calendar & Official Assemblies
          </span>
          <h2 className="section-heading mt-1" style={{ fontFamily: 'var(--font-inter)' }}>
            Conferences, Summits & Faculty Workshops
          </h2>
          <p className="text-sm sm:text-base mt-2.5 leading-relaxed m-0" style={{ color: '#445668' }}>
            Official timeline of Head Masters leadership summits, continuous professional
            development (CPD) teacher workshops, and town examinations briefings.
          </p>
        </div>

        {/* Events List */}
        <div className="space-y-4">
          {dynamicEventsData.map((eventItem) => (
            <article
              key={eventItem.id}
              className="glass-card glass-card-interactive p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 lg:gap-8 group"
              style={{
                borderRadius: '20px',
                backgroundColor: '#F8FAF7',
              }}
            >
              {/* Date Box + Title */}
              <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-5 min-w-0 flex-1">
                {/* Calendar Date Block */}
                <div
                  className="w-16 h-16 rounded-2xl flex flex-col items-center justify-center text-center shrink-0 shadow-xs"
                  style={{
                    backgroundColor: '#F2F8EF',
                    border: '1px solid #C9DFBC',
                  }}
                >
                  <span
                    className="text-[11px] font-bold uppercase tracking-wider"
                    style={{ color: '#38662D' }}
                  >
                    {eventItem.date.month}
                  </span>
                  <span
                    className="text-2xl font-extrabold leading-none tabular-nums"
                    style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
                  >
                    {eventItem.date.day}
                  </span>
                  <span className="text-[11px] font-medium" style={{ color: '#4E6275' }}>
                    {eventItem.date.year}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span
                      className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wide"
                      style={{
                        backgroundColor: '#E3F0DC',
                        color: '#1B3E20',
                        border: '1px solid #C9DFBC',
                      }}
                    >
                      {eventItem.type}
                    </span>
                    <span
                      className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
                      style={{
                        backgroundColor: '#FFFFFF',
                        color: '#38662D',
                        border: '1px solid rgba(75,127,58,0.22)',
                      }}
                    >
                      {eventItem.status.replace(/_/g, ' ')}
                    </span>
                  </div>

                  <h3
                    className="text-base sm:text-lg font-bold transition-colors group-hover:text-[#38662D] leading-snug"
                    style={{ color: '#102033', fontFamily: 'var(--font-inter)' }}
                  >
                    {eventItem.title}
                  </h3>

                  <p className="text-xs sm:text-sm mt-1.5 max-w-2xl leading-relaxed m-0" style={{ color: '#445668' }}>
                    {eventItem.agenda}
                  </p>
                </div>
              </div>

              {/* Venue & Schedule Column */}
              <div className="flex flex-col gap-2 text-xs lg:w-72 shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-[#4B7F3A]/15 lg:pl-6">
                <div className="flex items-start gap-2 font-semibold" style={{ color: '#102033' }}>
                  <Clock className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#38662D' }} />
                  <span>{eventItem.time}</span>
                </div>
                <div className="flex items-start gap-2" style={{ color: '#445668' }}>
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#4B7F3A' }} />
                  <span>{eventItem.venue}</span>
                </div>
                <div className="flex items-start gap-2" style={{ color: '#4E6275' }}>
                  <UserCheck className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#4B7F3A' }} />
                  <span>Chair: {eventItem.chairperson}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
