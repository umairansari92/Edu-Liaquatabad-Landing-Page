'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import OfficialLogo from './OfficialLogo.jsx';

/**
 * Responsive Optimized Image with Automatic Institutional Fallback
 * Uses Next.js <Image> with explicit aspect containers and graceful onError recovery
 * so missing or unavailable external assets never display broken browser icons.
 */
export default function SafeImage({
  src,
  alt,
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
  className = 'object-cover',
  fallbackTitle = 'Edu Liaquatabad',
  fallbackVariant = 'banner', // 'banner' | 'avatar' | 'cover'
  priority = false,
  quality = 80,
}) {
  const [imageFailed, setImageFailed] = useState(!src);

  useEffect(() => {
    setImageFailed(!src);
  }, [src]);

  if (imageFailed || !src) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center p-4 text-center select-none"
        style={{
          background:
            'linear-gradient(135deg, #F2F8EF 0%, #E3F0DC 55%, #C9DFBC 100%)',
        }}
        role="img"
        aria-label={alt}
      >
        <OfficialLogo
          variant={fallbackVariant === 'avatar' ? 'compact' : 'footer'}
          useTransparent={true}
          className={fallbackVariant === 'avatar' ? 'w-9 h-9' : 'w-11 h-11 mb-1.5'}
        />
        {fallbackVariant !== 'avatar' && (
          <span
            className="text-[11px] font-semibold leading-tight max-w-[16rem] line-clamp-2"
            style={{ color: '#1B3E20' }}
          >
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      quality={quality}
      priority={priority}
      className={className}
      onError={() => setImageFailed(true)}
    />
  );
}
