'use client';

import { Mic, MicOff, RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      0: { transcript: string };
    };
  };
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((ev: SpeechRecognitionEventLike) => void) | null;
  onerror: ((ev: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface SpeechRecorderProps {
  value: string;
  onChange: (nextTranscript: string) => void;
  placeholder?: string;
}

const noopSubscribe = () => () => {};

function getBrowserSpeechSupport(): boolean {
  if (typeof window === 'undefined') return true;
  const win = window as unknown as {
    SpeechRecognition?: unknown;
    webkitSpeechRecognition?: unknown;
  };
  return Boolean(win.SpeechRecognition || win.webkitSpeechRecognition);
}

export function SpeechRecorder({
  value,
  onChange,
  placeholder = 'Your spoken transcript will appear here. You can also type or edit it directly...',
}: SpeechRecorderProps) {
  const browserSupported = useSyncExternalStore(
    noopSubscribe,
    getBrowserSpeechSupport,
    () => true
  );
  const [forcedUnsupported, setForcedUnsupported] = useState(false);
  const supported = browserSupported && !forcedUnsupported;
  const [recording, setRecording] = useState(false);
  const [interimText, setInterimText] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [seconds, setSeconds] = useState(0);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const baseValueRef = useRef<string>(value);

  useEffect(() => {
    baseValueRef.current = value;
  }, [value]);

  useEffect(() => {
    if (!recording) return;
    const timer = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [recording]);

  function startRecording() {
    setErrorMsg(null);
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechRec) {
      setForcedUnsupported(true);
      return;
    }

    try {
      const rec = new SpeechRec();
      rec.lang = 'en-US';
      rec.continuous = true;
      rec.interimResults = true;

      const startingPrefix = baseValueRef.current.trim();
      let accumulatedFinal = '';

      rec.onresult = (event) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const piece = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            accumulatedFinal += ` ${piece}`;
          } else {
            interim += piece;
          }
        }
        setInterimText(interim);
        const combined = [startingPrefix, accumulatedFinal.trim()]
          .filter(Boolean)
          .join(' ')
          .trim();
        if (combined) {
          onChange(combined);
        }
      };

      rec.onerror = (ev) => {
        if (ev.error === 'not-allowed') {
          setErrorMsg(
            'Microphone permission is blocked in your browser. Enable it near the address bar or type below.'
          );
        } else {
          setErrorMsg(
            `Recording stopped (${ev.error}). You can tap to record again or type below.`
          );
        }
        setRecording(false);
      };

      rec.onend = () => {
        setInterimText('');
        setRecording(false);
      };

      recognitionRef.current = rec;
      rec.start();
      setRecording(true);
    } catch {
      setErrorMsg('Browser microphone is not ready. You can still type in the box below.');
      setRecording(false);
    }
  }

  function stopRecording() {
    recognitionRef.current?.stop();
    setRecording(false);
    setInterimText('');
  }

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
        <div className="flex flex-wrap items-center gap-2.5">
          {supported ? (
            <button
              type="button"
              onClick={recording ? stopRecording : startRecording}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all cursor-pointer ${
                recording
                  ? 'bg-rose-500 text-white hover:bg-rose-600'
                  : 'btn-fun-primary'
              }`}
            >
              {recording ? (
                <>
                  <MicOff className="h-4 w-4 animate-pulse" />
                  <span>Stop Speaking ({mm}:{ss})</span>
                </>
              ) : (
                <>
                  <Mic className="h-4 w-4" />
                  <span>Tap to Speak</span>
                </>
              )}
            </button>
          ) : (
            <span className="text-xs font-semibold text-amber-700">
              Speech recognition is not supported in this browser (use Chrome/Edge, or type below).
            </span>
          )}

          {value.length > 0 && !recording && (
            <button
              type="button"
              onClick={() => {
                onChange('');
                setSeconds(0);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Clear & Retry</span>
            </button>
          )}
        </div>

        <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-blue-700 border border-slate-200">
          {recording ? '🎙️ Listening...' : '🎙️ Speaking Practice'}
        </span>
      </div>

      {interimText && (
        <div className="rounded-xl border border-sky-200 bg-white px-4 py-2.5 text-xs font-medium italic text-blue-700">
          Hearing: &ldquo;{interimText}&rdquo;
        </div>
      )}

      {errorMsg && (
        <p className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2 text-xs font-semibold text-amber-800">
          {errorMsg}
        </p>
      )}

      <textarea
        rows={3}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-relaxed text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
      />
    </div>
  );
}
