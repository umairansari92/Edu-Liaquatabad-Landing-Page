'use client';

import React from 'react';
import { Camera } from 'lucide-react';
import SafeImage from './SafeImage.jsx';

export default function CampusLifeGallery() {
  const galleryItems = [
    {
      title: 'Modern Science & Chemistry Labs',
      category: 'Science & Discovery',
      school: 'Molana Muhammad Hussain Azad School',
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&auto=format&fit=crop&q=80',
    },
    {
      title: 'Digital Computer & IT Workshops',
      category: 'IT Education',
      school: 'Govt. Comprehensive Higher Secondary School',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=80',
    },
    {
      title: 'Interactive Classroom Learning',
      category: 'Primary Pedagogy',
      school: 'Baba-e-Urdu Primary School',
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&auto=format&fit=crop&q=80',
    },
    {
      title: 'Town Sports Gala & Cricket Matches',
      category: 'Athletics',
      school: 'Liaquatabad Sports Complex',
      image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&auto=format&fit=crop&q=80',
    },
    {
      title: 'Urdu & English Reading Corners',
      category: 'Literacy Drive',
      school: 'Govt. Girls Secondary School Sharifabad',
      image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600&auto=format&fit=crop&q=80',
    },
    {
      title: 'Art, Drawing & Culture Exhibitions',
      category: 'Arts & Creativity',
      school: 'Bandhani Colony Primary Wing',
      image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&auto=format&fit=crop&q=80',
    },
  ];

  return (
    <section
      id="gallery"
      className="section-padding"
      style={{ backgroundColor: '#F8FAF7' }}
    >
      <div className="section-container">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className="section-label justify-center">
            <Camera className="w-3.5 h-3.5 shrink-0" style={{ color: '#4B7F3A' }} />
            Campus Life & Learning Across Liaquatabad
          </span>
          <h2 className="section-heading mt-1" style={{ fontFamily: 'var(--font-inter)' }}>
            Inside Our Public Schools &amp; Laboratories
          </h2>
          <p className="text-sm sm:text-base mt-2.5 leading-relaxed m-0" style={{ color: '#445668' }}>
            A glimpse into classroom activities, STEM experiments, sports tournaments, and
            co-curricular creativity across our government schools.
          </p>
        </div>

        {/* Gallery Grid with Uniform Aspect Ratio */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {galleryItems.map((galleryItem) => (
            <figure
              key={galleryItem.title}
              className="glass-card glass-card-interactive group relative aspect-[4/3] overflow-hidden m-0 bg-[#F2F8EF]"
              style={{ borderRadius: '20px' }}
            >
              <SafeImage
                src={galleryItem.image}
                alt={galleryItem.title}
                fallbackTitle={galleryItem.title}
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/30 to-transparent pointer-events-none"
              />

              <figcaption className="absolute bottom-4 left-4 right-4 text-white">
                <span
                  className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold text-white shadow-xs"
                  style={{ backgroundColor: '#38662D' }}
                >
                  {galleryItem.category}
                </span>
                <h3
                  className="text-sm sm:text-base font-bold text-white mt-1.5 leading-snug m-0"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  {galleryItem.title}
                </h3>
                <p className="text-xs text-slate-200 mt-0.5 font-medium m-0">
                  {galleryItem.school}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
