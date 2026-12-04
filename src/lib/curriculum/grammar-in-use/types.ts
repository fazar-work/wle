/**
 * Struktur data English Grammar in Use (mengikuti 145 Unit & 16 Bagian edisi ke-5).
 * Seluruh kalimat contoh & soal ditulis ORISINAL (bukan salinan buku).
 */

export interface GiuPoint {
  /** Label bagian, mis. "A", "B", "C" */
  label: string;
  /** Judul singkat poin (Bahasa Indonesia), mis. "Sedang berlangsung sekarang" */
  headingId: string;
  /** Penjelasan aturan dalam Bahasa Indonesia (1–3 kalimat, boleh pakai **tebal**) */
  ruleId: string;
  /** 2–3 contoh kalimat Bahasa Inggris orisinal */
  examples: string[];
}

export interface GiuContrast {
  /** Label sisi kiri, mis. "I am doing" */
  leftLabel: string;
  /** Contoh kalimat sisi kiri */
  leftExample: string;
  /** Label sisi kanan, mis. "I do" */
  rightLabel: string;
  /** Contoh kalimat sisi kanan */
  rightExample: string;
  /** Inti perbedaan dalam Bahasa Indonesia */
  noteId: string;
}

/** Soal pilih bentuk yang tepat (isian rumpang) */
export interface GiuGapItem {
  /** Kalimat dengan tepat satu "___" */
  s: string;
  /** Jawaban yang benar (teks yang mengisi ___) */
  a: string;
  /** 1–3 pengecoh yang salah untuk konteks ini */
  o: string[];
  /** Pembahasan singkat Bahasa Indonesia */
  e: string;
  /** Konteks/situasi opsional (Bahasa Inggris singkat) */
  c?: string;
}

/** Soal "Benar atau Perbaiki?" */
export interface GiuFixItem {
  /** Kalimat yang ditampilkan ke murid */
  w: string;
  /** Kalimat yang benar. Jika sama persis dengan w → kalimat sudah tepat (OK) */
  r: string;
  /** Pembahasan singkat Bahasa Indonesia */
  e: string;
}

/** Soal "Susun dari Situasi" */
export interface GiuBuildItem {
  /** Situasi singkat (Bahasa Inggris atau Indonesia) yang memancing kalimat target */
  sit: string;
  /** Kalimat target lengkap (tanda baca di akhir) */
  t: string;
  /** Varian lain yang juga diterima (opsional, mis. bentuk singkatan) */
  v?: string[];
}

export interface GiuUnitContent {
  unit: number;
  /** Ringkasan konsep 2–3 kalimat Bahasa Indonesia */
  summaryId: string;
  /** 3–4 poin (A, B, C, D) */
  points: GiuPoint[];
  contrast: GiuContrast;
  pitfall: { wrong: string; right: string; whyId: string };
  /** Minimal 14 soal */
  gaps: GiuGapItem[];
  /** Minimal 8 soal (campuran benar & salah) */
  fixes: GiuFixItem[];
  /** Minimal 8 soal */
  builds: GiuBuildItem[];
}

export interface GiuSectionMeta {
  section: number;
  titleEn: string;
  titleId: string;
  unitRange: [number, number];
}

export interface GiuUnitMeta {
  unit: number;
  section: number;
  titleEn: string;
  titleId: string;
}
