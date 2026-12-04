'use client';

import React, { useState } from 'react';
import { ArrowRight, RefreshCw, Sparkles, Volume2 } from 'lucide-react';
import { VideoCharacterId, VideoExpression } from '@/types/domain';

export type MotionBoardMode = 'swap' | 'merge' | 'morph' | 'compare' | 'formula';

export interface MotionToken {
  text: string;
  role?: string;
  tone?: 'subject' | 'aux' | 'verb' | 'neg' | 'noun' | 'prep' | 'highlight' | 'wrong';
}

export interface GrammarMotionSpec {
  mode: MotionBoardMode;
  badge: string;
  captionId: string;
  beforeLabel?: string;
  afterLabel?: string;
  beforeTokens: MotionToken[];
  afterTokens: MotionToken[];
  audioSentence?: string;
}

const TONE_CLASSES: Record<NonNullable<MotionToken['tone']>, string> = {
  subject: 'bg-sky-50 border-sky-300 text-sky-900',
  aux: 'bg-blue-600 border-blue-800 text-white shadow-sm',
  verb: 'bg-indigo-50 border-indigo-300 text-indigo-900',
  neg: 'bg-rose-50 border-rose-300 text-rose-800',
  noun: 'bg-emerald-50 border-emerald-300 text-emerald-900',
  prep: 'bg-amber-50 border-amber-300 text-amber-900',
  highlight: 'bg-emerald-600 border-emerald-800 text-white shadow-sm',
  wrong: 'bg-rose-100 border-rose-300 text-rose-800 line-through',
};

const AVATAR_CONFIG: Record<
  VideoCharacterId,
  {
    name: string;
    role: string;
    ringCls: string;
    bgCls: string;
    hairFill: string;
    shirtFill: string;
    skinFill: string;
    glasses?: boolean;
  }
> = {
  milo: {
    name: 'Prof. Milo',
    role: 'Mentor Grammar',
    ringCls: 'ring-blue-500 border-blue-200',
    bgCls: 'from-blue-100 to-sky-50',
    hairFill: '#1e3a8a',
    shirtFill: '#2563eb',
    skinFill: '#fed7aa',
    glasses: true,
  },
  nadia: {
    name: 'Nadia',
    role: 'Teman Belajar',
    ringCls: 'ring-sky-500 border-sky-200',
    bgCls: 'from-sky-100 to-cyan-50',
    hairFill: '#0f172a',
    shirtFill: '#0284c7',
    skinFill: '#fde68a',
  },
  bagas: {
    name: 'Bagas',
    role: 'Partner Latihan',
    ringCls: 'ring-amber-500 border-amber-200',
    bgCls: 'from-amber-100 to-yellow-50',
    hairFill: '#292524',
    shirtFill: '#f59e0b',
    skinFill: '#fdba74',
  },
  claire: {
    name: 'Claire',
    role: 'Native Speaker',
    ringCls: 'ring-emerald-500 border-emerald-200',
    bgCls: 'from-emerald-100 to-teal-50',
    hairFill: '#92400e',
    shirtFill: '#059669',
    skinFill: '#ffedd5',
  },
  oliver: {
    name: 'Oliver',
    role: 'Native Speaker',
    ringCls: 'ring-indigo-500 border-indigo-200',
    bgCls: 'from-indigo-100 to-blue-50',
    hairFill: '#451a03',
    shirtFill: '#4f46e5',
    skinFill: '#fed7aa',
  },
};

export function CharacterAvatar2D({
  character,
  speaking = false,
  expression = 'warm',
  size = 'md',
}: {
  character: VideoCharacterId;
  speaking?: boolean;
  expression?: VideoExpression;
  size?: 'sm' | 'md' | 'lg';
}) {
  const cfg = AVATAR_CONFIG[character];
  const dim =
    size === 'sm' ? 'h-12 w-12' : size === 'lg' ? 'h-20 w-20 sm:h-24 sm:w-24' : 'h-16 w-16';

  const mouthPath = speaking
    ? 'M 26 42 Q 32 49 38 42 Q 32 45 26 42 Z'
    : expression === 'joyful' || expression === 'confident'
    ? 'M 25 41 Q 32 47 39 41'
    : expression === 'curious' || expression === 'oops'
    ? 'M 29 43 Q 32 40 35 43'
    : 'M 26 41 Q 32 45 38 41';

  return (
    <div className="relative inline-flex flex-col items-center">
      <div
        className={`relative ${dim} overflow-hidden rounded-3xl border-2 bg-gradient-to-b ${cfg.bgCls} shadow-sm transition-transform duration-200 ${
          speaking ? `ring-4 ${cfg.ringCls} scale-105` : 'border-sky-200'
        }`}
      >
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          {/* Bahu / Baju */}
          <path d="M 10 64 C 12 49, 52 49, 54 64 Z" fill={cfg.shirtFill} />
          <path d="M 26 50 L 32 56 L 38 50 Z" fill="#ffffff" opacity="0.85" />
          {/* Kepala */}
          <circle cx="32" cy="33" r="15" fill={cfg.skinFill} />
          {/* Rambut */}
          <path
            d={
              character === 'nadia' || character === 'claire'
                ? 'M 16 34 C 15 17, 49 17, 48 34 C 48 26, 42 22, 32 22 C 22 22, 16 26, 16 34 Z'
                : 'M 17 29 C 18 16, 46 16, 47 29 C 42 22, 22 22, 17 29 Z'
            }
            fill={cfg.hairFill}
          />
          {/* Mata */}
          <circle cx="26.5" cy="33" r="2" fill="#0f172a" />
          <circle cx="37.5" cy="33" r="2" fill="#0f172a" />
          <circle cx="27.2" cy="32.3" r="0.7" fill="#ffffff" />
          <circle cx="38.2" cy="32.3" r="0.7" fill="#ffffff" />
          {/* Kacamata Prof Milo */}
          {cfg.glasses && (
            <g stroke="#1e40af" strokeWidth="1.5" fill="none">
              <rect x="22" y="29.5" width="9" height="6.5" rx="2" />
              <rect x="33" y="29.5" width="9" height="6.5" rx="2" />
              <line x1="31" y1="32.5" x2="33" y2="32.5" />
            </g>
          )}
          {/* Pipi ceria */}
          <circle cx="22.5" cy="37" r="2.2" fill="#fb7185" opacity="0.28" />
          <circle cx="41.5" cy="37" r="2.2" fill="#fb7185" opacity="0.28" />
          {/* Mulut responsif */}
          {speaking ? (
            <ellipse cx="32" cy="42.5" rx="4.5" ry="3.2" fill="#be123c" />
          ) : (
            <path
              d={mouthPath}
              stroke="#0f172a"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
          )}
        </svg>
      </div>

      {/* Indikator gelombang suara 2D saat sedang bicara */}
      {speaking && (
        <span className=" -bottom-2 absolute inline-flex items-end gap-0.5 rounded-full border border-blue-200 bg-white px-2 py-0.5 shadow-xs">
          <span className="h-2 w-1 animate-bounce rounded-full bg-blue-600 [animation-delay:0ms]" />
          <span className="h-3 w-1 animate-bounce rounded-full bg-sky-500 [animation-delay:120ms]" />
          <span className="h-2 w-1 animate-bounce rounded-full bg-blue-600 [animation-delay:240ms]" />
        </span>
      )}
    </div>
  );
}

export function WordBlockAnimator2D({
  spec,
  onPlayAudio,
  loadingAudio = false,
}: {
  spec: GrammarMotionSpec;
  onPlayAudio?: (sentence: string) => void;
  loadingAudio?: boolean;
}) {
  const [transformed, setTransformed] = useState(false);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);

  const activeTokens = transformed ? spec.afterTokens : spec.beforeTokens;
  const actionLabel =
    spec.mode === 'swap'
      ? transformed
        ? 'Back to Statement'
        : 'Flip to Question ⇄'
      : spec.mode === 'merge'
      ? transformed
        ? 'Expand Full Form'
        : 'Merge Contraction ⚡'
      : spec.mode === 'compare'
      ? transformed
        ? 'Show Original'
        : 'Show Correction ✅'
      : transformed
      ? 'Show Pattern 1'
      : 'Compare Pattern 2 ✨';

  return (
    <div className="rounded-2xl border border-slate-200 bg-gradient-to-b from-white to-slate-50/80 p-4 sm:p-6 shadow-xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 border border-sky-200 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-blue-700">
          <Sparkles className="h-3.5 w-3.5 text-blue-600" />
          {spec.badge}
        </span>

        {spec.audioSentence && onPlayAudio && (
          <button
            type="button"
            disabled={loadingAudio}
            onClick={() => onPlayAudio(spec.audioSentence!)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-extrabold text-blue-700 hover:bg-sky-50 cursor-pointer"
          >
            <Volume2 className="h-3.5 w-3.5" />
            <span>{loadingAudio ? 'Loading...' : 'Listen'}</span>
          </button>
        )}
      </div>

      {/* Interactive 2D Word Blocks */}
      <div className="rounded-xl border border-slate-200/80 bg-white p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
          <span>
            {transformed
              ? spec.afterLabel ?? 'Pattern 2'
              : spec.beforeLabel ?? 'Pattern 1'}
          </span>
          <span className="text-blue-600">Tap any block to inspect its role</span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 min-h-[54px]">
          {activeTokens.map((tok, idx) => {
            const cls = TONE_CLASSES[tok.tone ?? 'subject'];
            return (
              <button
                key={`${transformed ? 'after' : 'before'}-${idx}-${tok.text}`}
                type="button"
                onClick={() =>
                  setSelectedRole(
                    tok.role ? `${tok.text} = ${tok.role}` : `${tok.text}`
                  )
                }
                className={`animate-pop-in inline-flex flex-col items-center rounded-xl border px-3.5 py-2 text-sm sm:text-base font-extrabold transition-transform hover:-translate-y-0.5 cursor-pointer ${cls}`}
              >
                <span>{tok.text}</span>
                {tok.role && (
                  <span className="mt-0.5 text-[10px] font-bold opacity-80">
                    {tok.role}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {selectedRole && (
          <p className="rounded-xl bg-sky-50 border border-sky-200 px-3 py-1.5 text-xs font-bold text-blue-800">
            💡 Word Role: {selectedRole}
          </p>
        )}
      </div>

      {/* Perbandingan Cepat Before -> After + Tombol Animasi */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs sm:text-sm font-medium leading-relaxed text-slate-600">
          {spec.captionId}
        </p>

        <button
          type="button"
          onClick={() => {
            setTransformed((t) => !t);
            setSelectedRole(null);
          }}
          className="btn-fun-primary shrink-0 inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white cursor-pointer"
        >
          {transformed ? (
            <RefreshCw className="h-4 w-4" />
          ) : (
            <ArrowRight className="h-4 w-4" />
          )}
          <span>{actionLabel}</span>
        </button>
      </div>
    </div>
  );
}
