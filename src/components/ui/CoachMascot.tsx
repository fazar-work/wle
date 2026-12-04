'use client';

import { ReactNode, useId } from 'react';

export type MascotMood = 'happy' | 'thinking' | 'celebrating' | 'encouraging';

interface WleLogoMarkProps {
  size?: 'xs' | 'sm' | 'md';
  className?: string;
}

/**
 * Logo resmi WLE (We Learn English) — Opsi 1:
 * Monogram pita geometris "W" berlapis (Cobalt -> Royal Blue -> Cyan) + kilau emas.
 */
export function WleLogoMark({ size = 'sm', className = '' }: WleLogoMarkProps) {
  const gradId = useId();
  const dim =
    size === 'xs' ? 'h-9 w-9' : size === 'md' ? 'h-12 w-12' : 'h-10 w-10';

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center rounded-[14px] shadow-md shadow-blue-600/20 ${dim} ${className}`}
    >
      <svg viewBox="0 0 80 80" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1E40AF" />
            <stop offset="50%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
        <rect width="80" height="80" rx="22" fill={`url(#${gradId})`} />
        <path
          d="M22 3 H58 A19 19 0 0 1 77 22 V27 C56 17 24 17 3 27 V22 A19 19 0 0 1 22 3 Z"
          fill="#FFFFFF"
          fillOpacity="0.12"
        />
        <path
          d="M17 27 L29 56 L40 35"
          fill="none"
          stroke="#BAE6FD"
          strokeWidth="9.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M40 35 L51 56 L63 27"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="9.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17 27 L29 56"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="9.5"
          strokeLinecap="round"
        />
        <path
          d="M40 12 Q41 18 47 19 Q41 20 40 26 Q39 20 33 19 Q39 18 40 12 Z"
          fill="#FCD34D"
        />
      </svg>
    </div>
  );
}

interface CoachMascotProps {
  mood?: MascotMood;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Emblem geometris WLE (senada Logo Opsi 1) untuk layar tuntas & sapaan.
 */
export function CoachMascot({
  mood = 'happy',
  size = 'md',
  className = '',
}: CoachMascotProps) {
  const gradId = useId();
  const dim =
    size === 'xs'
      ? 'h-9 w-9'
      : size === 'sm'
      ? 'h-10 w-10'
      : size === 'lg'
      ? 'h-20 w-20'
      : 'h-14 w-14';

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center rounded-2xl shadow-lg shadow-blue-600/20 ${dim} ${className}`}
    >
      <svg viewBox="0 0 80 80" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1E40AF" />
            <stop offset="50%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
        <rect width="80" height="80" rx="22" fill={`url(#${gradId})`} />
        <path
          d="M22 3 H58 A19 19 0 0 1 77 22 V27 C56 17 24 17 3 27 V22 A19 19 0 0 1 22 3 Z"
          fill="#FFFFFF"
          fillOpacity="0.14"
        />
        {mood === 'celebrating' ? (
          <>
            <circle cx="40" cy="42" r="21" fill="#FFFFFF" fillOpacity="0.14" />
            <path
              d="M28 43 L37 52 L54 33"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="7.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M58 14 Q59 19 64 20 Q59 21 58 26 Q57 21 52 20 Q57 19 58 14 Z"
              fill="#FCD34D"
            />
          </>
        ) : (
          <>
            <path
              d="M17 27 L29 56 L40 35"
              fill="none"
              stroke="#BAE6FD"
              strokeWidth="9.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M40 35 L51 56 L63 27"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="9.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M17 27 L29 56"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="9.5"
              strokeLinecap="round"
            />
            <path
              d="M40 12 Q41 18 47 19 Q41 20 40 26 Q39 20 33 19 Q39 18 40 12 Z"
              fill="#FCD34D"
            />
          </>
        )}
      </svg>

      {mood === 'celebrating' && (
        <span className="absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-xs font-black text-amber-950 shadow-sm ring-2 ring-white">
          ★
        </span>
      )}
    </div>
  );
}

interface CoachBubbleProps {
  mood?: MascotMood;
  title?: string;
  children: ReactNode;
  variant?: 'blue' | 'white';
}

export function CoachBubble({
  mood = 'happy',
  title = 'WLE • We Learn English',
  children,
  variant = 'white',
}: CoachBubbleProps) {
  return (
    <div
      className={`flex items-start gap-3.5 rounded-2xl p-4 sm:p-5 ${
        variant === 'blue'
          ? 'bg-gradient-to-r from-blue-800 via-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-600/20'
          : 'border border-slate-200 bg-white text-slate-800 shadow-xs'
      }`}
    >
      <CoachMascot mood={mood} size="sm" className="mt-0.5" />
      <div className="min-w-0 flex-1">
        <p
          className={`text-xs font-extrabold uppercase tracking-wider ${
            variant === 'blue' ? 'text-sky-100' : 'text-blue-700'
          }`}
        >
          {title}
        </p>
        <div
          className={`mt-1 text-xs sm:text-sm leading-relaxed ${
            variant === 'blue' ? 'text-white/95 font-medium' : 'text-slate-600'
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
