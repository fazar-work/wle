export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !key) return false;
  if (url.includes('project-id-anda') || key.includes('isi-anon-key-anda')) {
    return false;
  }
  return url.startsWith('http://') || url.startsWith('https://');
}

export function isAnthropicConfigured(): boolean {
  const key = process.env.ANTHROPIC_API_KEY?.trim();
  if (!key) return false;
  if (key.includes('isi-api-key-anda')) return false;
  return key.length >= 20;
}
