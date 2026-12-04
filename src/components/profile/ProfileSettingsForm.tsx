'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Loader2, Save } from 'lucide-react';
import { StudentProfile } from '@/types/domain';

interface ProfileSettingsFormProps {
  profile: StudentProfile;
}

export function ProfileSettingsForm({ profile }: ProfileSettingsFormProps) {
  const router = useRouter();
  const [fullName, setFullName] = useState(profile.full_name);
  const [dailyMinutes, setDailyMinutes] = useState(profile.daily_study_minutes);

  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSavedToast(false);
    setError(null);

    try {
      const res = await fetch('/api/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: fullName,
          daily_study_minutes: Number(dailyMinutes),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not save profile.');

      setSavedToast(true);
      router.refresh();
      setTimeout(() => setSavedToast(false), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSave} className="card-elevated p-6 sm:p-8 space-y-5">
      <div>
        <h2 className="text-lg font-extrabold text-slate-900">
          Profile & Daily Pace
        </h2>
        <p className="text-xs text-slate-500">
          Update your display name and daily practice goal anytime.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-extrabold text-slate-700">
            Display Name
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-extrabold text-slate-700">
            Daily Study Goal
          </label>
          <select
            value={dailyMinutes}
            onChange={(e) => setDailyMinutes(Number(e.target.value))}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-bold text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
          >
            {[15, 30, 45, 60, 90, 120].map((m) => (
              <option key={m} value={m}>
                {m} minutes / day
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && <p className="text-xs font-bold text-rose-600">{error}</p>}

      <div className="flex items-center justify-end gap-3">
        {savedToast && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-extrabold text-emerald-700">
            <Check className="h-3.5 w-3.5" />
            Saved!
          </span>
        )}

        <button
          type="submit"
          disabled={saving}
          className="btn-fun-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-extrabold disabled:opacity-60 cursor-pointer"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          <span>Save Profile</span>
        </button>
      </div>
    </form>
  );
}
