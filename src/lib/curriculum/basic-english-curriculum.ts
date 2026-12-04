import type { GrammarMotionSpec } from '@/components/video/MotionBoard2D';
import {
  ADJECTIVE_NOUN_PAIRS,
  ARTICLE_A_AN_ITEMS,
  BasicVocabItem,
  CONFUSING_WORDS_BANK,
  EXCEPTIONAL_TO_BE,
  FROM_OF_ITEMS,
  HAVE_OBJECTS,
  IN_ON_ITEMS,
  IRREGULAR_VERBS,
  PRONUNCIATION_CLUSTERS,
  REGULAR_VERBS,
  SUBJECT_POOL,
  THEMATIC_VOCAB_DRILLS,
  THERE_IS_ARE_NOUNS,
  TO_AT_ITEMS,
  TO_BE_STATES,
  VerbEntry,
} from './basic-english-banks';

export interface BasicFormulaRow {
  subject: string;
  verbForm: string;
  contraction?: string;
  example: string;
  meaningId: string;
}

export interface BasicSentenceBuilderItem {
  id: string;
  instructionId: string;
  sourcePrompt: string;
  targetSentence: string;
  acceptedVariants: string[];
  wordChips: string[];
  explanationId: string;
}

export interface BasicSpeedDrillItem {
  id: string;
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanationId: string;
}

export interface BasicPronunciationDrill {
  code: string;
  focusTitle: string;
  ruleNoteId: string;
  items: Array<{
    sentence: string;
    focusWords: string[];
    meaningId: string;
  }>;
}

export interface BasicModuleInfo {
  moduleNumber: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
  title: string;
  subtitle: string;
  chapterRange: [number, number];
  themeColor: 'sky' | 'emerald' | 'indigo' | 'amber';
}

export interface BasicChapterMeta {
  chapterNumber: number;
  moduleNumber: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
  titleEn: string;
  titleId: string;
  subtitleId: string;
  pronunciationTag: string;
  isReviewChapter?: boolean;
}

export interface BasicEnglishChapterBundle extends BasicChapterMeta {
  summaryId: string;
  coreRulesId: string[];
  indonesianPitfall: {
    wrong: string;
    right: string;
    why: string;
  };
  formulaRows: BasicFormulaRow[];
  motionSpec: GrammarMotionSpec;
  warmupCheck: {
    question: string;
    options: string[];
    correctAnswer: string;
    whyId: string;
  };
  vocab: BasicVocabItem[];
  sentenceBuilders: BasicSentenceBuilderItem[];
  speedDrills: BasicSpeedDrillItem[];
  pronunciationLab: BasicPronunciationDrill;
}

export const BASIC_ENGLISH_MODULES: BasicModuleInfo[] = [
  {
    moduleNumber: 1,
    title: 'Modul 1: Fondasi To Be & Kata Sifat',
    subtitle: 'Present & Past To Be (Positif, Negatif, Tanya), Ungkapan Khusus, dan Kata Sifat.',
    chapterRange: [1, 8],
    themeColor: 'sky',
  },
  {
    moduleNumber: 2,
    title: 'Modul 2: Kepemilikan & Simple Present',
    subtitle: 'Have/Has, Do/Does, Kata Kerja Rutinitas (-s/-es/-ies), & Possessive Adjectives.',
    chapterRange: [9, 15],
    themeColor: 'emerald',
  },
  {
    moduleNumber: 3,
    title: 'Modul 3: Masa Lalu (Simple Past)',
    subtitle: 'Kata Kerja Beraturan (-ed), 3 Kelompok Irregular Verbs, serta Negatif & Tanya Did.',
    chapterRange: [16, 21],
    themeColor: 'indigo',
  },
  {
    moduleNumber: 4,
    title: 'Modul 4: Keberadaan & Preposisi Tempat/Waktu',
    subtitle: 'In vs On, To vs At, serta There Is/Are & There Was/Were lengkap.',
    chapterRange: [22, 29],
    themeColor: 'amber',
  },
  {
    moduleNumber: 5,
    title: 'Modul 5: Sedang Berlangsung (Progressive) & From/Of',
    subtitle: 'Present & Past Continuous (V-ing) untuk aksi yang sedang berjalan, plus From vs Of.',
    chapterRange: [30, 36],
    themeColor: 'sky',
  },
  {
    moduleNumber: 6,
    title: 'Modul 6: Masa Depan (Will vs Going To) & Artikel A/An',
    subtitle: 'Rencana dan prediksi masa depan (will/won’t & be going to) serta bunyi A vs An.',
    chapterRange: [37, 43],
    themeColor: 'emerald',
  },
  {
    moduleNumber: 7,
    title: 'Modul 7: Tabel V3 & Present Perfect Tense',
    subtitle: 'Kuasai Past Participle (V3) dan hubungkan pengalaman masa lalu ke masa kini (have/has + V3).',
    chapterRange: [44, 47],
    themeColor: 'indigo',
  },
  {
    moduleNumber: 8,
    title: 'Modul 8: Past Perfect & Future Perfect',
    subtitle: 'Urutan dua kejadian lampau (had + V3) dan target masa depan (will have + V3).',
    chapterRange: [48, 53],
    themeColor: 'amber',
  },
  {
    moduleNumber: 9,
    title: 'Modul 9: Master Review & Ujian Tuntas 64 Bab',
    subtitle: 'Latihan silang semua tenses, matriks 27 kalimat, deteksi error, homofon, & susun kalimat.',
    chapterRange: [54, 64],
    themeColor: 'sky',
  },
];

export const BASIC_ENGLISH_CHAPTER_LIST: BasicChapterMeta[] = [
  // Modul 1 (1-8)
  { chapterNumber: 1, moduleNumber: 1, titleEn: 'To Be: Present Tense', titleId: 'To Be Masa Kini (am, is, are)', subtitleId: 'Menyatakan identitas, kondisi, dan posisi saat ini beserta singkatannya.', pronunciationTag: 'P.1 Singkatan I’m / He’s' },
  { chapterNumber: 2, moduleNumber: 1, titleEn: 'To Be: Present Tense: Negative Form', titleId: 'To Be Masa Kini: Kalimat Negatif', subtitleId: 'Menambahkan not serta singkatan isn’t & aren’t (tanpa singkatan untuk am not).', pronunciationTag: 'P.2 Singkatan isn’t / aren’t' },
  { chapterNumber: 3, moduleNumber: 1, titleEn: 'To Be: Present Tense: Question Form', titleId: 'To Be Masa Kini: Kalimat Tanya', subtitleId: 'Memindahkan Am, Is, Are ke depan subjek untuk bertanya.', pronunciationTag: 'P.1–P.2 Intonasi Tanya' },
  { chapterNumber: 4, moduleNumber: 1, titleEn: 'To Be: Past Tense', titleId: 'To Be Masa Lalu (was, were)', subtitleId: 'Menceritakan kondisi dan keberadaan di waktu lampau.', pronunciationTag: 'P.3 Bunyi was & were' },
  { chapterNumber: 5, moduleNumber: 1, titleEn: 'To Be: Past Tense: Negative Form', titleId: 'To Be Masa Lalu: Kalimat Negatif', subtitleId: 'Menggunakan was not (wasn’t) dan were not (weren’t).', pronunciationTag: 'P.3 Singkatan wasn’t / weren’t' },
  { chapterNumber: 6, moduleNumber: 1, titleEn: 'To Be: Past Tense: Question Form', titleId: 'To Be Masa Lalu: Kalimat Tanya', subtitleId: 'Membalik Was dan Were ke depan subjek untuk bertanya soal masa lalu.', pronunciationTag: 'P.3 Intonasi Was / Were' },
  { chapterNumber: 7, moduleNumber: 1, titleEn: 'Exceptional Uses with the Verb To Be', titleId: 'Ungkapan Khusus Wajib Pakai To Be', subtitleId: 'Umur, lapar, haus, dingin, panas, takut, & benar/salah memakai To Be (bukan Have).', pronunciationTag: 'P.1–P.3 Ungkapan Harian' },
  { chapterNumber: 8, moduleNumber: 1, titleEn: 'Adjectives', titleId: 'Kata Sifat Sebelum Kata Benda', subtitleId: 'Urutan Adjective + Noun & pantangan menambah huruf -s pada kata sifat.', pronunciationTag: 'P.4–P.5 Akhiran Jamak -s/-es' },

  // Modul 2 (9-15)
  { chapterNumber: 9, moduleNumber: 2, titleEn: 'To Have: Present Tense', titleId: 'Kepemilikan: Have & Has', subtitleId: 'Membedakan I/you/we/they have dan he/she/it has.', pronunciationTag: 'P.6 Akhiran Kata Kerja' },
  { chapterNumber: 10, moduleNumber: 2, titleEn: 'To Have: Present Tense: Negative Form', titleId: 'Kepemilikan Negatif: Don’t / Doesn’t Have', subtitleId: 'Wajib kembali ke have murni setelah doesn’t (bukan doesn’t has).', pronunciationTag: 'P.6–P.7 Don’t & Doesn’t' },
  { chapterNumber: 11, moduleNumber: 2, titleEn: 'To Have: Present Tense: Question Form', titleId: 'Kepemilikan Tanya: Do / Does ... Have?', subtitleId: 'Bertanya kepemilikan dengan Do dan Does diikuti have dasar.', pronunciationTag: 'P.7 Pertanyaan Do / Does' },
  { chapterNumber: 12, moduleNumber: 2, titleEn: 'The Simple Present Tense', titleId: 'Simple Present: Kebiasaan & Fakta', subtitleId: 'Aturan akhiran -s, -es (sh/ch/x/s/o), dan konsonan + y menjadi -ies.', pronunciationTag: 'P.6–P.8 Bunyi -s / -es Verb' },
  { chapterNumber: 13, moduleNumber: 2, titleEn: 'The Simple Present Tense: Negative Form', titleId: 'Simple Present: Kalimat Negatif', subtitleId: 'Memakai don’t dan doesn’t + kata kerja dasar tanpa akhiran -s.', pronunciationTag: 'P.8 Ritme Negatif Present' },
  { chapterNumber: 14, moduleNumber: 2, titleEn: 'The Simple Present Tense: Question Form', titleId: 'Simple Present: Kalimat Tanya', subtitleId: 'Menyusun pertanyaan rutinitas memakai Do / Does + Subjek + V1.', pronunciationTag: 'P.8 Intonasi Do / Does' },
  { chapterNumber: 15, moduleNumber: 2, titleEn: 'Possessive Adjectives', titleId: 'Kata Sifat Kepemilikan (my, your, his, her...)', subtitleId: 'Menyesuaikan kata milik dengan pemiliknya sebelum kata benda.', pronunciationTag: 'P.8 Pelafalan Possessives' },

  // Modul 3 (16-21)
  { chapterNumber: 16, moduleNumber: 3, titleEn: 'The Simple Past Tense (Regular Verbs)', titleId: 'Simple Past: Kata Kerja Beraturan (-ed)', subtitleId: 'Mengubah kata kerja masa lalu dengan -ed, -d, dan -ied.', pronunciationTag: 'P.9–P.11 Tiga Bunyi -ed' },
  { chapterNumber: 17, moduleNumber: 3, titleEn: 'Simple Past with Irregular Verbs: 1', titleId: 'Simple Past: Irregular Verbs Bagian 1', subtitleId: 'Menguasai kelompok pertama V2 tak beraturan (went, bought, spoke, took, saw...).', pronunciationTag: 'P.9–P.11 Vokal Irregular 1' },
  { chapterNumber: 18, moduleNumber: 3, titleEn: 'Simple Past with Irregular Verbs: 2', titleId: 'Simple Past: Irregular Verbs Bagian 2', subtitleId: 'Menguasai kelompok kedua V2 tak beraturan (drove, came, caught, slept, brought...).', pronunciationTag: 'P.9–P.11 Vokal Irregular 2' },
  { chapterNumber: 19, moduleNumber: 3, titleEn: 'Simple Past with Irregular Verbs: 3', titleId: 'Simple Past: Irregular Verbs Bagian 3', subtitleId: 'Menguasai kelompok ketiga V2 tak beraturan (met, sang, knew, ate, wrote, flew...).', pronunciationTag: 'P.9–P.11 Vokal Irregular 3' },
  { chapterNumber: 20, moduleNumber: 3, titleEn: 'The Simple Past Tense: Negative Form', titleId: 'Simple Past: Kalimat Negatif (Didn’t + V1)', subtitleId: 'Baik regular maupun irregular wajib kembali ke V1 setelah didn’t.', pronunciationTag: 'P.11 Singkatan didn’t' },
  { chapterNumber: 21, moduleNumber: 3, titleEn: 'The Simple Past Tense: Question Form', titleId: 'Simple Past: Kalimat Tanya (Did + S + V1?)', subtitleId: 'Bertanya kejadian lampau dengan Did di awal dan kata kerja kembali ke V1.', pronunciationTag: 'P.11 Intonasi Did you...?' },

  // Modul 4 (22-29)
  { chapterNumber: 22, moduleNumber: 4, titleEn: 'Prepositions: In and On', titleId: 'Preposisi Ruang & Waktu: In vs On', subtitleId: 'Membedakan bulan/tahun/ruangan (in) dengan hari/tanggal/permukaan (on).', pronunciationTag: 'P.12–P.15 Bunyi S=/z/ & TH' },
  { chapterNumber: 23, moduleNumber: 4, titleEn: 'There Is and There Are: Present Tense', titleId: 'Menyatakan "Ada": There Is & There Are', subtitleId: 'Memilih There is untuk benda tunggal dan There are untuk benda jamak.', pronunciationTag: 'P.13–P.14 Bunyi TH Halus' },
  { chapterNumber: 24, moduleNumber: 4, titleEn: 'There Is and There Are: Present Negative', titleId: 'Menyatakan "Tidak Ada": There Isn’t / Aren’t', subtitleId: 'Kalimat negatif keberadaan masa kini dengan a/an dan any.', pronunciationTag: 'P.14 Singkatan There isn’t' },
  { chapterNumber: 25, moduleNumber: 4, titleEn: 'There Is and There Are: Present Question', titleId: 'Bertanya "Apakah Ada?": Is There / Are There', subtitleId: 'Membalik Is there dan Are there untuk menanyakan fasilitas/benda.', pronunciationTag: 'P.15 Intonasi Is there...?' },
  { chapterNumber: 26, moduleNumber: 4, titleEn: 'There Is and There Are: Past Tense', titleId: 'Keberadaan Lampau: There Was & There Were', subtitleId: 'Menceritakan apa yang ada di masa lalu (tunggal vs jamak).', pronunciationTag: 'P.15 There was / were' },
  { chapterNumber: 27, moduleNumber: 4, titleEn: 'There Is and There Are: Past Negative', titleId: 'Negatif Lampau: There Wasn’t & There Weren’t', subtitleId: 'Menyatakan tidak adanya sesuatu di waktu lampau.', pronunciationTag: 'P.15 Wasn’t / Weren’t' },
  { chapterNumber: 28, moduleNumber: 4, titleEn: 'There Is and There Are: Past Question', titleId: 'Tanya Lampau: Was There & Were There?', subtitleId: 'Menanyakan keberadaan benda atau orang di masa lalu.', pronunciationTag: 'P.15–P.16 Pertanyaan Lampau' },
  { chapterNumber: 29, moduleNumber: 4, titleEn: 'Prepositions: To and At', titleId: 'Preposisi Arah vs Titik: To vs At', subtitleId: 'Membedakan arah gerak/penerima (to) dengan lokasi tiba & jam (at).', pronunciationTag: 'P.16 Angka Urutan & Pecahan' },

  // Modul 5 (30-36)
  { chapterNumber: 30, moduleNumber: 5, titleEn: 'The Present Progressive (Continuous) Tense', titleId: 'Present Continuous: Sedang Terjadi Sekarang', subtitleId: 'Rumus wajib am/is/are + V-ing untuk aktivitas detik ini.', pronunciationTag: 'P.17–P.22 Hard/Soft C & G' },
  { chapterNumber: 31, moduleNumber: 5, titleEn: 'Present Progressive: Negative Form', titleId: 'Present Continuous: Kalimat Negatif', subtitleId: 'Menyatakan tidak sedang melakukan sesuatu (am not / isn’t / aren’t + V-ing).', pronunciationTag: 'P.20–P.22 Akhiran -ing Jelas' },
  { chapterNumber: 32, moduleNumber: 5, titleEn: 'Present Progressive: Question Form', titleId: 'Present Continuous: Kalimat Tanya', subtitleId: 'Memindahkan Am / Is / Are ke depan subjek sebelum V-ing.', pronunciationTag: 'P.22 Intonasi Continuous' },
  { chapterNumber: 33, moduleNumber: 5, titleEn: 'The Past Progressive (Continuous) Tense', titleId: 'Past Continuous: Sedang Berlangsung Dulu', subtitleId: 'Rumus was / were + V-ing saat kejadian lain menyela di masa lalu.', pronunciationTag: 'P.23–P.27 CH/SH, V, Silent' },
  { chapterNumber: 34, moduleNumber: 5, titleEn: 'Past Progressive: Negative Form', titleId: 'Past Continuous: Kalimat Negatif', subtitleId: 'Menggunakan wasn’t dan weren’t + V-ing secara presisi.', pronunciationTag: 'P.25–P.27 Bunyi V & Huruf Bisu' },
  { chapterNumber: 35, moduleNumber: 5, titleEn: 'Past Progressive: Question Form', titleId: 'Past Continuous: Kalimat Tanya', subtitleId: 'Menyusun pertanyaan Was / Were + Subjek + V-ing?', pronunciationTag: 'P.27 Bunyi GH & Pertanyaan' },
  { chapterNumber: 36, moduleNumber: 5, titleEn: 'Prepositions: From and Of', titleId: 'Preposisi Asal vs Bagian: From vs Of', subtitleId: 'Membedakan sumber/jarak/rentang (from) dengan isi/bagian/sifat (of).', pronunciationTag: 'P.28 Singkatan Kata Tanya' },

  // Modul 6 (37-43)
  { chapterNumber: 37, moduleNumber: 6, titleEn: 'Will: Future Tense', titleId: 'Masa Depan: Will + Kata Kerja Dasar', subtitleId: 'Menyatakan janji, keputusan spontan, & prediksi dengan will (’ll).', pronunciationTag: 'P.29 Singkatan I’ll / They’ll' },
  { chapterNumber: 38, moduleNumber: 6, titleEn: 'Will: Future Negative Form', titleId: 'Masa Depan Negatif: Will Not (Won’t)', subtitleId: 'Menggunakan will not / won’t + V1 murni tanpa tambahan to atau -s.', pronunciationTag: 'P.30–P.31 Won’t vs Want' },
  { chapterNumber: 39, moduleNumber: 6, titleEn: 'Will: Future Question Form', titleId: 'Masa Depan Tanya: Will + Subjek + V1?', subtitleId: 'Membuka kalimat tanya masa depan dengan Will di depan subjek.', pronunciationTag: 'P.31 Intonasi Will you...?' },
  { chapterNumber: 40, moduleNumber: 6, titleEn: 'Be Going To: Future Tense', titleId: 'Rencana Matang: Be Going To + V1', subtitleId: 'Menggunakan am/is/are going to + V1 untuk niat yang sudah direncanakan.', pronunciationTag: 'P.31 Going to Natural' },
  { chapterNumber: 41, moduleNumber: 6, titleEn: 'Be Going To: Future Negative Form', titleId: 'Negatif Rencana: Isn’t / Aren’t Going To', subtitleId: 'Menyatakan rencana yang batal atau tidak akan dilakukan.', pronunciationTag: 'P.31–P.32 Negatif Going To' },
  { chapterNumber: 42, moduleNumber: 6, titleEn: 'Be Going To: Future Question Form', titleId: 'Tanya Rencana: Am/Is/Are + S + Going To?', subtitleId: 'Menanyakan rencana seseorang memakai Be di awal kalimat.', pronunciationTag: 'P.32 Pertanyaan Rencana' },
  { chapterNumber: 43, moduleNumber: 6, titleEn: 'The Indefinite Articles: A and An', titleId: 'Artikel A vs An Berdasarkan Bunyi Suara', subtitleId: 'Bukan dilihat dari huruf tulisannya, melainkan bunyi vokal/konsonan awalnya!', pronunciationTag: 'P.32–P.33 Akhiran -ct & -st' },

  // Modul 7 (44-47)
  { chapterNumber: 44, moduleNumber: 7, titleEn: 'Irregular Verbs Table (V1 – V2 – V3)', titleId: 'Master Tabel Past Participle (V1–V2–V3)', subtitleId: 'Latihan intensif menguasai bentuk ketiga (written, spoken, driven, eaten, taken...).', pronunciationTag: 'P.34 Ritme V1-V2-V3' },
  { chapterNumber: 45, moduleNumber: 7, titleEn: 'The Present Perfect Tense', titleId: 'Present Perfect: Have / Has + V3', subtitleId: 'Menyatakan pengalaman atau kejadian yang hasilnya masih terasa sekarang.', pronunciationTag: 'P.34 Singkatan I’ve / She’s' },
  { chapterNumber: 46, moduleNumber: 7, titleEn: 'Present Perfect: Negative Form', titleId: 'Present Perfect Negatif: Haven’t / Hasn’t + V3', subtitleId: 'Menyatakan "belum" (haven’t/hasn’t ... yet) dengan kata kerja ketiga (V3).', pronunciationTag: 'P.34 Haven’t & Hasn’t' },
  { chapterNumber: 47, moduleNumber: 7, titleEn: 'Present Perfect: Question Form', titleId: 'Present Perfect Tanya: Have / Has + S + V3?', subtitleId: 'Menanyakan pengalaman hidup ("Have you ever...?") dengan V3.', pronunciationTag: 'P.34 Have you ever...?' },

  // Modul 8 (48-53)
  { chapterNumber: 48, moduleNumber: 8, titleEn: 'The Past Perfect Tense', titleId: 'Past Perfect: Had + V3 (Lebih Dulu Terjadi)', subtitleId: 'Menandai kejadian yang sudah selesai sebelum kejadian lampau lainnya.', pronunciationTag: 'P.35 Singkatan I’d / She’d' },
  { chapterNumber: 49, moduleNumber: 8, titleEn: 'Past Perfect: Negative Form', titleId: 'Past Perfect Negatif: Hadn’t + V3', subtitleId: 'Menyatakan sesuatu belum terjadi ketika peristiwa lampau lain muncul.', pronunciationTag: 'P.35 Bunyi Hadn’t' },
  { chapterNumber: 50, moduleNumber: 8, titleEn: 'Past Perfect: Question Form', titleId: 'Past Perfect Tanya: Had + Subjek + V3?', subtitleId: 'Membalik Had ke depan subjek untuk mengecek urutan kejadian lampau.', pronunciationTag: 'P.35 Intonasi Had you...?' },
  { chapterNumber: 51, moduleNumber: 8, titleEn: 'The Future Perfect Tense', titleId: 'Future Perfect: Will Have + V3', subtitleId: 'Menyatakan target yang akan sudah tuntas menjelang batas waktu di masa depan.', pronunciationTag: 'P.36–P.41 Bunyi W, R/L, -able' },
  { chapterNumber: 52, moduleNumber: 8, titleEn: 'Future Perfect: Negative Form', titleId: 'Future Perfect Negatif: Won’t Have + V3', subtitleId: 'Menyatakan sesuatu belum akan selesai pada titik waktu masa depan.', pronunciationTag: 'P.39–P.41 Gugus -sts / -sks' },
  { chapterNumber: 53, moduleNumber: 8, titleEn: 'Future Perfect: Question Form', titleId: 'Future Perfect Tanya: Will + S + Have + V3?', subtitleId: 'Menanyakan ketuntasan target di masa depan dengan Will di awal.', pronunciationTag: 'P.41 Bunyi PH=/f/ & Tanya' },

  // Modul 9 (54-64)
  { chapterNumber: 54, moduleNumber: 9, titleEn: 'Verb Tenses Review: 1', titleId: 'Review Campuran Tenses 1 (Fondasi)', subtitleId: 'Uji ketajaman membedakan Present, Past, dan Continuous dari penanda waktu.', pronunciationTag: 'P.42 Homofon Bagian 1', isReviewChapter: true },
  { chapterNumber: 55, moduleNumber: 9, titleEn: 'Verb Tenses Review: 2', titleId: 'Review Campuran Tenses 2 (Masa Depan & Lampau)', subtitleId: 'Membedakan Will, Be Going To, Simple Past, dan Past Continuous secara cepat.', pronunciationTag: 'P.43 Homofon Bagian 2', isReviewChapter: true },
  { chapterNumber: 56, moduleNumber: 9, titleEn: 'Verb Tenses Review: 3', titleId: 'Review Campuran Tenses 3 (Keluarga Perfect)', subtitleId: 'Membedakan Simple Past vs Present Perfect vs Past Perfect vs Future Perfect.', pronunciationTag: 'P.44 Homofon Bagian 3', isReviewChapter: true },
  { chapterNumber: 57, moduleNumber: 9, titleEn: 'Verb Tenses Review: 4', titleId: 'Review Campuran Tenses 4 (Semua Pola)', subtitleId: 'Simulasi menyeluruh memilih bentuk kata kerja paling akurat di segala situasi.', pronunciationTag: 'P.45 Kata Sulit Bagian 1', isReviewChapter: true },
  { chapterNumber: 58, moduleNumber: 9, titleEn: 'Verb Tenses Practice: 1 (I, You, He, She)', titleId: 'Matriks Transformasi Kalimat 1 (I / You / He / She)', subtitleId: 'Mengubah satu kalimat inti melintasi berbagai tenses positif, negatif, & tanya.', pronunciationTag: 'P.46 Kata Sulit Bagian 2', isReviewChapter: true },
  { chapterNumber: 59, moduleNumber: 9, titleEn: 'Verb Tenses Practice: 2 (It, We, They)', titleId: 'Matriks Transformasi Kalimat 2 (It / We / They)', subtitleId: 'Menguji keluwesan mengubah subjek It, We, They di seluruh tenses utama.', pronunciationTag: 'P.47 Kata Sulit Bagian 3', isReviewChapter: true },
  { chapterNumber: 60, moduleNumber: 9, titleEn: 'Regular and Irregular Verbs Review', titleId: 'Ujian Tuntas Kata Kerja Regular & Irregular', subtitleId: ' Ketepatan memilih V1, V2, dan V3 tanpa tertukar bentuk lampau.', pronunciationTag: 'P.48 Kata Sulit Bagian 4', isReviewChapter: true },
  { chapterNumber: 61, moduleNumber: 9, titleEn: 'Grammar Review: Correct or Fix', titleId: 'Review Tata Bahasa: Deteksi & Perbaiki Jebakan', subtitleId: 'Menemukan letak kesalahan pada To Be, Artikel, Preposisi, dan Tenses.', pronunciationTag: 'P.49 Kata Sulit Bagian 5', isReviewChapter: true },
  { chapterNumber: 62, moduleNumber: 9, titleEn: 'Vocabulary Review: Confusing Words', titleId: 'Review Kosakata Kembar & Sering Tertukar', subtitleId: 'Membedakan their/there/they’re, lend/borrow, say/tell, wear/where, & listen/hear.', pronunciationTag: 'P.42–P.44 Homofon Utuh', isReviewChapter: true },
  { chapterNumber: 63, moduleNumber: 9, titleEn: 'Thematic Vocabulary Mastery', titleId: 'Penguasaan Kosakata Tematik Sehari-hari', subtitleId: 'Pakaian, isi rumah, alam sekitar, dan hewan dalam konteks kalimat utuh.', pronunciationTag: 'P.49–P.50 Kosakata Harian', isReviewChapter: true },
  { chapterNumber: 64, moduleNumber: 9, titleEn: 'Scrambled Sentences (Final Mastery)', titleId: 'Ujian Akhir: Susun Kalimat Acak (Bab 1–64)', subtitleId: 'Merangkai kata-kata acak menjadi kalimat Bahasa Inggris yang utuh dan sempurna.', pronunciationTag: 'P.50 Kelancaran Akhir', isReviewChapter: true },
];

function seededShuffle<T>(items: readonly T[], seed: number): T[] {
  const arr = [...items];
  let s = (seed * 9301 + 49297) % 233280;
  for (let i = arr.length - 1; i > 0; i -= 1) {
    s = (s * 9301 + 49297) % 233280;
    const j = s % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function uniqueOptions(correct: string, distractors: string[], seed: number): string[] {
  const clean = [correct];
  for (const d of distractors) {
    const trimmed = d.trim();
    if (trimmed && !clean.includes(trimmed)) {
      clean.push(trimmed);
    }
    if (clean.length === 4) break;
  }
  const fallbacks = ['is', 'are', 'do', 'did', 'have', 'will'];
  for (const f of fallbacks) {
    if (clean.length >= 4) break;
    if (!clean.includes(f)) clean.push(f);
  }
  return seededShuffle(clean, seed);
}

function makeChipsFromSentence(
  sentence: string,
  distractors: string[],
  seed: number
): string[] {
  const cleanSentence = sentence.replace(/[.?!]+$/, '').trim();
  const punct = sentence.match(/[.?!]+$/)?.[0] ?? '.';
  const baseWords = cleanSentence.split(/\s+/);
  const pool = [...baseWords, punct, ...distractors.slice(0, 2)];
  return seededShuffle(pool, seed);
}

function getPronunciationClusterForChapter(ch: number): BasicPronunciationDrill {
  if (ch <= 7) return PRONUNCIATION_CLUSTERS[0];
  if (ch <= 15) return PRONUNCIATION_CLUSTERS[1];
  if (ch <= 21) return PRONUNCIATION_CLUSTERS[2];
  if (ch <= 29) return PRONUNCIATION_CLUSTERS[3];
  if (ch <= 36) return PRONUNCIATION_CLUSTERS[4];
  if (ch <= 43) return PRONUNCIATION_CLUSTERS[5];
  if (ch <= 53) return PRONUNCIATION_CLUSTERS[6];
  return PRONUNCIATION_CLUSTERS[7];
}

function pickVerbsForChapter(ch: number, seed: number): VerbEntry[] {
  if (ch === 12 || ch === 13 || ch === 14 || ch === 16) {
    return seededShuffle(REGULAR_VERBS, ch + seed * 17);
  }
  if (ch === 17) {
    return seededShuffle(
      IRREGULAR_VERBS.filter((v) => v.setGroup === 1),
      ch + seed * 19
    );
  }
  if (ch === 18) {
    return seededShuffle(
      IRREGULAR_VERBS.filter((v) => v.setGroup === 2),
      ch + seed * 23
    );
  }
  if (ch === 19) {
    return seededShuffle(
      IRREGULAR_VERBS.filter((v) => v.setGroup === 3),
      ch + seed * 29
    );
  }
  if (ch >= 44 && ch <= 53) {
    return seededShuffle(IRREGULAR_VERBS, ch + seed * 31);
  }
  return seededShuffle([...REGULAR_VERBS, ...IRREGULAR_VERBS], ch + seed * 13);
}

function buildVocabForChapter(ch: number, seed: number): BasicVocabItem[] {
  if (ch <= 6) {
    return seededShuffle(TO_BE_STATES, ch + seed).slice(0, 12).map((s) => ({
      english: s.word,
      meaningId: s.wordId,
      category: s.cat,
      exampleEn: `She is ${s.en}.`,
    }));
  }
  if (ch === 7) {
    return EXCEPTIONAL_TO_BE.slice(0, 12).map((e) => ({
      english: `to be ${e.phrase}`,
      meaningId: e.id,
      category: 'Ungkapan To Be',
      exampleEn: `I am ${e.phrase} ${e.context}.`,
    }));
  }
  if (ch === 8) {
    return seededShuffle(ADJECTIVE_NOUN_PAIRS, ch + seed).slice(0, 12).map((p) => ({
      english: `${p.adj} ${p.nounPl}`,
      meaningId: p.idPl,
      category: 'Adjective + Noun',
      exampleEn: `They bought ${p.adj} ${p.nounPl}.`,
    }));
  }
  if (ch >= 9 && ch <= 11) {
    return seededShuffle(HAVE_OBJECTS, ch + seed).slice(0, 12).map((h) => ({
      english: h.word,
      meaningId: h.wordId,
      category: 'Kata Benda Harian',
      exampleEn: `We have ${h.en}.`,
    }));
  }
  if (ch === 22) {
    return IN_ON_ITEMS.slice(0, 12).map((x) => ({
      english: `${x.prep} ${x.phrase}`,
      meaningId: x.id,
      category: `Preposisi ${x.prep.toUpperCase()}`,
      exampleEn: x.sentence.replace('___', x.prep),
    }));
  }
  if (ch === 29) {
    return TO_AT_ITEMS.slice(0, 12).map((x) => ({
      english: `${x.prep} ${x.phrase}`,
      meaningId: x.id,
      category: `Preposisi ${x.prep.toUpperCase()}`,
      exampleEn: x.sentence.replace('___', x.prep),
    }));
  }
  if (ch === 36) {
    return FROM_OF_ITEMS.slice(0, 12).map((x) => ({
      english: `${x.prep} ${x.phrase}`,
      meaningId: x.id,
      category: `Preposisi ${x.prep.toUpperCase()}`,
      exampleEn: x.sentence.replace('___', x.prep),
    }));
  }
  if (ch === 43) {
    return ARTICLE_A_AN_ITEMS.slice(0, 12).map((x) => ({
      english: `${x.art} ${x.phrase}`,
      meaningId: x.id,
      category: `Artikel ${x.art.toUpperCase()}`,
      exampleEn: x.sentence.replace('___', x.art),
    }));
  }
  const verbs = pickVerbsForChapter(ch, seed).slice(0, 12);
  return verbs.map((v) => ({
    english: ch >= 44 ? `${v.v1} → ${v.v2} → ${v.v3}` : `${v.v1} (${v.v2})`,
    meaningId: `${v.meaningId} (${v.objId})`,
    category: v.regular ? 'Regular Verb' : 'Irregular Verb',
    exampleEn: `She ${v.v3s} ${v.objEn}.`,
  }));
}

export function getBasicEnglishChapterBundle(
  chapterNumber: number,
  extraSeed = 0
): BasicEnglishChapterBundle {
  const safeNum = Math.max(1, Math.min(64, Math.floor(chapterNumber)));
  const meta =
    BASIC_ENGLISH_CHAPTER_LIST.find((c) => c.chapterNumber === safeNum) ??
    BASIC_ENGLISH_CHAPTER_LIST[0];

  const subjects = seededShuffle(SUBJECT_POOL, safeNum * 11 + extraSeed * 37);
  const states = seededShuffle(TO_BE_STATES, safeNum * 13 + extraSeed * 41);
  const verbs = pickVerbsForChapter(safeNum, extraSeed);
  const haveObjs = seededShuffle(HAVE_OBJECTS, safeNum * 7 + extraSeed * 29);

  let summaryId = '';
  let coreRulesId: string[] = [];
  let indonesianPitfall = { wrong: '', right: '', why: '' };
  let formulaRows: BasicFormulaRow[] = [];
  let motionSpec: GrammarMotionSpec;
  const sentenceBuilders: BasicSentenceBuilderItem[] = [];
  const speedDrills: BasicSpeedDrillItem[] = [];

  // Helper pembuat variasi tiap Bab secara presisi
  if (safeNum >= 1 && safeNum <= 6) {
    const isPast = safeNum >= 4;
    const isNeg = safeNum === 2 || safeNum === 5;
    const isQ = safeNum === 3 || safeNum === 6;

    summaryId = isPast
      ? 'Gunakan **was** untuk subjek tunggal (*I, he, she, it*) dan **were** untuk subjek jamak atau *you* (*you, we, they*) saat membicarakan kondisi atau lokasi di masa lalu.'
      : 'Dalam Bahasa Inggris, kalimat tanpa kata kerja aksi (seperti sifat, profesi, atau lokasi) **wajib** memakai penghubung **am, is, are** sesuai subjeknya.';

    coreRulesId = isPast
      ? [
          'I / He / She / It memakai **was** (negatif: **wasn’t**).',
          'You / We / They memakai **were** (negatif: **weren’t**).',
          isQ
            ? 'Untuk bertanya, pindahkan **Was / Were** ke paling depan sebelum subjek.'
            : 'Tambahkan keterangan waktu lampau seperti *yesterday* atau *last night*.',
        ]
      : [
          '**I am** (I’m), **He/She/It is** (He’s/She’s/It’s), **You/We/They are** (You’re/We’re/They’re).',
          isNeg
            ? '**is not → isn’t**, **are not → aren’t**, tetapi **am not TIDAK punya singkatan** (*I’m not*).'
            : 'Jangan pernah menghilangkan *am/is/are* saat menyebutkan kata sifat atau tempat.',
          isQ
            ? 'Kalimat tanya cukup menukar posisi **Am / Is / Are** ke depan subjek.'
            : 'Singkatan dipakai luas dalam percakapan sehari-hari agar terdengar luwes.',
        ];

    indonesianPitfall = isPast
      ? {
          wrong: 'They was tired last night.',
          right: 'They were tired last night.',
          why: 'Subjek jamak (they/we) dan you wajib memakai were, bukan was.',
        }
      : isNeg
      ? {
          wrong: 'I amn’t late today.',
          right: "I'm not late today.",
          why: 'Bahasa Inggris tidak mengenal bentuk amn’t; singkat I am menjadi I’m lalu tambahkan not.',
        }
      : isQ
      ? {
          wrong: 'You are ready now?',
          right: 'Are you ready now?',
          why: 'Kalimat tanya tata bahasa yang benar memindahkan Are ke depan subjek you.',
        }
      : {
          wrong: 'She busy today.',
          right: 'She is busy today.',
          why: 'Dalam Bahasa Indonesia "Dia sibuk" tidak punya kata bantu, tetapi Bahasa Inggris wajib menyertakan is.',
        };

    formulaRows = [
      {
        subject: 'I',
        verbForm: isPast ? (isNeg ? 'was not' : 'was') : isNeg ? 'am not' : 'am',
        contraction: isPast ? (isNeg ? "wasn't" : '-') : isNeg ? "I'm not" : "I'm",
        example: isQ
          ? isPast
            ? 'Was I early this morning?'
            : 'Am I on the list?'
          : isPast
          ? isNeg
            ? "I wasn't late yesterday."
            : 'I was at home last night.'
          : isNeg
          ? "I'm not tired tonight."
          : "I'm ready now.",
        meaningId: 'Pasangan khusus subjek I',
      },
      {
        subject: 'He / She / It',
        verbForm: isPast ? (isNeg ? 'was not' : 'was') : isNeg ? 'is not' : 'is',
        contraction: isPast ? (isNeg ? "wasn't" : '-') : isNeg ? "isn't" : "he's / she's",
        example: isQ
          ? isPast
            ? 'Was she at the office?'
            : 'Is she busy today?'
          : isPast
          ? isNeg
            ? "She wasn't angry."
            : 'She was very helpful.'
          : isNeg
          ? "She isn't in the kitchen."
          : 'She is in the kitchen.',
        meaningId: 'Subjek tunggal orang ketiga',
      },
      {
        subject: 'You / We / They',
        verbForm: isPast ? (isNeg ? 'were not' : 'were') : isNeg ? 'are not' : 'are',
        contraction: isPast ? (isNeg ? "weren't" : '-') : isNeg ? "aren't" : "you're / they're",
        example: isQ
          ? isPast
            ? 'Were they happy with the news?'
            : 'Are they polite to everyone?'
          : isPast
          ? isNeg
            ? "They weren't late."
            : 'They were calm.'
          : isNeg
          ? "They aren't late."
          : 'They are polite.',
        meaningId: 'Subjek you dan jamak',
      },
    ];

    motionSpec = isQ
      ? {
          mode: 'swap',
          badge: 'Animasi Balik Tanya 2D',
          captionId: 'Tukar posisi To Be ke depan Subjek untuk membentuk kalimat tanya.',
          beforeLabel: 'Kalimat Pernyataan',
          afterLabel: 'Kalimat Tanya (Inversi)',
          beforeTokens: [
            { text: 'She', role: 'Subjek', tone: 'subject' },
            { text: isPast ? 'was' : 'is', role: 'To Be', tone: 'aux' },
            { text: 'busy', role: 'Kata Sifat', tone: 'noun' },
            { text: '.', tone: 'subject' },
          ],
          afterTokens: [
            { text: isPast ? 'Was' : 'Is', role: 'To Be di Depan', tone: 'highlight' },
            { text: 'she', role: 'Subjek', tone: 'subject' },
            { text: 'busy', role: 'Kata Sifat', tone: 'noun' },
            { text: '?', tone: 'aux' },
          ],
          audioSentence: isPast ? 'Was she busy yesterday?' : 'Is she busy today?',
        }
      : {
          mode: 'merge',
          badge: isNeg ? 'Animasi Singkatan Negatif 2D' : 'Animasi Pola & Singkatan 2D',
          captionId: isNeg
            ? 'Gabungkan To Be + not menjadi singkatan alami saat berbicara.'
            : 'Hubungkan Subjek dengan To Be yang tepat sebelum kata sifat/tempat.',
          beforeLabel: 'Bentuk Utuh',
          afterLabel: 'Bentuk Singkat Natural',
          beforeTokens: isNeg
            ? [
                { text: 'She', role: 'Subjek', tone: 'subject' },
                { text: isPast ? 'was' : 'is', role: 'To Be', tone: 'aux' },
                { text: 'not', role: 'Negatif', tone: 'neg' },
                { text: 'late.', role: 'Keterangan', tone: 'noun' },
              ]
            : [
                { text: 'They', role: 'Subjek', tone: 'subject' },
                { text: isPast ? 'were' : 'are', role: 'To Be', tone: 'aux' },
                { text: isPast ? 'ready on time.' : 'ready now.', role: 'Kondisi', tone: 'noun' },
              ],
          afterTokens: isNeg
            ? [
                { text: 'She', role: 'Subjek', tone: 'subject' },
                { text: isPast ? "wasn't" : "isn't", role: 'Singkatan', tone: 'highlight' },
                { text: 'late.', role: 'Keterangan', tone: 'noun' },
              ]
            : [
                { text: isPast ? 'They were' : "They're", role: 'Paduan Subjek+Be', tone: 'highlight' },
                { text: isPast ? 'ready on time.' : 'ready now.', role: 'Kondisi', tone: 'noun' },
              ],
          audioSentence: isNeg
            ? isPast
              ? "She wasn't late yesterday."
              : "She isn't late today."
            : isPast
            ? 'They were ready on time.'
            : "They're ready now.",
        };

    for (let i = 0; i < 10; i += 1) {
      const sub = subjects[i % subjects.length];
      const st = states[i % states.length];
      const beWord = isPast ? sub.bePast : sub.bePres;
      const negContr = isPast
        ? beWord === 'was'
          ? "wasn't"
          : "weren't"
        : beWord === 'am'
        ? 'am not'
        : beWord === 'is'
        ? "isn't"
        : "aren't";
      const phrase = isPast ? st.pastEn : st.en;

      const target = isQ
        ? `${beWord[0].toUpperCase()}${beWord.slice(1)} ${sub.pron} ${phrase}?`
        : isNeg
        ? `${sub.cap} ${negContr} ${phrase}.`
        : `${sub.cap} ${beWord} ${phrase}.`;

      const alt = isNeg
        ? `${sub.cap} ${beWord} not ${phrase}.`
        : !isPast && !isQ && sub.contrBe.includes("'")
        ? `${sub.contrBe} ${phrase}.`
        : target;

      const wrongBe = isPast
        ? beWord === 'was'
          ? 'were'
          : 'was'
        : beWord === 'is'
        ? 'are'
        : 'is';

      sentenceBuilders.push({
        id: `ch${safeNum}-sb-${extraSeed}-${i}`,
        instructionId: isQ
          ? 'Susun menjadi kalimat tanya To Be yang benar:'
          : isNeg
          ? 'Susun menjadi kalimat negatif To Be yang tepat:'
          : 'Susun kata berikut menjadi kalimat utuh yang benar:',
        sourcePrompt: `${sub.id} — ${st.id}${isPast ? ' (lampau)' : ''}`,
        targetSentence: target,
        acceptedVariants: [target, alt],
        wordChips: makeChipsFromSentence(target, [wrongBe], safeNum * 100 + extraSeed * 10 + i),
        explanationId: `Subjek "${sub.cap}" berpasangan dengan "${beWord}".`,
      });
    }

    for (let i = 0; i < 16; i += 1) {
      const sub = subjects[(i + 2) % subjects.length];
      const st = states[(i + 3) % states.length];
      const beWord = isPast ? sub.bePast : sub.bePres;
      const phrase = isPast ? st.pastEn : st.en;

      if (isQ) {
        const capBe = `${beWord[0].toUpperCase()}${beWord.slice(1)}`;
        speedDrills.push({
          id: `ch${safeNum}-sd-${extraSeed}-${i}`,
          prompt: `___ ${sub.pron} ${phrase}?`,
          options: uniqueOptions(
            capBe,
            isPast ? ['Was', 'Were', 'Did', 'Are'] : ['Am', 'Is', 'Are', 'Do'],
            safeNum * 200 + extraSeed * 20 + i
          ),
          correctAnswer: capBe,
          explanationId: `Untuk bertanya tentang kondisi "${phrase}", subjek "${sub.pron}" wajib memakai "${capBe}".`,
        });
      } else if (isNeg) {
        const ans = isPast
          ? beWord === 'was'
            ? "wasn't"
            : "weren't"
          : beWord === 'am'
          ? 'am not'
          : beWord === 'is'
          ? "isn't"
          : "aren't";
        speedDrills.push({
          id: `ch${safeNum}-sd-${extraSeed}-${i}`,
          prompt: `${sub.cap} ___ ${phrase}. (bentuk negatif)`,
          options: uniqueOptions(
            ans,
            isPast
              ? ["wasn't", "weren't", "didn't", 'not was']
              : ['am not', "isn't", "aren't", "don't"],
            safeNum * 200 + extraSeed * 20 + i
          ),
          correctAnswer: ans,
          explanationId: `Bentuk negatif To Be yang tepat untuk "${sub.cap}" adalah "${ans}".`,
        });
      } else {
        speedDrills.push({
          id: `ch${safeNum}-sd-${extraSeed}-${i}`,
          prompt: `${sub.cap} ___ ${phrase}.`,
          options: uniqueOptions(
            beWord,
            isPast ? ['was', 'were', 'is', 'did'] : ['am', 'is', 'are', 'be'],
            safeNum * 200 + extraSeed * 20 + i
          ),
          correctAnswer: beWord,
          explanationId: `Subjek "${sub.cap}" selalu memakai "${beWord}" pada ${isPast ? 'Past Tense' : 'Present Tense'}.`,
        });
      }
    }
  } else if (safeNum === 7 || safeNum === 8) {
    const isExcep = safeNum === 7;
    summaryId = isExcep
      ? 'Banyak pembelajar keliru memakai *have* untuk umur, rasa lapar, haus, takut, dingin, atau benar/salah. Dalam Bahasa Inggris yang alami, **semua ungkapan kondisi tubuh & umur wajib memakai To Be (am/is/are/was/were)**!'
      : 'Kata sifat (**Adjective**) diletakkan **sebelum** kata benda yang dijelaskannya (*a clean shirt*), dan **kata sifat TIDAK PERNAH ditambah akhiran -s** meskipun bendanya banyak (*three brown horses*).';

    coreRulesId = isExcep
      ? [
          'Umur: **I am 24 years old** (BUKAN *I have 24 years*).',
          'Kondisi fisik: **be hungry, be thirsty, be cold, be hot, be sleepy**.',
          'Sikap & penilaian: **be right, be wrong, be afraid of, be ashamed of**.',
        ]
      : [
          'Urutan wajib terbalik dari Bahasa Indonesia: **Kata Sifat dulu, baru Kata Benda** (*new laptop*).',
          'Kata sifat tidak pernah berubah bentuk untuk benda jamak: **expensive watches** (BUKAN *expensives watches*).',
          'Kata sifat juga bisa berdiri setelah To Be: *The watches are expensive.*',
        ];

    indonesianPitfall = isExcep
      ? {
          wrong: 'She has afraid of spiders.',
          right: 'She is afraid of spiders.',
          why: 'Afraid adalah kata sifat kondisi perasaan sehingga wajib memakai To Be (is), bukan has.',
        }
      : {
          wrong: 'They bought two news laptops.',
          right: 'They bought two new laptops.',
          why: 'Hanya kata bendanya (laptops) yang diberi -s jamak; kata sifat (new) pantang diberi -s.',
        };

    formulaRows = isExcep
      ? [
          { subject: 'Age (Umur)', verbForm: 'am / is / are + years old', example: 'Bagas is twenty-four years old.', meaningId: 'Menyatakan usia' },
          { subject: 'Hunger / Thirst', verbForm: 'am / is / are + hungry / thirsty', example: 'We are thirsty after running.', meaningId: 'Lapar & haus' },
          { subject: 'Fear / Right', verbForm: 'am / is / are + afraid of / right', example: 'You are right about the schedule.', meaningId: 'Takut & benar/salah' },
        ]
      : [
          { subject: 'Tunggal', verbForm: 'a/an + Adjective + Singular Noun', example: 'an expensive watch', meaningId: 'Sebuah jam tangan mahal' },
          { subject: 'Jamak', verbForm: 'Adjective (tanpa -s!) + Plural Noun', example: 'three expensive watches', meaningId: 'Tiga jam tangan mahal' },
          { subject: 'Setelah To Be', verbForm: 'Plural Noun + are + Adjective', example: 'Those chairs are comfortable.', meaningId: 'Kursi-kursi itu nyaman' },
        ];

    motionSpec = isExcep
      ? {
          mode: 'compare',
          badge: 'Koreksi Ungkapan Khusus 2D',
          captionId: 'Ganti kata kerja kepemilikan dengan To Be untuk umur dan kondisi fisik.',
          beforeLabel: 'Jebakan Umum (Salah)',
          afterLabel: 'Bahasa Inggris Natural',
          beforeTokens: [
            { text: 'I', tone: 'subject' },
            { text: 'have', role: 'Salah!', tone: 'wrong' },
            { text: 'hungry', role: 'Kata Sifat', tone: 'noun' },
            { text: 'now.', tone: 'subject' },
          ],
          afterTokens: [
            { text: 'I', tone: 'subject' },
            { text: 'am', role: 'To Be Tepat', tone: 'highlight' },
            { text: 'hungry', role: 'Kata Sifat', tone: 'noun' },
            { text: 'now.', tone: 'subject' },
          ],
          audioSentence: 'I am hungry before lunch.',
        }
      : {
          mode: 'swap',
          badge: 'Urutan Kata Sifat 2D',
          captionId: 'Letakkan Kata Sifat di DEPAN Kata Benda, dan jangan beri -s pada kata sifat!',
          beforeLabel: 'Urutan Bahasa Indonesia',
          afterLabel: 'Urutan Bahasa Inggris',
          beforeTokens: [
            { text: 'kuda-kuda', role: 'Benda', tone: 'noun' },
            { text: 'cokelat', role: 'Sifat', tone: 'aux' },
          ],
          afterTokens: [
            { text: 'brown', role: 'Sifat (Tanpa -s)', tone: 'highlight' },
            { text: 'horses', role: 'Benda Jamak', tone: 'noun' },
          ],
          audioSentence: 'Those brown horses are fast.',
        };

    const exPool = seededShuffle(EXCEPTIONAL_TO_BE, safeNum + extraSeed * 11);
    const adjPool = seededShuffle(ADJECTIVE_NOUN_PAIRS, safeNum + extraSeed * 13);

    for (let i = 0; i < 10; i += 1) {
      const sub = subjects[i % subjects.length];
      if (isExcep) {
        const item = exPool[i % exPool.length];
        const target = `${sub.cap} ${sub.bePres} ${item.phrase} ${item.context}.`;
        sentenceBuilders.push({
          id: `ch7-sb-${extraSeed}-${i}`,
          instructionId: 'Susun kalimat ungkapan kondisi berikut dengan To Be yang tepat:',
          sourcePrompt: `${sub.id} — ${item.id}`,
          targetSentence: target,
          acceptedVariants: [target],
          wordChips: makeChipsFromSentence(target, [sub.havePres], 700 + extraSeed * 10 + i),
          explanationId: `Ungkapan "to be ${item.phrase}" wajib memakai "${sub.bePres}", bukan "${sub.havePres}".`,
        });
      } else {
        const pair = adjPool[i % adjPool.length];
        const target = `They have two ${pair.adj} ${pair.nounPl}.`;
        sentenceBuilders.push({
          id: `ch8-sb-${extraSeed}-${i}`,
          instructionId: 'Susun kalimat dengan urutan Kata Sifat + Kata Benda Jamak yang benar:',
          sourcePrompt: `Mereka punya dua ${pair.idPl}`,
          targetSentence: target,
          acceptedVariants: [target],
          wordChips: makeChipsFromSentence(target, [`${pair.adj}s`], 800 + extraSeed * 10 + i),
          explanationId: `Kata sifat "${pair.adj}" diletakkan sebelum "${pair.nounPl}" dan tidak boleh ditambah -s.`,
        });
      }
    }

    for (let i = 0; i < 16; i += 1) {
      const sub = subjects[i % subjects.length];
      if (isExcep) {
        const item = exPool[i % exPool.length];
        const ans = `${sub.bePres} ${item.phrase}`;
        speedDrills.push({
          id: `ch7-sd-${extraSeed}-${i}`,
          prompt: `${sub.cap} ___ ${item.context}.`,
          options: uniqueOptions(
            ans,
            [`${sub.havePres} ${item.phrase}`, `be ${item.phrase}`, `${sub.doPres} ${item.phrase}`],
            750 + extraSeed * 20 + i
          ),
          correctAnswer: ans,
          explanationId: `Gunakan To Be "${sub.bePres}" bersama "${item.phrase}" untuk menyatakan kondisi tersebut.`,
        });
      } else {
        const pair = adjPool[i % adjPool.length];
        const ans = `${pair.adj} ${pair.nounPl}`;
        speedDrills.push({
          id: `ch8-sd-${extraSeed}-${i}`,
          prompt: `We saw several ___ at the store.`,
          options: uniqueOptions(
            ans,
            [`${pair.adj}s ${pair.nounPl}`, `${pair.nounPl} ${pair.adj}`, `${pair.adj} ${pair.nounSg}`],
            850 + extraSeed * 20 + i
          ),
          correctAnswer: ans,
          explanationId: `Setelah "several" (beberapa), kata benda menjadi jamak (${pair.nounPl}), sedangkan kata sifat (${pair.adj}) tetap murni tanpa -s.`,
        });
      }
    }
  } else if (safeNum >= 9 && safeNum <= 15) {
    // Modul 2: Have/Has, Simple Present, Possessive Adjectives
    if (safeNum === 15) {
      summaryId =
        'Kata sifat kepemilikan (**my, your, his, her, its, our, their**) wajib diletakkan **sebelum kata benda** dan mengikuti siapa pemiliknya, bukan jumlah bendanya.';
      coreRulesId = [
        '**I → my**, **you → your**, **he → his**, **she → her**, **it → its** (tanpa tanda petik!).',
        '**we → our**, **they → their**.',
        'Bedakan **its** (miliknya benda/hewan) dengan **it’s** (*it is*).',
      ];
      indonesianPitfall = {
        wrong: 'Bagas lost her wallet.',
        right: 'Bagas lost his wallet.',
        why: 'Bagas adalah laki-laki (he), sehingga kepemilikannya wajib memakai his.',
      };
      formulaRows = [
        { subject: 'I / You', verbForm: 'my / your + Noun', example: 'I brought my laptop.', meaningId: 'Milikku / milikmu' },
        { subject: 'He / She / It', verbForm: 'his / her / its + Noun', example: 'Nadia called her mother.', meaningId: 'Miliknya (lk / pr / benda)' },
        { subject: 'We / They', verbForm: 'our / their + Noun', example: 'They finished their report.', meaningId: 'Milik kami / mereka' },
      ];
      motionSpec = {
        mode: 'morph',
        badge: 'Peta Kepemilikan 2D',
        captionId: 'Sesuaikan kata sifat kepemilikan tepat di depan kata benda.',
        beforeLabel: 'Subjek Pemilik',
        afterLabel: 'Possessive Adjective + Benda',
        beforeTokens: [
          { text: 'She (Nadia)', role: 'Pemilik', tone: 'subject' },
          { text: '+', tone: 'aux' },
          { text: 'umbrella', role: 'Benda', tone: 'noun' },
        ],
        afterTokens: [
          { text: 'her', role: 'Milik Dia (pr)', tone: 'highlight' },
          { text: 'umbrella', role: 'Benda', tone: 'noun' },
        ],
        audioSentence: 'Nadia brought her umbrella today.',
      };

      for (let i = 0; i < 10; i += 1) {
        const sub = subjects[i % subjects.length];
        const obj = haveObjs[i % haveObjs.length];
        const target = `${sub.cap} ${sub.bePres === 'is' ? 'brings' : 'bring'} ${sub.poss} ${obj.word} every day.`;
        sentenceBuilders.push({
          id: `ch15-sb-${extraSeed}-${i}`,
          instructionId: 'Susun kalimat dengan kata sifat kepemilikan yang sesuai subjek:',
          sourcePrompt: `${sub.id} membawa ${obj.wordId}-nya setiap hari`,
          targetSentence: target,
          acceptedVariants: [target],
          wordChips: makeChipsFromSentence(
            target,
            [sub.poss === 'his' ? 'her' : 'his'],
            1500 + extraSeed * 10 + i
          ),
          explanationId: `Karena subjeknya "${sub.cap}", kata sifat kepemilikannya adalah "${sub.poss}".`,
        });
      }
      for (let i = 0; i < 16; i += 1) {
        const sub = subjects[i % subjects.length];
        const obj = haveObjs[(i + 2) % haveObjs.length];
        speedDrills.push({
          id: `ch15-sd-${extraSeed}-${i}`,
          prompt: `${sub.cap} always keeps ___ ${obj.word} in the bag.`,
          options: uniqueOptions(
            sub.poss,
            ['my', 'his', 'her', 'their', 'our', 'your'],
            1550 + extraSeed * 20 + i
          ),
          correctAnswer: sub.poss,
          explanationId: `Pasangan kepemilikan untuk "${sub.cap}" adalah "${sub.poss}".`,
        });
      }
    } else {
      const isHave = safeNum >= 9 && safeNum <= 11;
      const isNeg = safeNum === 10 || safeNum === 13;
      const isQ = safeNum === 11 || safeNum === 14;

      summaryId = isHave
        ? 'Untuk menyatakan kepemilikan di masa kini, gunakan **have** (*I, you, we, they*) dan **has** (*he, she, it*). Namun begitu masuk kalimat negatif atau tanya dengan **doesn’t / does**, kata kerjanya **wajib kembali ke have**!'
        : 'Gunakan **Simple Present** untuk rutinitas dan fakta. Khusus subjek tunggal orang ketiga (**he, she, it**), tambahkan **-s / -es / -ies** pada kalimat positif—dan lepaskan kembali akhiran itu saat ada **doesn’t** atau **Does**!';

      coreRulesId = [
        'Subjek **I / You / We / They** memakai kata kerja dasar (**V1** / **have**), kata bantu **do / don’t**.',
        'Subjek **He / She / It** memakai **has** atau **V1 + s/es/ies** pada kalimat positif.',
        'Pada kalimat negatif (**doesn’t**) dan tanya (**Does ...?**), kata kerja **wajib kembali murni ke V1 / have**!',
      ];

      indonesianPitfall = isHave
        ? {
            wrong: "She doesn't has a spare key.",
            right: "She doesn't have a spare key.",
            why: 'Setelah kata bantu doesn’t, kata kerja wajib kembali ke bentuk dasar have (bukan has).',
          }
        : {
            wrong: 'Does Bagas works on Sunday?',
            right: 'Does Bagas work on Sunday?',
            why: 'Akhiran -s sudah diambil alih oleh Does, jadi kata kerja utamanya kembali ke work.',
          };

      formulaRows = [
        {
          subject: 'I / You / We / They',
          verbForm: isQ ? 'Do + S + V1?' : isNeg ? "don't + V1" : isHave ? 'have' : 'V1 (wash / study)',
          example: isHave
            ? isQ
              ? 'Do they have enough time?'
              : isNeg
              ? "They don't have enough time."
              : 'They have enough time.'
            : isQ
            ? 'Do they study every night?'
            : isNeg
            ? "They don't study on Sunday."
            : 'They study every night.',
          meaningId: 'Tanpa tambahan -s',
        },
        {
          subject: 'He / She / It',
          verbForm: isQ ? 'Does + S + V1?' : isNeg ? "doesn't + V1" : isHave ? 'has' : 'V1 + s/es/ies',
          example: isHave
            ? isQ
              ? 'Does she have a ticket?'
              : isNeg
              ? "She doesn't have a ticket."
              : 'She has a ticket.'
            : isQ
            ? 'Does she wash the dishes?'
            : isNeg
            ? "She doesn't wash the dishes."
            : 'She washes the dishes.',
          meaningId: 'Orang ketiga tunggal',
        },
      ];

      motionSpec = isQ
        ? {
            mode: 'swap',
            badge: 'Animasi Kalimat Tanya Do/Does 2D',
            captionId: 'Munculkan Does di depan, lalu kembalikan kata kerja ke bentuk dasar murni!',
            beforeLabel: 'Kalimat Positif',
            afterLabel: 'Kalimat Tanya',
            beforeTokens: [
              { text: 'Nadia', role: 'Subjek', tone: 'subject' },
              { text: isHave ? 'has' : 'washes', role: 'Verb + s/es', tone: 'verb' },
              { text: isHave ? 'a ticket.' : 'the dishes.', tone: 'noun' },
            ],
            afterTokens: [
              { text: 'Does', role: 'Kata Bantu', tone: 'highlight' },
              { text: 'Nadia', role: 'Subjek', tone: 'subject' },
              { text: isHave ? 'have' : 'wash', role: 'Kembali V1!', tone: 'verb' },
              { text: isHave ? 'a ticket?' : 'the dishes?', tone: 'noun' },
            ],
            audioSentence: isHave ? 'Does Nadia have a train ticket?' : 'Does Nadia wash the dishes?',
          }
        : {
            mode: 'morph',
            badge: isNeg ? 'Animasi Negatif Doesn’t 2D' : 'Animasi Akhiran -s / -es / -ies 2D',
            captionId: isNeg
              ? 'Saat doesn’t masuk, akhiran -s/has dilepas kembali menjadi bentuk dasar.'
              : 'Perhatikan perubahan ejaan kata kerja untuk He / She / It.',
            beforeLabel: isNeg ? 'Positif (He/She)' : 'I / You / We / They',
            afterLabel: isNeg ? 'Negatif (Doesn’t + V1)' : 'He / She / It',
            beforeTokens: isNeg
              ? [
                  { text: 'He', tone: 'subject' },
                  { text: isHave ? 'has' : 'studies', role: 'Positif', tone: 'verb' },
                  { text: isHave ? 'a meeting.' : 'English.', tone: 'noun' },
                ]
              : [
                  { text: 'We', tone: 'subject' },
                  { text: isHave ? 'have' : 'study', role: 'Bentuk Dasar', tone: 'verb' },
                  { text: isHave ? 'a garden.' : 'English.', tone: 'noun' },
                ],
            afterTokens: isNeg
              ? [
                  { text: 'He', tone: 'subject' },
                  { text: "doesn't", role: 'Negatif', tone: 'neg' },
                  { text: isHave ? 'have' : 'study', role: 'Kembali V1!', tone: 'highlight' },
                  { text: isHave ? 'a meeting.' : 'English.', tone: 'noun' },
                ]
              : [
                  { text: 'She', tone: 'subject' },
                  { text: isHave ? 'has' : 'studies', role: '+s / -ies', tone: 'highlight' },
                  { text: isHave ? 'a garden.' : 'English.', tone: 'noun' },
                ],
            audioSentence: isNeg
              ? isHave
                ? "He doesn't have an important meeting."
                : "He doesn't study on Sunday."
              : isHave
              ? 'She has a small garden.'
              : 'She studies English grammar.',
          };

      for (let i = 0; i < 10; i += 1) {
        const sub = subjects[i % subjects.length];
        const isThird = sub.doPres === 'does';
        const v = verbs[i % verbs.length];
        const hObj = haveObjs[i % haveObjs.length];

        const posVerb = isHave ? sub.havePres : isThird ? v.v3s : v.v1;
        const baseVerb = isHave ? 'have' : v.v1;
        const tail = isHave ? hObj.en : v.objEn;

        const target = isQ
          ? `${isThird ? 'Does' : 'Do'} ${sub.pron} ${baseVerb} ${tail}?`
          : isNeg
          ? `${sub.cap} ${isThird ? "doesn't" : "don't"} ${baseVerb} ${tail}.`
          : `${sub.cap} ${posVerb} ${tail}.`;

        const distractor = isHave
          ? isThird
            ? 'has'
            : 'has'
          : isQ || isNeg
          ? v.v3s
          : isThird
          ? v.v1
          : v.v3s;

        sentenceBuilders.push({
          id: `ch${safeNum}-sb-${extraSeed}-${i}`,
          instructionId: isQ
            ? 'Susun menjadi kalimat tanya Present Tense yang benar:'
            : isNeg
            ? 'Susun menjadi kalimat negatif Present Tense:'
            : 'Susun menjadi kalimat positif Simple Present:',
          sourcePrompt: `${sub.id} — ${isHave ? `punya ${hObj.id}` : `${v.meaningId} ${v.objId}`}`,
          targetSentence: target,
          acceptedVariants: isNeg
            ? [target, `${sub.cap} ${isThird ? 'does not' : 'do not'} ${baseVerb} ${tail}.`]
            : [target],
          wordChips: makeChipsFromSentence(target, [distractor], safeNum * 100 + extraSeed * 10 + i),
          explanationId:
            isQ || isNeg
              ? `Bersama "${isThird ? 'does/doesn’t' : 'do/don’t'}", kata kerja wajib kembali ke "${baseVerb}".`
              : `Subjek "${sub.cap}" menggunakan bentuk "${posVerb}".`,
        });
      }

      for (let i = 0; i < 16; i += 1) {
        const sub = subjects[(i + 1) % subjects.length];
        const isThird = sub.doPres === 'does';
        const v = verbs[(i + 2) % verbs.length];
        const hObj = haveObjs[(i + 2) % haveObjs.length];
        const tail = isHave ? hObj.en : v.objEn;

        if (isQ) {
          const ans = `${isThird ? 'Does' : 'Do'} ${sub.pron} ${isHave ? 'have' : v.v1}`;
          speedDrills.push({
            id: `ch${safeNum}-sd-${extraSeed}-${i}`,
            prompt: `___ ${tail}?`,
            options: uniqueOptions(
              ans,
              [
                `${isThird ? 'Does' : 'Do'} ${sub.pron} ${isHave ? 'has' : v.v3s}`,
                `${isThird ? 'Do' : 'Does'} ${sub.pron} ${isHave ? 'have' : v.v1}`,
                `${sub.bePres[0].toUpperCase()}${sub.bePres.slice(1)} ${sub.pron} ${isHave ? 'have' : v.v1}`,
              ],
              safeNum * 200 + extraSeed * 20 + i
            ),
            correctAnswer: ans,
            explanationId: `Pertanyaan untuk "${sub.pron}" memakai "${isThird ? 'Does' : 'Do'}" + bentuk dasar "${isHave ? 'have' : v.v1}".`,
          });
        } else if (isNeg) {
          const ans = `${isThird ? "doesn't" : "don't"} ${isHave ? 'have' : v.v1}`;
          speedDrills.push({
            id: `ch${safeNum}-sd-${extraSeed}-${i}`,
            prompt: `${sub.cap} ___ ${tail}.`,
            options: uniqueOptions(
              ans,
              [
                `doesn't ${isHave ? 'has' : v.v3s}`,
                `${isThird ? "don't" : "doesn't"} ${isHave ? 'have' : v.v1}`,
                `${sub.bePres} not ${isHave ? 'have' : v.v1}`,
              ],
              safeNum * 200 + extraSeed * 20 + i
            ),
            correctAnswer: ans,
            explanationId: `Gunakan "${ans}" untuk subjek "${sub.cap}". Ingat, kata kerja kembali ke bentuk dasar!`,
          });
        } else {
          const ans = isHave ? sub.havePres : isThird ? v.v3s : v.v1;
          speedDrills.push({
            id: `ch${safeNum}-sd-${extraSeed}-${i}`,
            prompt: `${sub.cap} ___ ${tail} every week.`,
            options: uniqueOptions(
              ans,
              isHave ? ['have', 'has', 'having', 'is have'] : [v.v1, v.v3s, v.ving, `is ${v.v1}`],
              safeNum * 200 + extraSeed * 20 + i
            ),
            correctAnswer: ans,
            explanationId: `Pada kalimat positif rutinitas, subjek "${sub.cap}" memakai "${ans}".`,
          });
        }
      }
    }
  } else if (safeNum >= 16 && safeNum <= 21) {
    // Modul 3: Simple Past (Regular, Irregular 1-3, Negative, Question)
    const isNeg = safeNum === 20;
    const isQ = safeNum === 21;

    summaryId = isNeg
      ? 'Kabar baiknya: pada **Simple Past Negatif**, semua subjek (*I, you, we, they, he, she, it*) memakai **didn’t + V1 murni**—baik kata kerja beraturan maupun tak beraturan!'
      : isQ
      ? 'Untuk bertanya tentang kejadian masa lalu, letakkan **Did** di awal kalimat diikuti **Subjek + V1 dasar** (bukan V2!).'
      : safeNum === 16
      ? 'Kata kerja beraturan (**Regular Verbs**) membentuk masa lalu (V2) dengan menambahkan **-ed** (*walked*), **-d** (*arrived*), atau mengubah konsonan + *y* menjadi **-ied** (*studied*). Bentuk ini sama untuk semua subjek!'
      : 'Kata kerja tak beraturan (**Irregular Verbs**) tidak memakai *-ed*, melainkan punya bentuk V2 khusus yang wajib dilatih berulang hingga refleks (*go → went, buy → bought, write → wrote*).';

    coreRulesId = [
      'Berlaku sama untuk **semua subjek** (*I, you, he, she, it, we, they*).',
      isNeg || isQ
        ? 'Begitu ada **did** atau **didn’t**, kata kerja **wajib kembali ke V1 dasar** (*didn’t go*, BUKAN *didn’t went*!).'
        : safeNum === 16
        ? 'Konsonan + y berubah jadi **-ied** (*study → studied*), tetapi vokal + y cukup **+ed** (*play → played*).'
        : 'Jangan tambahkan *-ed* pada kata kerja irregular (*bought*, bukan *buyed*; *took*, bukan *taked*).',
      'Penanda waktu khas: *yesterday, last night, two days ago, this morning*.',
    ];

    indonesianPitfall =
      isNeg || isQ
        ? {
            wrong: "She didn't went to the market.",
            right: "She didn't go to the market.",
            why: 'Penanda lampau sudah diwakili oleh didn’t, sehingga kata kerja wajib kembali ke V1 (go).',
          }
        : safeNum === 16
        ? {
            wrong: 'He studyed English last night.',
            right: 'He studied English last night.',
            why: 'Huruf sebelum y adalah konsonan (d), sehingga y berubah menjadi i sebelum ditambah -ed.',
          }
        : {
            wrong: 'We buyed fresh fruit yesterday.',
            right: 'We bought fresh fruit yesterday.',
            why: 'Buy adalah irregular verb; bentuk keduanya adalah bought.',
          };

    formulaRows = [
      {
        subject: 'Semua Subjek (Positif)',
        verbForm: safeNum === 16 ? 'V1 + ed / d / ied' : 'Irregular V2',
        example: safeNum === 16 ? 'She studied English last night.' : 'They went to the market yesterday.',
        meaningId: 'Kejadian tuntas di masa lalu',
      },
      {
        subject: 'Semua Subjek (Negatif)',
        verbForm: "did not (didn't) + V1",
        example: "They didn't go to the market yesterday.",
        meaningId: 'Kembali ke V1 murni',
      },
      {
        subject: 'Semua Subjek (Tanya)',
        verbForm: 'Did + Subjek + V1?',
        example: 'Did they go to the market yesterday?',
        meaningId: 'Did di depan + V1 murni',
      },
    ];

    motionSpec =
      isNeg || isQ
        ? {
            mode: isQ ? 'swap' : 'morph',
            badge: isQ ? 'Animasi Tanya Did + V1 2D' : 'Animasi Negatif Didn’t + V1 2D',
            captionId: 'Saat Did / Didn’t masuk, bentuk V2 otomatis kembali menjadi V1 dasar!',
            beforeLabel: 'Positif Lampau (V2)',
            afterLabel: isQ ? 'Tanya Lampau (Did + V1)' : 'Negatif Lampau (Didn’t + V1)',
            beforeTokens: [
              { text: 'She', tone: 'subject' },
              { text: 'went', role: 'V2 Lampau', tone: 'verb' },
              { text: 'to the market.', tone: 'noun' },
            ],
            afterTokens: isQ
              ? [
                  { text: 'Did', role: ' Lampau', tone: 'highlight' },
                  { text: 'she', tone: 'subject' },
                  { text: 'go', role: 'Kembali V1!', tone: 'verb' },
                  { text: 'to the market?', tone: 'noun' },
                ]
              : [
                  { text: 'She', tone: 'subject' },
                  { text: "didn't", role: 'Negatif Lampau', tone: 'neg' },
                  { text: 'go', role: 'Kembali V1!', tone: 'highlight' },
                  { text: 'to the market.', tone: 'noun' },
                ],
            audioSentence: isQ
              ? 'Did she go to the market yesterday?'
              : "She didn't go to the market yesterday.",
          }
        : {
            mode: 'morph',
            badge: 'Transformasi V1 → V2 (Simple Past)',
            captionId: 'Ubah kata kerja dasar menjadi bentuk kedua (V2) untuk kejadian kemarin.',
            beforeLabel: 'Sekarang (V1)',
            afterLabel: 'Kemarin (V2)',
            beforeTokens: [
              { text: 'They', tone: 'subject' },
              { text: verbs[0].v1, role: 'V1 Dasar', tone: 'verb' },
              { text: verbs[0].objEn, tone: 'noun' },
            ],
            afterTokens: [
              { text: 'They', tone: 'subject' },
              { text: verbs[0].v2, role: 'V2 Lampau', tone: 'highlight' },
              { text: `${verbs[0].objEn} yesterday.`, tone: 'noun' },
            ],
            audioSentence: `They ${verbs[0].v2} ${verbs[0].objEn} yesterday.`,
          };

    const timeTags = ['yesterday', 'last night', 'two days ago', 'this morning'];
    for (let i = 0; i < 10; i += 1) {
      const sub = subjects[i % subjects.length];
      const v = verbs[i % verbs.length];
      const tTag = timeTags[i % timeTags.length];
      const target = isQ
        ? `Did ${sub.pron} ${v.v1} ${v.objEn} ${tTag}?`
        : isNeg
        ? `${sub.cap} didn't ${v.v1} ${v.objEn} ${tTag}.`
        : `${sub.cap} ${v.v2} ${v.objEn} ${tTag}.`;

      sentenceBuilders.push({
        id: `ch${safeNum}-sb-${extraSeed}-${i}`,
        instructionId: isQ
          ? 'Susun menjadi pertanyaan masa lalu (Did + S + V1):'
          : isNeg
          ? 'Susun menjadi kalimat negatif masa lalu (didn’t + V1):'
          : `Ubah & susun menjadi kalimat lampau (${v.v1} → ?):`,
        sourcePrompt: `${sub.id} — ${v.meaningId} ${v.objId} (${tTag})`,
        targetSentence: target,
        acceptedVariants: isNeg
          ? [target, `${sub.cap} did not ${v.v1} ${v.objEn} ${tTag}.`]
          : [target],
        wordChips: makeChipsFromSentence(
          target,
          isNeg || isQ ? [v.v2] : [v.v1],
          safeNum * 100 + extraSeed * 10 + i
        ),
        explanationId:
          isNeg || isQ
            ? `Setelah Did / didn't, gunakan V1 murni "${v.v1}" (bukan "${v.v2}").`
            : `Bentuk lampau (V2) dari "${v.v1}" adalah "${v.v2}".`,
      });
    }

    for (let i = 0; i < 16; i += 1) {
      const sub = subjects[(i + 3) % subjects.length];
      const v = verbs[i % verbs.length];
      const tTag = timeTags[(i + 1) % timeTags.length];

      if (isQ) {
        const ans = `Did ${sub.pron} ${v.v1}`;
        speedDrills.push({
          id: `ch${safeNum}-sd-${extraSeed}-${i}`,
          prompt: `___ ${v.objEn} ${tTag}?`,
          options: uniqueOptions(
            ans,
            [`Did ${sub.pron} ${v.v2}`, `Do ${sub.pron} ${v.v1}`, `Was ${sub.pron} ${v.v1}`],
            safeNum * 200 + extraSeed * 20 + i
          ),
          correctAnswer: ans,
          explanationId: `Gunakan "Did + ${sub.pron} + ${v.v1}" (V1 murni) untuk bertanya kejadian masa lalu.`,
        });
      } else if (isNeg) {
        const ans = `didn't ${v.v1}`;
        speedDrills.push({
          id: `ch${safeNum}-sd-${extraSeed}-${i}`,
          prompt: `${sub.cap} ___ ${v.objEn} ${tTag}.`,
          options: uniqueOptions(
            ans,
            [`didn't ${v.v2}`, `don't ${v.v1}`, `wasn't ${v.v1}`],
            safeNum * 200 + extraSeed * 20 + i
          ),
          correctAnswer: ans,
          explanationId: `Setelah "didn't", kata kerja wajib kembali ke V1 "${v.v1}".`,
        });
      } else {
        speedDrills.push({
          id: `ch${safeNum}-sd-${extraSeed}-${i}`,
          prompt: `${sub.cap} ___ ${v.objEn} ${tTag}. (${v.v1})`,
          options: uniqueOptions(
            v.v2,
            [v.v1, v.v3s, v.regular ? `${v.v1}d` : `${v.v1}ed`, v.ving],
            safeNum * 200 + extraSeed * 20 + i
          ),
          correctAnswer: v.v2,
          explanationId: `Penanda waktu "${tTag}" menuntut V2 dari "${v.v1}", yaitu "${v.v2}".`,
        });
      }
    }
  } else if (safeNum === 22 || safeNum === 29 || safeNum === 36 || safeNum === 43) {
    // Prepositions (22: in/on, 29: to/at, 36: from/of) & Articles (43: a/an)
    const pool =
      safeNum === 22
        ? seededShuffle(IN_ON_ITEMS, safeNum + extraSeed * 17)
        : safeNum === 29
        ? seededShuffle(TO_AT_ITEMS, safeNum + extraSeed * 17)
        : safeNum === 36
        ? seededShuffle(FROM_OF_ITEMS, safeNum + extraSeed * 17)
        : seededShuffle(ARTICLE_A_AN_ITEMS, safeNum + extraSeed * 17);

    summaryId =
      safeNum === 22
        ? 'Gunakan **in** untuk ruang tertutup, kota/negara, bulan, tahun, musim, dan bagian hari (*in the morning*). Gunakan **on** untuk permukaan, lantai gedung, nama hari, tanggal, serta alat komunikasi/transportasi besar (*on the phone, on the bus*).'
        : safeNum === 29
        ? 'Gunakan **to** untuk pergerakan menuju tujuan atau penerima (*go to, give to, listen to*). Gunakan **at** untuk titik lokasi tempat seseorang sudah berada (*at home, at work, at the gate*), jam spesifik (*at 7:30*), serta *look at*.'
        : safeNum === 36
        ? 'Gunakan **from** untuk asal, sumber, jarak, dan rentang awal (*from Jakarta, from 9 to 5, borrow from*). Gunakan **of** untuk takaran/isi (*a cup of*), bagian kepemilikan benda (*the roof of the house*), dan pasangan sifat (*proud of, tired of*).'
        : 'Pemilihan **a** atau **an** ditentukan 100% oleh **BUNYI AWAL saat diucapkan**, bukan huruf pertamanya! Bunyi konsonan memakai **a** (*a university /juː/*), sedangkan bunyi vokal memakai **an** (*an hour /aʊ/*).';

    coreRulesId =
      safeNum === 22
        ? [
            '**IN** Waktu: bulan (*in October*), tahun (*in 2025*), musim, *in the morning/afternoon/evening*.',
            '**ON** Waktu: hari (*on Monday*), tanggal (*on July 17th*), *on the weekend*.',
            '**IN** Ruang tertutup (*in my pocket*) vs **ON** Permukaan/Lantai (*on the wall, on the second floor*).',
          ]
        : safeNum === 29
        ? [
            '**TO** = ada perpindahan arah (*walk to the station, send to her*).',
            '**AT** = titik diam & waktu jam (*at home, at work, at night, at seven thirty*).',
            'Waspadai pasangan wajib: **listen to** tetapi **look at**!',
          ]
        : safeNum === 36
        ? [
            '**FROM** = titik asal atau rentang (*from Monday to Friday, ten minutes from here*).',
            '**OF** = isi wadah & bagian benda (*a glass of water, the ending of the movie*).',
            'Pasangan tetap: **afraid of, proud of, tired of**.',
          ]
        : [
            'Huruf **h bisu** berbunyi vokal → pakai **an**: *an hour, an honest answer, an honor*.',
            'Huruf **u / eu** yang berbunyi **/juː/** (konsonan y) → pakai **a**: *a university, a uniform, a European city*.',
            'Kata **one** diawali bunyi **/w/** → pakai **a**: *a one-way street*.',
          ];

    indonesianPitfall =
      safeNum === 22
        ? { wrong: 'We have a meeting in Monday.', right: 'We have a meeting on Monday.', why: 'Nama hari selalu memakai on, bukan in.' }
        : safeNum === 29
        ? { wrong: 'I arrived to the airport early.', right: 'I arrived at the airport early.', why: 'Arrive berpasangan dengan at (gedung/titik) atau in (kota), tidak pernah arrive to.' }
        : safeNum === 36
        ? { wrong: 'She is proud from her team.', right: 'She is proud of her team.', why: 'Kata sifat proud selalu berpasangan dengan of (proud of).' }
        : { wrong: 'She studies at an university.', right: 'She studies at a university.', why: 'University diucapkan /juːnɪˈvɜːrsəti/ (diawali bunyi konsonan y), jadi wajib memakai a.' };

    const firstTwo = pool.slice(0, 3);
    formulaRows = firstTwo.map((it) => {
      const keyWord = 'prep' in it ? it.prep : it.art;
      return {
        subject: keyWord.toUpperCase(),
        verbForm: `${keyWord} + ${it.phrase}`,
        example: it.sentence.replace('___', keyWord),
        meaningId: it.id,
      };
    });

    motionSpec = {
      mode: 'compare',
      badge: `Perbandingan Tajam ${safeNum === 43 ? 'A vs AN' : meta.titleEn} 2D`,
      captionId: indonesianPitfall.why,
      beforeLabel: 'Jebakan Umum',
      afterLabel: 'Pilihan Tepat',
      beforeTokens: indonesianPitfall.wrong.split(/\s+/).map((w) => ({
        text: w,
        tone: ['in', 'to', 'from', 'an'].includes(w.toLowerCase()) ? 'wrong' : 'subject',
      })),
      afterTokens: indonesianPitfall.right.split(/\s+/).map((w) => ({
        text: w,
        tone: ['on', 'at', 'of', 'a'].includes(w.toLowerCase()) ? 'highlight' : 'subject',
      })),
      audioSentence: indonesianPitfall.right,
    };

    for (let i = 0; i < 10; i += 1) {
      const item = pool[i % pool.length];
      const keyWord = 'prep' in item ? item.prep : item.art;
      const wrongWord =
        safeNum === 22
          ? keyWord === 'in'
            ? 'on'
            : 'in'
          : safeNum === 29
          ? keyWord === 'to'
            ? 'at'
            : 'to'
          : safeNum === 36
          ? keyWord === 'from'
            ? 'of'
            : 'from'
          : keyWord === 'a'
          ? 'an'
          : 'a';
      const target = item.sentence.replace('___', keyWord);
      sentenceBuilders.push({
        id: `ch${safeNum}-sb-${extraSeed}-${i}`,
        instructionId: 'Susun kata-kata berikut dengan kata depan / artikel yang tepat:',
        sourcePrompt: `Petunjuk makna: ${item.id}`,
        targetSentence: target,
        acceptedVariants: [target],
        wordChips: makeChipsFromSentence(target, [wrongWord], safeNum * 100 + extraSeed * 10 + i),
        explanationId: item.id,
      });
    }

    for (let i = 0; i < 16; i += 1) {
      const item = pool[i % pool.length];
      const keyWord = 'prep' in item ? item.prep : item.art;
      const distractors =
        safeNum === 43 ? ['a', 'an', 'the', 'one'] : ['in', 'on', 'at', 'to', 'from', 'of'];
      speedDrills.push({
        id: `ch${safeNum}-sd-${extraSeed}-${i}`,
        prompt: item.sentence,
        options: uniqueOptions(keyWord, distractors, safeNum * 200 + extraSeed * 20 + i),
        correctAnswer: keyWord,
        explanationId: item.id,
      });
    }
  } else if (safeNum >= 23 && safeNum <= 28) {
    // There is / There are (Present 23-25, Past 26-28)
    const isPast = safeNum >= 26;
    const isNeg = safeNum === 24 || safeNum === 27;
    const isQ = safeNum === 25 || safeNum === 28;
    const items = seededShuffle(THERE_IS_ARE_NOUNS, safeNum * 11 + extraSeed * 19);

    summaryId = isPast
      ? 'Gunakan **There was** untuk satu benda tunggal di masa lalu, dan **There were** untuk benda jamak di masa lalu.'
      : 'Untuk menyatakan "Ada", lihat kata benda tepat setelahnya: gunakan **There is** jika bendanya tunggal, dan **There are** jika bendanya jamak!';

    coreRulesId = [
      isPast
        ? 'Tunggal: **There was** / **There wasn’t** / **Was there...?**'
        : 'Tunggal: **There is** / **There isn’t** / **Is there...?**',
      isPast
        ? 'Jamak: **There were** / **There weren’t** / **Were there...?**'
        : 'Jamak: **There are** / **There aren’t** / **Are there...?**',
      'Jangan pakai *have/has* di awal kalimat untuk menerjemahkan kata "Ada"!',
    ];

    indonesianPitfall = {
      wrong: 'Have two banks on this street.',
      right: isPast ? 'There were two banks on this street.' : 'There are two banks on this street.',
      why: 'Kata "Ada" dalam Bahasa Inggris dinyatakan dengan There is/are/was/were, bukan Have.',
    };

    formulaRows = [
      {
        subject: 'Benda Tunggal',
        verbForm: isPast ? (isQ ? 'Was there...?' : isNeg ? "There wasn't" : 'There was') : isQ ? 'Is there...?' : isNeg ? "There isn't" : 'There is',
        example: isPast ? 'There was a message for you.' : 'There is a pharmacy near my house.',
        meaningId: 'Diikuti a / an + benda tunggal',
      },
      {
        subject: 'Benda Jamak',
        verbForm: isPast ? (isQ ? 'Were there...?' : isNeg ? "There weren't" : 'There were') : isQ ? 'Are there...?' : isNeg ? "There aren't" : 'There are',
        example: isPast ? 'There were three chairs in the room.' : 'There are three chairs in the room.',
        meaningId: 'Diikuti benda jamak (-s)',
      },
    ];

    motionSpec = isQ
      ? {
          mode: 'swap',
          badge: 'Animasi Tanya Keberadaan 2D',
          captionId: 'Tukar posisi Is/Are/Was/Were ke depan kata there.',
          beforeLabel: 'Pernyataan',
          afterLabel: 'Kalimat Tanya',
          beforeTokens: [
            { text: 'There', tone: 'subject' },
            { text: isPast ? 'were' : 'are', tone: 'aux' },
            { text: 'enough chairs.', tone: 'noun' },
          ],
          afterTokens: [
            { text: isPast ? 'Were' : 'Are', tone: 'highlight' },
            { text: 'there', tone: 'subject' },
            { text: 'enough chairs?', tone: 'noun' },
          ],
          audioSentence: isPast ? 'Were there enough chairs?' : 'Are there enough chairs?',
        }
      : {
          mode: 'compare',
          badge: 'Tunggal vs Jamak (There Is/Are) 2D',
          captionId: 'Cocokkan kata bantu dengan jumlah kata benda sesudahnya.',
          beforeLabel: 'Satu Benda (Tunggal)',
          afterLabel: 'Banyak Benda (Jamak)',
          beforeTokens: [
            { text: 'There', tone: 'subject' },
            { text: isPast ? (isNeg ? "wasn't" : 'was') : isNeg ? "isn't" : 'is', tone: 'aux' },
            { text: 'a pharmacy.', tone: 'noun' },
          ],
          afterTokens: [
            { text: 'There', tone: 'subject' },
            { text: isPast ? (isNeg ? "weren't" : 'were') : isNeg ? "aren't" : 'are', tone: 'highlight' },
            { text: isNeg ? 'any pharmacies.' : 'two pharmacies.', tone: 'noun' },
          ],
          audioSentence: isPast ? 'There were two banks on this street.' : 'There are two banks on this street.',
        };

    for (let i = 0; i < 10; i += 1) {
      const it = items[i % items.length];
      const head = isQ
        ? isPast
          ? it.isPlural
            ? 'Were there'
            : 'Was there'
          : it.isPlural
          ? 'Are there'
          : 'Is there'
        : isNeg
        ? isPast
          ? it.isPlural
            ? "There weren't"
            : "There wasn't"
          : it.isPlural
          ? "There aren't"
          : "There isn't"
        : isPast
        ? it.isPlural
          ? 'There were'
          : 'There was'
        : it.isPlural
        ? 'There are'
        : 'There is';

      const body = isQ ? it.nounQ : isNeg ? it.nounNeg : it.nounAff;
      const tailTime = isPast ? ' yesterday' : '';
      const target = `${head} ${body}${tailTime}${isQ ? '?' : '.'}`;

      sentenceBuilders.push({
        id: `ch${safeNum}-sb-${extraSeed}-${i}`,
        instructionId: 'Susun kalimat keberadaan (There ...) berikut dengan tepat:',
        sourcePrompt: `${it.id}${isPast ? ' (masa lalu)' : ''}`,
        targetSentence: target,
        acceptedVariants: [target],
        wordChips: makeChipsFromSentence(
          target,
          [it.isPlural ? (isPast ? 'was' : 'is') : isPast ? 'were' : 'are'],
          safeNum * 100 + extraSeed * 10 + i
        ),
        explanationId: `Kata benda "${body}" bersifat ${it.isPlural ? 'jamak' : 'tunggal'}, sehingga memakai "${head}".`,
      });
    }

    for (let i = 0; i < 16; i += 1) {
      const it = items[(i + 2) % items.length];
      const ans = isQ
        ? isPast
          ? it.isPlural
            ? 'Were there'
            : 'Was there'
          : it.isPlural
          ? 'Are there'
          : 'Is there'
        : isNeg
        ? isPast
          ? it.isPlural
            ? "There weren't"
            : "There wasn't"
          : it.isPlural
          ? "There aren't"
          : "There isn't"
        : isPast
        ? it.isPlural
          ? 'There were'
          : 'There was'
        : it.isPlural
        ? 'There are'
        : 'There is';

      const body = isQ ? it.nounQ : isNeg ? it.nounNeg : it.nounAff;
      speedDrills.push({
        id: `ch${safeNum}-sd-${extraSeed}-${i}`,
        prompt: `___ ${body}${isPast ? ' last week' : ''}${isQ ? '?' : '.'}`,
        options: uniqueOptions(
          ans,
          isQ
            ? isPast
              ? ['Was there', 'Were there', 'Did there', 'Are there']
              : ['Is there', 'Are there', 'Do there', 'Have there']
            : isNeg
            ? isPast
              ? ["There wasn't", "There weren't", "There didn't", "It wasn't"]
              : ["There isn't", "There aren't", "There don't", "Have no"]
            : isPast
            ? ['There was', 'There were', 'There is', 'Had']
            : ['There is', 'There are', 'Have', 'It has'],
          safeNum * 200 + extraSeed * 20 + i
        ),
        correctAnswer: ans,
        explanationId: `Karena diikuti "${body}" (${it.isPlural ? 'jamak' : 'tunggal'}), pasangan yang benar adalah "${ans}".`,
      });
    }
  } else if (safeNum >= 30 && safeNum <= 35) {
    // Progressive / Continuous (Present 30-32, Past 33-35)
    const isPast = safeNum >= 33;
    const isNeg = safeNum === 31 || safeNum === 34;
    const isQ = safeNum === 32 || safeNum === 35;

    summaryId = isPast
      ? 'Gunakan **Past Continuous (was / were + V-ing)** untuk aktivitas yang **sedang berlangsung** pada titik waktu tertentu di masa lalu (misalnya ketika telepon berbunyi).'
      : 'Gunakan **Present Continuous (am / is / are + V-ing)** untuk aksi yang **sedang berlangsung detik ini**. Jangan pernah memakai *V-ing* sendirian tanpa *To Be*!';

    coreRulesId = [
      isPast ? 'Rumus: **Subjek + was / were + V-ing**.' : 'Rumus: **Subjek + am / is / are + V-ing**.',
      'Akhiran *-e* bisu dihilangkan sebelum *-ing* (*write → writing, make → making*).',
      isQ
        ? 'Kalimat tanya cukup memindahkan **Am/Is/Are** atau **Was/Were** ke depan subjek.'
        : 'Negatif cukup menyisipkan **not** setelah To Be (*isn’t working, weren’t sleeping*).',
    ];

    indonesianPitfall = {
      wrong: 'She working right now.',
      right: isPast ? 'She was working at eight last night.' : 'She is working right now.',
      why: 'V-ing tidak boleh berdiri sendiri sebagai predikat tanpa To Be (am/is/are/was/were).',
    };

    formulaRows = [
      {
        subject: 'I',
        verbForm: isPast ? 'was + V-ing' : 'am + V-ing',
        example: isPast ? 'I was reading when you called.' : 'I am reading right now.',
        meaningId: 'Sedang berlangsung',
      },
      {
        subject: 'He / She / It',
        verbForm: isPast ? 'was / wasn’t + V-ing' : 'is / isn’t + V-ing',
        example: isPast ? 'She was cooking dinner.' : 'She is cooking dinner.',
        meaningId: 'Tunggal orang ketiga',
      },
      {
        subject: 'You / We / They',
        verbForm: isPast ? 'were / weren’t + V-ing' : 'are / aren’t + V-ing',
        example: isPast ? 'They were waiting outside.' : 'They are waiting outside.',
        meaningId: 'Subjek jamak & you',
      },
    ];

    motionSpec = isQ
      ? {
          mode: 'swap',
          badge: 'Animasi Tanya Continuous 2D',
          captionId: 'Pindahkan To Be ke depan subjek, sedangkan V-ing tetap di tempatnya.',
          beforeLabel: 'Pernyataan Continuous',
          afterLabel: 'Kalimat Tanya Continuous',
          beforeTokens: [
            { text: 'Bagas', tone: 'subject' },
            { text: isPast ? 'was' : 'is', tone: 'aux' },
            { text: 'driving', tone: 'verb' },
            { text: 'now.', tone: 'noun' },
          ],
          afterTokens: [
            { text: isPast ? 'Was' : 'Is', tone: 'highlight' },
            { text: 'Bagas', tone: 'subject' },
            { text: 'driving', tone: 'verb' },
            { text: isPast ? 'then?' : 'now?', tone: 'noun' },
          ],
          audioSentence: isPast ? 'Was Bagas driving carefully?' : 'Is Bagas driving right now?',
        }
      : {
          mode: 'morph',
          badge: 'Paket Wajib Be + V-ing 2D',
          captionId: 'Rangkai To Be + Kata Kerja -ing untuk aksi yang sedang berjalan.',
          beforeLabel: 'Kata Kerja Dasar',
          afterLabel: 'Sedang Berlangsung (Continuous)',
          beforeTokens: [
            { text: 'Claire', tone: 'subject' },
            { text: 'write', role: 'V1', tone: 'verb' },
            { text: 'a summary.', tone: 'noun' },
          ],
          afterTokens: [
            { text: 'Claire', tone: 'subject' },
            { text: isPast ? (isNeg ? "wasn't" : 'was') : isNeg ? "isn't" : 'is', role: 'To Be', tone: 'aux' },
            { text: 'writing', role: 'V-ing', tone: 'highlight' },
            { text: 'a summary.', tone: 'noun' },
          ],
          audioSentence: isPast
            ? 'Claire was writing a clear summary.'
            : 'Claire is writing a clear summary right now.',
        };

    const timeNow = isPast ? 'at eight last night' : 'right now';
    for (let i = 0; i < 10; i += 1) {
      const sub = subjects[i % subjects.length];
      const v = verbs[i % verbs.length];
      const be = isPast ? sub.bePast : sub.bePres;
      const negBe = isPast
        ? be === 'was'
          ? "wasn't"
          : "weren't"
        : be === 'am'
        ? 'am not'
        : be === 'is'
        ? "isn't"
        : "aren't";

      const target = isQ
        ? `${be[0].toUpperCase()}${be.slice(1)} ${sub.pron} ${v.ving} ${v.objEn} ${timeNow}?`
        : isNeg
        ? `${sub.cap} ${negBe} ${v.ving} ${v.objEn} ${timeNow}.`
        : `${sub.cap} ${be} ${v.ving} ${v.objEn} ${timeNow}.`;

      sentenceBuilders.push({
        id: `ch${safeNum}-sb-${extraSeed}-${i}`,
        instructionId: 'Susun kalimat Continuous (sedang berlangsung) berikut:',
        sourcePrompt: `${sub.id} — sedang ${v.meaningId} ${v.objId} (${timeNow})`,
        targetSentence: target,
        acceptedVariants: isNeg ? [target, `${sub.cap} ${be} not ${v.ving} ${v.objEn} ${timeNow}.`] : [target],
        wordChips: makeChipsFromSentence(target, [v.v1], safeNum * 100 + extraSeed * 10 + i),
        explanationId: `Gunakan "${be}" + "${v.ving}" untuk aktivitas yang sedang berlangsung.`,
      });
    }

    for (let i = 0; i < 16; i += 1) {
      const sub = subjects[(i + 2) % subjects.length];
      const v = verbs[(i + 1) % verbs.length];
      const be = isPast ? sub.bePast : sub.bePres;
      const negBe = isPast
        ? be === 'was'
          ? "wasn't"
          : "weren't"
        : be === 'am'
        ? 'am not'
        : be === 'is'
        ? "isn't"
        : "aren't";

      if (isQ) {
        const ans = `${be[0].toUpperCase()}${be.slice(1)} ${sub.pron} ${v.ving}`;
        speedDrills.push({
          id: `ch${safeNum}-sd-${extraSeed}-${i}`,
          prompt: `___ ${v.objEn} ${timeNow}?`,
          options: uniqueOptions(
            ans,
            [`Do ${sub.pron} ${v.ving}`, `${be[0].toUpperCase()}${be.slice(1)} ${sub.pron} ${v.v1}`, `Did ${sub.pron} ${v.ving}`],
            safeNum * 200 + extraSeed * 20 + i
          ),
          correctAnswer: ans,
          explanationId: `Kalimat tanya Continuous memerlukan "${be[0].toUpperCase()}${be.slice(1)} + ${sub.pron} + ${v.ving}".`,
        });
      } else {
        const ans = isNeg ? `${negBe} ${v.ving}` : `${be} ${v.ving}`;
        speedDrills.push({
          id: `ch${safeNum}-sd-${extraSeed}-${i}`,
          prompt: `${sub.cap} ___ ${v.objEn} ${timeNow}.`,
          options: uniqueOptions(
            ans,
            [v.ving, `${be} ${v.v1}`, isNeg ? `didn't ${v.ving}` : v.v3s],
            safeNum * 200 + extraSeed * 20 + i
          ),
          correctAnswer: ans,
          explanationId: `Paduan wajib Continuous untuk "${sub.cap}" adalah "${ans}".`,
        });
      }
    }
  } else if (safeNum >= 37 && safeNum <= 42) {
    // Future: Will (37-39) & Be Going To (40-42)
    const isGoingTo = safeNum >= 40;
    const isNeg = safeNum === 38 || safeNum === 41;
    const isQ = safeNum === 39 || safeNum === 42;

    summaryId = isGoingTo
      ? 'Gunakan **am / is / are + going to + V1** untuk rencana masa depan yang sudah diniatkan atau tanda-tandanya sudah terlihat jelas.'
      : 'Gunakan **will + V1 dasar** untuk keputusan spontan, janji, tawaran bantuan, dan prediksi masa depan. Bentuk **will / won’t** berlaku sama untuk semua subjek!';

    coreRulesId = isGoingTo
      ? [
          'Jangan lupakan **am / is / are** sebelum *going to*!',
          'Setelah *going to*, kata kerja wajib **V1 dasar** (*going to study*, bukan *going to studying*).',
          isQ ? 'Pindahkan **Am / Is / Are** ke paling depan untuk bertanya.' : 'Negatif: **am not / isn’t / aren’t going to + V1**.',
        ]
      : [
          '**Will + V1 murni** untuk semua subjek (tanpa *to*, tanpa *-s*, tanpa *-ing*).',
          'Singkatan positif: **I’ll, you’ll, he’ll, she’ll, we’ll, they’ll**.',
          'Singkatan negatif: **will not → won’t**.',
        ];

    indonesianPitfall = isGoingTo
      ? {
          wrong: 'I going to call the clinic tomorrow.',
          right: 'I am going to call the clinic tomorrow.',
          why: 'Frasa be going to wajib menyertakan To Be (am/is/are) sesuai subjeknya.',
        }
      : {
          wrong: 'She will calls you tonight.',
          right: 'She will call you tonight.',
          why: 'Setelah modal will / won’t, kata kerja selalu V1 murni tanpa akhiran -s.',
        };

    formulaRows = isGoingTo
      ? [
          { subject: 'I', verbForm: 'am (not) going to + V1', example: 'I am going to visit my grandparents.', meaningId: 'Rencana subjek I' },
          { subject: 'He / She / It', verbForm: 'is / isn’t going to + V1', example: 'She is going to try a new recipe.', meaningId: 'Rencana tunggal' },
          { subject: 'You / We / They', verbForm: 'are / aren’t going to + V1', example: 'Are they going to take the train?', meaningId: 'Rencana jamak' },
        ]
      : [
          { subject: 'Positif', verbForm: "will ('ll) + V1", example: 'They will arrive at six.', meaningId: 'Semua subjek sama' },
          { subject: 'Negatif', verbForm: "will not (won't) + V1", example: "It won't take long.", meaningId: 'Singkatan won’t' },
          { subject: 'Tanya', verbForm: 'Will + Subjek + V1?', example: 'Will you join us tomorrow?', meaningId: 'Will di depan subjek' },
        ];

    motionSpec = isQ
      ? {
          mode: 'swap',
          badge: 'Animasi Kalimat Tanya Masa Depan 2D',
          captionId: isGoingTo
            ? 'Pindahkan Am/Is/Are ke depan subjek sebelum going to.'
            : 'Pindahkan Will ke depan subjek untuk bertanya.',
          beforeLabel: 'Pernyataan',
          afterLabel: 'Pertanyaan',
          beforeTokens: isGoingTo
            ? [
                { text: 'She', tone: 'subject' },
                { text: 'is', tone: 'aux' },
                { text: 'going to travel.', tone: 'verb' },
              ]
            : [
                { text: 'They', tone: 'subject' },
                { text: 'will', tone: 'aux' },
                { text: 'arrive early.', tone: 'verb' },
              ],
          afterTokens: isGoingTo
            ? [
                { text: 'Is', tone: 'highlight' },
                { text: 'she', tone: 'subject' },
                { text: 'going to travel?', tone: 'verb' },
              ]
            : [
                { text: 'Will', tone: 'highlight' },
                { text: 'they', tone: 'subject' },
                { text: 'arrive early?', tone: 'verb' },
              ],
          audioSentence: isGoingTo ? 'Is she going to travel tomorrow?' : 'Will they arrive early tomorrow?',
        }
      : {
          mode: 'merge',
          badge: isNeg ? 'Animasi Negatif Masa Depan 2D' : 'Animasi Rencana Masa Depan 2D',
          captionId: isGoingTo
            ? 'Rangkai To Be + going to + V1 untuk niat yang sudah direncanakan.'
            : 'Gabungkan will not menjadi won’t (atau will + V1 murni).',
          beforeLabel: 'Komponen Dasar',
          afterLabel: 'Kalimat Utuh',
          beforeTokens: isGoingTo
            ? [
                { text: 'We', tone: 'subject' },
                { text: isNeg ? 'are + not' : 'are', tone: 'aux' },
                { text: 'going to + open', tone: 'verb' },
              ]
            : [
                { text: 'He', tone: 'subject' },
                { text: isNeg ? 'will + not' : 'will', tone: 'aux' },
                { text: 'forget.', tone: 'verb' },
              ],
          afterTokens: isGoingTo
            ? [
                { text: 'We', tone: 'subject' },
                { text: isNeg ? "aren't going to" : 'are going to', tone: 'highlight' },
                { text: 'open the shop.', tone: 'noun' },
              ]
            : [
                { text: 'He', tone: 'subject' },
                { text: isNeg ? "won't" : 'will', tone: 'highlight' },
                { text: 'forget.', tone: 'verb' },
              ],
          audioSentence: isGoingTo
            ? "We aren't going to miss the train."
            : "He won't forget the password.",
        };

    for (let i = 0; i < 10; i += 1) {
      const sub = subjects[i % subjects.length];
      const v = verbs[i % verbs.length];
      const be = sub.bePres;
      const negBe = be === 'am' ? 'am not' : be === 'is' ? "isn't" : "aren't";

      const target = isGoingTo
        ? isQ
          ? `${be[0].toUpperCase()}${be.slice(1)} ${sub.pron} going to ${v.v1} ${v.objEn} tomorrow?`
          : isNeg
          ? `${sub.cap} ${negBe} going to ${v.v1} ${v.objEn} tomorrow.`
          : `${sub.cap} ${be} going to ${v.v1} ${v.objEn} tomorrow.`
        : isQ
        ? `Will ${sub.pron} ${v.v1} ${v.objEn} tomorrow?`
        : isNeg
        ? `${sub.cap} won't ${v.v1} ${v.objEn} tomorrow.`
        : `${sub.cap} will ${v.v1} ${v.objEn} tomorrow.`;

      sentenceBuilders.push({
        id: `ch${safeNum}-sb-${extraSeed}-${i}`,
        instructionId: 'Susun kalimat masa depan berikut secara utuh:',
        sourcePrompt: `${sub.id} — akan ${v.meaningId} ${v.objId} besok`,
        targetSentence: target,
        acceptedVariants:
          !isGoingTo && isNeg
            ? [target, `${sub.cap} will not ${v.v1} ${v.objEn} tomorrow.`]
            : [target],
        wordChips: makeChipsFromSentence(target, [v.v3s], safeNum * 100 + extraSeed * 10 + i),
        explanationId: isGoingTo
          ? `Gunakan "${be} going to ${v.v1}" untuk subjek "${sub.cap}".`
          : `Setelah will / won't, selalu gunakan kata kerja dasar "${v.v1}".`,
      });
    }

    for (let i = 0; i < 16; i += 1) {
      const sub = subjects[(i + 1) % subjects.length];
      const v = verbs[(i + 3) % verbs.length];
      const be = sub.bePres;
      const negBe = be === 'am' ? 'am not' : be === 'is' ? "isn't" : "aren't";

      const ans = isGoingTo
        ? isQ
          ? `${be[0].toUpperCase()}${be.slice(1)} ${sub.pron} going to ${v.v1}`
          : isNeg
          ? `${negBe} going to ${v.v1}`
          : `${be} going to ${v.v1}`
        : isQ
        ? `Will ${sub.pron} ${v.v1}`
        : isNeg
        ? `won't ${v.v1}`
        : `will ${v.v1}`;

      speedDrills.push({
        id: `ch${safeNum}-sd-${extraSeed}-${i}`,
        prompt: isQ ? `___ ${v.objEn} next week?` : `${sub.cap} ___ ${v.objEn} next week.`,
        options: uniqueOptions(
          ans,
          isGoingTo
            ? [`going to ${v.v1}`, `${be} going to ${v.ving}`, `will going to ${v.v1}`]
            : [`will ${v.v3s}`, `will to ${v.v1}`, `won't ${v.v2}`],
          safeNum * 200 + extraSeed * 20 + i
        ),
        correctAnswer: ans,
        explanationId: `Pola masa depan yang benar di bab ini adalah "${ans}".`,
      });
    }
  } else if (safeNum >= 44 && safeNum <= 53) {
    // Modul 7 & 8: V3 Table (44), Present Perfect (45-47), Past Perfect (48-50), Future Perfect (51-53)
    const isTable = safeNum === 44;
    const isPresPerf = safeNum >= 45 && safeNum <= 47;
    const isPastPerf = safeNum >= 48 && safeNum <= 50;
    const isNeg = safeNum === 46 || safeNum === 49 || safeNum === 52;
    const isQ = safeNum === 47 || safeNum === 50 || safeNum === 53;

    summaryId = isTable
      ? 'Sebelum masuk ke keluarga **Perfect Tense**, kuasai bentuk ketiga (**Past Participle / V3**) dari kata kerja tak beraturan: *write → wrote → written, speak → spoke → spoken, eat → ate → eaten*.'
      : isPresPerf
      ? 'Gunakan **Present Perfect (have / has + V3)** untuk pengalaman hidup atau kejadian yang sudah selesai dan dampaknya masih relevan saat ini (*already, just, yet, ever*).'
      : isPastPerf
      ? 'Gunakan **Past Perfect (had + V3)** untuk menandai kejadian mana yang **lebih dulu tuntas** sebelum kejadian lampau lainnya terjadi.'
      : 'Gunakan **Future Perfect (will have + V3)** untuk menyatakan target yang **akan sudah selesai** menjelang batas waktu tertentu di masa depan (*by tomorrow, by Friday*).';

    coreRulesId = [
      'Keluarga **Perfect** wajib selalu memakai **V3 (Past Participle)**—jangan tertukar dengan V2 (*written*, bukan *wrote*)!',
      isPresPerf
        ? '**I/You/We/They have (haven’t) + V3**, sedangkan **He/She/It has (hasn’t) + V3**.'
        : isPastPerf
        ? 'Semua subjek memakai **had (hadn’t) + V3**.'
        : 'Semua subjek memakai **will have (won’t have) + V3** (bukan *will has*!).',
      isQ
        ? 'Kalimat tanya memindahkan kata bantu pertama (**Have / Has / Had / Will**) ke depan subjek.'
        : 'Hafalkan irama tiga serangkai V1 – V2 – V3 agar otomatis saat berbicara.',
    ];

    indonesianPitfall = isPresPerf
      ? {
          wrong: 'She has wrote the summary.',
          right: 'She has written the summary.',
          why: 'Setelah have/has wajib menggunakan V3 (written), bukan V2 (wrote).',
        }
      : isPastPerf
      ? {
          wrong: 'They had went home before rain started.',
          right: 'They had gone home before rain started.',
          why: 'Setelah had wajib memakai V3 dari go, yaitu gone (bukan went).',
        }
      : {
          wrong: 'She will has finished by noon.',
          right: 'She will have finished by noon.',
          why: 'Setelah modal will, kata bantu selalu have murni (will have + V3), tidak pernah will has.',
        };

    formulaRows = [
      {
        subject: 'Present Perfect',
        verbForm: 'have / has + V3',
        example: 'She has already written the summary.',
        meaningId: 'Sudah selesai / pengalaman',
      },
      {
        subject: 'Past Perfect',
        verbForm: 'had + V3',
        example: 'They had left before seven.',
        meaningId: 'Selesai sebelum kejadian lampau lain',
      },
      {
        subject: 'Future Perfect',
        verbForm: 'will have + V3',
        example: 'By Friday, he will have sent the package.',
        meaningId: 'Akan sudah tuntas menjelang waktu tertentu',
      },
    ];

    motionSpec = {
      mode: isQ ? 'swap' : 'morph',
      badge: isTable ? 'Rantai V1 → V2 → V3 Interaktif 2D' : ' Transformasi Perfect (Aux + V3) 2D',
      captionId: 'Pastikan kata kerja berubah ke bentuk ketiga (V3) saat bertemu have / has / had.',
      beforeLabel: 'V1 & V2',
      afterLabel: 'Bentuk Perfect (Aux + V3)',
      beforeTokens: [
        { text: verbs[0].v1, role: 'V1 Dasar', tone: 'subject' },
        { text: verbs[0].v2, role: 'V2 Lampau', tone: 'verb' },
      ],
      afterTokens: [
        { text: isPresPerf ? 'has' : isPastPerf ? 'had' : 'will have', role: 'Kata Bantu', tone: 'aux' },
        { text: verbs[0].v3, role: 'V3 Participle', tone: 'highlight' },
      ],
      audioSentence: `She has ${verbs[0].v3} ${verbs[0].objEn}.`,
    };

    for (let i = 0; i < 10; i += 1) {
      const sub = subjects[i % subjects.length];
      const v = verbs[i % verbs.length];
      const isThird = sub.havePres === 'has';

      const target =
        isTable || (isPresPerf && !isNeg && !isQ)
          ? `${sub.cap} ${sub.havePres} already ${v.v3} ${v.objEn}.`
          : isPresPerf && isNeg
          ? `${sub.cap} ${isThird ? "hasn't" : "haven't"} ${v.v3} ${v.objEn} yet.`
          : isPresPerf && isQ
          ? `${isThird ? 'Has' : 'Have'} ${sub.pron} ${v.v3} ${v.objEn} yet?`
          : isPastPerf && !isNeg && !isQ
          ? `${sub.cap} had ${v.v3} ${v.objEn} before noon.`
          : isPastPerf && isNeg
          ? `${sub.cap} hadn't ${v.v3} ${v.objEn} before noon.`
          : isPastPerf && isQ
          ? `Had ${sub.pron} ${v.v3} ${v.objEn} before noon?`
          : !isNeg && !isQ
          ? `By Friday, ${sub.pron} will have ${v.v3} ${v.objEn}.`
          : isNeg
          ? `By Friday, ${sub.pron} won't have ${v.v3} ${v.objEn}.`
          : `Will ${sub.pron} have ${v.v3} ${v.objEn} by Friday?`;

      sentenceBuilders.push({
        id: `ch${safeNum}-sb-${extraSeed}-${i}`,
        instructionId: `Susun kalimat Perfect dengan bentuk V3 dari "${v.v1}" yang tepat:`,
        sourcePrompt: `${sub.id} — ${v.meaningId} ${v.objId} (V3: ${v.v3})`,
        targetSentence: target,
        acceptedVariants: [target],
        wordChips: makeChipsFromSentence(
          target,
          [v.v2 === v.v3 ? v.v1 : v.v2],
          safeNum * 100 + extraSeed * 10 + i
        ),
        explanationId: `Bentuk ketiga (V3) dari "${v.v1}" adalah "${v.v3}".`,
      });
    }

    for (let i = 0; i < 16; i += 1) {
      const sub = subjects[(i + 2) % subjects.length];
      const v = verbs[i % verbs.length];
      const isThird = sub.havePres === 'has';

      if (isTable) {
        speedDrills.push({
          id: `ch44-sd-${extraSeed}-${i}`,
          prompt: `V1: ${v.v1} • V2: ${v.v2} • V3: ___`,
          options: uniqueOptions(
            v.v3,
            [v.v1, v.v2, `${v.v1}ed`, v.ving],
            4400 + extraSeed * 20 + i
          ),
          correctAnswer: v.v3,
          explanationId: `Urutan lengkapnya: ${v.v1} → ${v.v2} → ${v.v3} (${v.meaningId}).`,
        });
      } else {
        const ans = isPresPerf
          ? isQ
            ? `${isThird ? 'Has' : 'Have'} ${sub.pron} ${v.v3}`
            : isNeg
            ? `${isThird ? "hasn't" : "haven't"} ${v.v3}`
            : `${sub.havePres} ${v.v3}`
          : isPastPerf
          ? isQ
            ? `Had ${sub.pron} ${v.v3}`
            : isNeg
            ? `hadn't ${v.v3}`
            : `had ${v.v3}`
          : isQ
          ? `Will ${sub.pron} have ${v.v3}`
          : isNeg
          ? `won't have ${v.v3}`
          : `will have ${v.v3}`;

        const tail = isPresPerf ? 'already' : isPastPerf ? 'before seven' : 'by tomorrow';
        speedDrills.push({
          id: `ch${safeNum}-sd-${extraSeed}-${i}`,
          prompt: isQ
            ? `___ ${v.objEn} ${tail}? (${v.v1})`
            : `${sub.cap} ___ ${v.objEn} ${tail}. (${v.v1})`,
          options: uniqueOptions(
            ans,
            [
              ans.replace(v.v3, v.v2 === v.v3 ? v.v1 : v.v2),
              `will has ${v.v3}`,
              `${sub.havePres} ${v.v1}`,
            ],
            safeNum * 200 + extraSeed * 20 + i
          ),
          correctAnswer: ans,
          explanationId: `Gunakan rumus Perfect yang tepat dengan V3 "${v.v3}": "${ans}".`,
        });
      }
    }
  } else {
    // Modul 9: Master Reviews & Final Mastery (54-64)
    summaryId =
      safeNum === 62
        ? 'Bab ini mempertajam pembedaan kata-kata yang bunyinya mirip atau maknanya berdekatan (**their / there / they’re**, **lend / borrow**, **say / tell**, **listen / hear**, **wear / where**).'
        : safeNum === 63
        ? 'Kuasai kosakata nyata sehari-hari (pakaian, perlengkapan rumah, alam, dan hewan) di dalam kalimat lengkap agar siap dipakai berbicara maupun menulis.'
        : 'Inilah arena pembuktian penguasaan **Basic English**! Baca penanda waktunya dengan jeli (*every day, yesterday, right now, tomorrow, already, before, by Friday*), lalu pilih dan susun struktur kalimat yang 100% utuh dan akurat.';

    coreRulesId = [
      'Cek **penanda waktu** lebih dulu: *every day* (V1/-s), *yesterday* (V2), *right now* (be + V-ing), *tomorrow* (will / going to), *already/yet* (have/has + V3).',
      'Pastikan keselarasan subjek tunggal (**he/she/it → is, was, has, does**) vs jamak (**they/we/you → are, were, have, do**).',
      'Ingat urutan emas Bahasa Inggris: **Subjek + Kata Bantu/Kerja + Objek (Adjective + Noun) + Keterangan**.',
    ];

    indonesianPitfall = {
      wrong: 'Yesterday she has went to the clinic.',
      right: 'Yesterday she went to the clinic.',
      why: 'Penanda waktu spesifik lampau (yesterday) wajib memakai Simple Past murni (went), bukan Present Perfect, dan setelah has tidak pernah diikuti went.',
    };

    formulaRows = [
      { subject: 'every day / usually', verbForm: 'Simple Present (V1 / V1+s)', example: 'She washes the dishes every night.', meaningId: 'Rutinitas' },
      { subject: 'yesterday / last week', verbForm: 'Simple Past (V2 / didn’t V1)', example: 'She bought fresh fruit yesterday.', meaningId: 'Titik waktu lampau' },
      { subject: 'right now / at this moment', verbForm: 'am/is/are + V-ing', example: 'She is reading two chapters right now.', meaningId: 'Sedang terjadi' },
      { subject: 'already / yet / by Friday', verbForm: 'have/has/will have + V3', example: 'She has already finished the report.', meaningId: 'Tuntas / Perfect' },
    ];

    motionSpec = {
      mode: 'morph',
      badge: 'Radar Penanda Waktu → Tenses 2D',
      captionId: 'Lihat bagaimana kata kerja berubah mengikuti sinyal waktu di ujung kalimat.',
      beforeLabel: 'Sinyal Rutinitas (Every Day)',
      afterLabel: 'Sinyal Pengalaman (Already)',
      beforeTokens: [
        { text: 'Nadia', tone: 'subject' },
        { text: 'writes', role: 'Simple Present', tone: 'verb' },
        { text: 'a summary every week.', tone: 'noun' },
      ],
      afterTokens: [
        { text: 'Nadia', tone: 'subject' },
        { text: 'has written', role: 'Present Perfect (V3)', tone: 'highlight' },
        { text: 'the summary already.', tone: 'noun' },
      ],
      audioSentence: 'Nadia has already written a clear summary.',
    };

    if (safeNum === 62) {
      const conf = seededShuffle(CONFUSING_WORDS_BANK, safeNum + extraSeed * 13);
      for (let i = 0; i < 10; i += 1) {
        const it = conf[i % conf.length];
        const target = it.prompt.replace('___', it.answer);
        sentenceBuilders.push({
          id: `ch62-sb-${extraSeed}-${i}`,
          instructionId: 'Susun kalimat dengan memilih kata yang tepat (tanpa tertukar homofon):',
          sourcePrompt: it.why,
          targetSentence: target,
          acceptedVariants: [target],
          wordChips: makeChipsFromSentence(target, [it.wrong[0]], 6200 + extraSeed * 10 + i),
          explanationId: it.why,
        });
      }
      for (let i = 0; i < 16; i += 1) {
        const it = conf[i % conf.length];
        speedDrills.push({
          id: `ch62-sd-${extraSeed}-${i}`,
          prompt: it.prompt,
          options: uniqueOptions(it.answer, it.wrong, 6250 + extraSeed * 20 + i),
          correctAnswer: it.answer,
          explanationId: it.why,
        });
      }
    } else if (safeNum === 63) {
      const th = seededShuffle(THEMATIC_VOCAB_DRILLS, safeNum + extraSeed * 17);
      for (let i = 0; i < 10; i += 1) {
        const it = th[i % th.length];
        const target = it.prompt.replace('___', it.answer);
        sentenceBuilders.push({
          id: `ch63-sb-${extraSeed}-${i}`,
          instructionId: 'Susun kalimat kosakata tematik sehari-hari berikut:',
          sourcePrompt: it.why,
          targetSentence: target,
          acceptedVariants: [target],
          wordChips: makeChipsFromSentence(target, [it.wrong[0]], 6300 + extraSeed * 10 + i),
          explanationId: it.why,
        });
      }
      for (let i = 0; i < 16; i += 1) {
        const it = th[i % th.length];
        speedDrills.push({
          id: `ch63-sd-${extraSeed}-${i}`,
          prompt: it.prompt,
          options: uniqueOptions(it.answer, it.wrong, 6350 + extraSeed * 20 + i),
          correctAnswer: it.answer,
          explanationId: it.why,
        });
      }
    } else {
      // Mixed Tenses, 27-Form Matrix, Error Fix & Scrambled Sentences (54-61, 64)
      for (let i = 0; i < 10; i += 1) {
        const sub = subjects[i % subjects.length];
        const v = verbs[i % verbs.length];
        const mode = (i + safeNum + extraSeed) % 5;
        let target = '';
        let promptHint = '';
        let distractor = v.v1;

        if (mode === 0) {
          const vf = sub.doPres === 'does' ? v.v3s : v.v1;
          target = `${sub.cap} ${vf} ${v.objEn} every week.`;
          promptHint = `${sub.id} — rutinitas setiap minggu (${v.v1})`;
          distractor = v.v2;
        } else if (mode === 1) {
          target = `${sub.cap} ${v.v2} ${v.objEn} yesterday.`;
          promptHint = `${sub.id} — kejadian kemarin (${v.v1})`;
          distractor = v.v3s;
        } else if (mode === 2) {
          target = `${sub.cap} ${sub.bePres} ${v.ving} ${v.objEn} right now.`;
          promptHint = `${sub.id} — sedang berlangsung sekarang (${v.v1})`;
          distractor = v.v1;
        } else if (mode === 3) {
          target = `Did ${sub.pron} ${v.v1} ${v.objEn} last night?`;
          promptHint = `Kalimat tanya masa lalu — ${sub.id} (${v.v1})`;
          distractor = v.v2;
        } else {
          target = `${sub.cap} ${sub.havePres} already ${v.v3} ${v.objEn}.`;
          promptHint = `${sub.id} — sudah selesai dilakukan / Present Perfect (${v.v1})`;
          distractor = v.v2 === v.v3 ? v.v1 : v.v2;
        }

        sentenceBuilders.push({
          id: `ch${safeNum}-sb-${extraSeed}-${i}`,
          instructionId:
            safeNum === 64
              ? 'Ujian Susun Kalimat Acak: Rangkai menjadi kalimat yang sempurna!'
              : 'Transformasikan & susun sesuai penanda waktunya:',
          sourcePrompt: promptHint,
          targetSentence: target,
          acceptedVariants: [target],
          wordChips: makeChipsFromSentence(target, [distractor], safeNum * 100 + extraSeed * 10 + i),
          explanationId: `Perhatikan keselarasan subjek "${sub.cap}" dengan penanda waktu pada kalimat "${target}".`,
        });
      }

      for (let i = 0; i < 16; i += 1) {
        const sub = subjects[(i + 3) % subjects.length];
        const v = verbs[(i + 2) % verbs.length];
        const mode = (i + safeNum + extraSeed) % 6;

        if (mode === 0) {
          const ans = sub.doPres === 'does' ? v.v3s : v.v1;
          speedDrills.push({
            id: `ch${safeNum}-sd-${extraSeed}-${i}`,
            prompt: `${sub.cap} ___ ${v.objEn} every morning.`,
            options: uniqueOptions(ans, [v.v2, `${sub.bePres} ${v.ving}`, `will ${v.v3s}`], safeNum * 200 + i),
            correctAnswer: ans,
            explanationId: `"every morning" menunjukkan kebiasaan (Simple Present) → "${ans}".`,
          });
        } else if (mode === 1) {
          speedDrills.push({
            id: `ch${safeNum}-sd-${extraSeed}-${i}`,
            prompt: `${sub.cap} ___ ${v.objEn} two days ago.`,
            options: uniqueOptions(v.v2, [v.v1, `${sub.havePres} ${v.v3}`, `${sub.bePres} ${v.ving}`], safeNum * 200 + i),
            correctAnswer: v.v2,
            explanationId: `"two days ago" adalah titik waktu lampau (Simple Past) → "${v.v2}".`,
          });
        } else if (mode === 2) {
          const ans = `${sub.bePres} ${v.ving}`;
          speedDrills.push({
            id: `ch${safeNum}-sd-${extraSeed}-${i}`,
            prompt: `Listen! ${sub.cap} ___ ${v.objEn} right now.`,
            options: uniqueOptions(ans, [v.ving, v.v2, `will ${v.v1}`], safeNum * 200 + i),
            correctAnswer: ans,
            explanationId: `"right now" menuntut Present Continuous → "${ans}".`,
          });
        } else if (mode === 3) {
          const ans = `didn't ${v.v1}`;
          speedDrills.push({
            id: `ch${safeNum}-sd-${extraSeed}-${i}`,
            prompt: `${sub.cap} ___ ${v.objEn} yesterday.`,
            options: uniqueOptions(ans, [`didn't ${v.v2}`, `don't ${v.v1}`, `hasn't ${v.v1}`], safeNum * 200 + i),
            correctAnswer: ans,
            explanationId: `Negatif lampau memakai "didn't + V1 murni" → "${ans}".`,
          });
        } else if (mode === 4) {
          const ans = `${sub.havePres} already ${v.v3}`;
          speedDrills.push({
            id: `ch${safeNum}-sd-${extraSeed}-${i}`,
            prompt: `${sub.cap} ___ ${v.objEn}.`,
            options: uniqueOptions(
              ans,
              [`${sub.havePres} already ${v.v2 === v.v3 ? v.v1 : v.v2}`, `already ${v.v3}`, `did already ${v.v3}`],
              safeNum * 200 + i
            ),
            correctAnswer: ans,
            explanationId: `Present Perfect memakai "${sub.havePres} + already + V3 (${v.v3})".`,
          });
        } else {
          const ans = `will have ${v.v3}`;
          speedDrills.push({
            id: `ch${safeNum}-sd-${extraSeed}-${i}`,
            prompt: `By next Monday, ${sub.pron} ___ ${v.objEn}.`,
            options: uniqueOptions(ans, [`will has ${v.v3}`, `will have ${v.v1}`, `had ${v.v3}`], safeNum * 200 + i),
            correctAnswer: ans,
            explanationId: `"By next Monday" (menjelang batas waktu masa depan) memakai Future Perfect → "${ans}".`,
          });
        }
      }
    }
  }

  const firstDrill = speedDrills[0];
  const warmupCheck = {
    question: firstDrill.prompt,
    options: firstDrill.options,
    correctAnswer: firstDrill.correctAnswer,
    whyId: firstDrill.explanationId,
  };

  return {
    ...meta,
    summaryId,
    coreRulesId,
    indonesianPitfall,
    formulaRows,
    motionSpec,
    warmupCheck,
    vocab: buildVocabForChapter(safeNum, extraSeed),
    sentenceBuilders,
    speedDrills,
    pronunciationLab: getPronunciationClusterForChapter(safeNum),
  };
}
