import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  objectPosition = '50% 50%',
  fallbackTitle,
  loading = 'lazy',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[#161412] text-center p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background:
              'radial-gradient(circle at 50% 35%, rgba(201,164,92,0.18), transparent 65%)',
          }}
        />
        <svg
          className="relative w-10 h-10 text-[#C9A45C]/70 mb-3"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
        >
          <rect x="15" y="6" width="10" height="6" rx="1" stroke="currentColor" strokeWidth="1.2" />
          <path
            d="M12 15.5C12 14.12 13.12 13 14.5 13H25.5C26.88 13 28 14.12 28 15.5V31C28 32.66 26.66 34 25 34H15C13.34 34 12 32.66 12 31V15.5Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <rect x="15.5" y="19" width="9" height="9" stroke="currentColor" strokeWidth="0.9" opacity="0.65" />
        </svg>
        <span className="relative font-display text-lg tracking-wide text-[#F4F0E8]">
          {fallbackTitle ?? 'Maison Solène'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      style={{ objectPosition }}
    />
  );
}
