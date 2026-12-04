import type { GiuSectionMeta, GiuUnitMeta } from './types';

export const GIU_TOTAL_UNITS = 145;

export const GIU_SECTIONS: GiuSectionMeta[] = [
  { section: 1, titleEn: 'Present and past', titleId: 'Present & Past', unitRange: [1, 6] },
  { section: 2, titleEn: 'Present perfect and past', titleId: 'Present Perfect & Past', unitRange: [7, 18] },
  { section: 3, titleEn: 'Future', titleId: 'Masa Depan', unitRange: [19, 25] },
  { section: 4, titleEn: 'Modals', titleId: 'Modal Verbs', unitRange: [26, 37] },
  { section: 5, titleEn: 'If and wish', titleId: 'If & Wish', unitRange: [38, 41] },
  { section: 6, titleEn: 'Passive', titleId: 'Kalimat Pasif', unitRange: [42, 46] },
  { section: 7, titleEn: 'Reported speech', titleId: 'Kalimat Tidak Langsung', unitRange: [47, 48] },
  { section: 8, titleEn: 'Questions and auxiliary verbs', titleId: 'Pertanyaan & Kata Kerja Bantu', unitRange: [49, 52] },
  { section: 9, titleEn: '-ing and to ...', titleId: '-ing & to ...', unitRange: [53, 68] },
  { section: 10, titleEn: 'Articles and nouns', titleId: 'Artikel & Kata Benda', unitRange: [69, 81] },
  { section: 11, titleEn: 'Pronouns and determiners', titleId: 'Kata Ganti & Determiner', unitRange: [82, 91] },
  { section: 12, titleEn: 'Relative clauses', titleId: 'Klausa Relatif', unitRange: [92, 97] },
  { section: 13, titleEn: 'Adjectives and adverbs', titleId: 'Kata Sifat & Keterangan', unitRange: [98, 112] },
  { section: 14, titleEn: 'Conjunctions and prepositions', titleId: 'Kata Sambung & Preposisi', unitRange: [113, 120] },
  { section: 15, titleEn: 'Prepositions', titleId: 'Preposisi', unitRange: [121, 136] },
  { section: 16, titleEn: 'Phrasal verbs', titleId: 'Phrasal Verbs', unitRange: [137, 145] },
];

const RAW: Array<[number, string, string]> = [
  // Section 1
  [1, 'Present continuous (I am doing)', 'Sedang berlangsung sekarang'],
  [2, 'Present simple (I do)', 'Kebiasaan & fakta umum'],
  [3, 'Present continuous and present simple 1', 'I am doing vs I do (1)'],
  [4, 'Present continuous and present simple 2', 'I am doing vs I do (2): state verbs'],
  [5, 'Past simple (I did)', 'Kejadian selesai di masa lalu'],
  [6, 'Past continuous (I was doing)', 'Sedang berlangsung di masa lalu'],
  // Section 2
  [7, 'Present perfect 1 (I have done)', 'Hasil sekarang, just/already/yet'],
  [8, 'Present perfect 2 (I have done)', 'ever/never, sampai sekarang'],
  [9, 'Present perfect continuous (I have been doing)', 'Sudah sedang berlangsung'],
  [10, 'Present perfect continuous and simple', 'have been doing vs have done'],
  [11, 'How long have you (been) ... ?', 'Berapa lama sampai sekarang'],
  [12, 'for and since, when ... ? and how long ... ?', 'for vs since'],
  [13, 'Present perfect and past 1 (I have done and I did)', 'have done vs did (1)'],
  [14, 'Present perfect and past 2 (I have done and I did)', 'have done vs did (2): waktu selesai'],
  [15, 'Past perfect (I had done)', 'Sudah terjadi sebelum masa lalu'],
  [16, 'Past perfect continuous (I had been doing)', 'Sudah sedang berlangsung sebelumnya'],
  [17, 'have and have got', 'have vs have got'],
  [18, 'used to (do)', 'Kebiasaan dulu (used to)'],
  // Section 3
  [19, 'Present tenses (I am doing / I do) for the future', 'Present tense untuk masa depan'],
  [20, "(I'm) going to (do)", 'Rencana & prediksi: going to'],
  [21, 'will and shall 1', 'will/shall: keputusan spontan & tawaran'],
  [22, 'will and shall 2', 'will: prediksi masa depan'],
  [23, "I will and I'm going to", "will vs going to"],
  [24, 'will be doing and will have done', 'will be doing vs will have done'],
  [25, "when I do and when I've done, if and when", 'when/if untuk masa depan'],
  // Section 4
  [26, 'can, could and (be) able to', 'Kemampuan: can, could, be able to'],
  [27, 'could (do) and could have (done)', 'could vs could have done'],
  [28, "must and can't", "Dugaan pasti: must & can't"],
  [29, 'may and might 1', 'Kemungkinan: may/might (1)'],
  [30, 'may and might 2', 'Kemungkinan masa depan: may/might (2)'],
  [31, 'have to and must', 'Kewajiban: have to vs must'],
  [32, "must, mustn't, needn't", "mustn't vs needn't"],
  [33, 'should 1', 'Saran: should & should have'],
  [34, 'should 2', 'suggest/insist that ... (should)'],
  [35, "I'd better ..., it's time ...", "had better & it's time"],
  [36, 'would', 'would: situasi bayangan & kebiasaan'],
  [37, 'can/could/would you ... ? etc.', 'Permintaan, tawaran & izin'],
  // Section 5
  [38, 'if I do ... and if I did ...', 'if I do vs if I did'],
  [39, 'if I knew ..., I wish I knew ...', 'Situasi bayangan sekarang & wish'],
  [40, 'if I had known ..., I wish I had known ...', 'Penyesalan masa lalu'],
  [41, 'wish', 'wish vs hope, wish ... would'],
  // Section 6
  [42, 'Passive 1 (is done / was done)', 'Pasif dasar'],
  [43, 'Passive 2 (be done / been done / being done)', 'Pasif dengan berbagai bentuk'],
  [44, 'Passive 3', 'Pasif lanjutan: I was offered, get'],
  [45, 'it is said that ..., he is said to ..., he is supposed to ...', 'it is said that / is supposed to'],
  [46, 'have something done', 'Menyuruh orang lain: have something done'],
  // Section 7
  [47, 'Reported speech 1 (he said that ...)', 'Kalimat tidak langsung (1)'],
  [48, 'Reported speech 2', 'Kalimat tidak langsung (2): say vs tell'],
  // Section 8
  [49, 'Questions 1', 'Membuat pertanyaan (1)'],
  [50, 'Questions 2 (Do you know where ... ? / He asked me where ...)', 'Pertanyaan tidak langsung'],
  [51, 'Auxiliary verbs (have/do/can etc.), I think so / I hope so etc.', 'So am I / Neither do I'],
  [52, "Question tags (do you? isn't it? etc.)", 'Question tags'],
  // Section 9
  [53, 'Verb + -ing (enjoy doing / stop doing etc.)', 'Kata kerja + -ing'],
  [54, 'Verb + to ... (decide to ... / forget to ... etc.)', 'Kata kerja + to ...'],
  [55, 'Verb (+ object) + to ... (I want you to ... etc.)', 'want somebody to / make somebody do'],
  [56, 'Verb + -ing or to ... 1 (remember, regret etc.)', '-ing atau to (1): remember, regret'],
  [57, 'Verb + -ing or to ... 2 (try, need, help)', '-ing atau to (2): try, need, help'],
  [58, 'Verb + -ing or to ... 3 (like / would like etc.)', '-ing atau to (3): like, would like'],
  [59, 'prefer and would rather', 'prefer & would rather'],
  [60, 'Preposition (in/for/about etc.) + -ing', 'Preposisi + -ing'],
  [61, 'be/get used to ... (I\'m used to ...)', 'be used to vs used to'],
  [62, 'Verb + preposition + -ing (succeed in -ing etc.)', 'Kata kerja + preposisi + -ing'],
  [63, 'there\'s no point in -ing, it\'s worth -ing etc.', "it's worth -ing, no point in -ing"],
  [64, 'to ..., for ... and so that ...', 'Tujuan: to, for, so that'],
  [65, 'Adjective + to ...', 'Kata sifat + to ...'],
  [66, 'to ... (afraid to do) and preposition + -ing (afraid of -ing)', 'afraid to vs afraid of -ing'],
  [67, 'see somebody do and see somebody doing', 'see somebody do vs doing'],
  [68, '-ing clauses (Feeling tired, I went to bed early.)', 'Klausa -ing'],
  // Section 10
  [69, 'Countable and uncountable 1', 'Bisa & tidak bisa dihitung (1)'],
  [70, 'Countable and uncountable 2', 'Bisa & tidak bisa dihitung (2)'],
  [71, 'Countable nouns with a/an and some', 'a/an & some dengan countable noun'],
  [72, 'a/an and the', 'a/an vs the'],
  [73, 'the 1', 'the (1): yang hanya satu'],
  [74, 'the 2 (school / the school etc.)', 'the (2): school vs the school'],
  [75, 'the 3 (children / the children)', 'the (3): umum vs khusus'],
  [76, 'the 4 (the giraffe / the telephone / the piano etc., the + adjective)', 'the (4): the + adjective'],
  [77, 'Names with and without the 1', 'Nama dengan/tanpa the (1)'],
  [78, 'Names with and without the 2', 'Nama dengan/tanpa the (2)'],
  [79, 'Singular and plural', 'Tunggal & jamak'],
  [80, 'Noun + noun (a bus driver / a headache)', 'Kata benda + kata benda'],
  [81, "-'s (your sister's name) and of ... (the name of the book)", "-'s vs of"],
  // Section 11
  [82, 'myself/yourself/themselves etc.', 'Reflexive pronoun & each other'],
  [83, 'a friend of mine, my own house, on my own / by myself', 'a friend of mine, on my own'],
  [84, 'there ... and it ...', 'there vs it'],
  [85, 'some and any', 'some vs any'],
  [86, 'no/none/any, nothing/nobody etc.', 'no, none, nothing, nobody'],
  [87, 'much, many, little, few, a lot, plenty', 'much/many, (a) little/(a) few'],
  [88, 'all / all of, most / most of, no / none of etc.', 'all of, most of, none of'],
  [89, 'both / both of, neither / neither of, either / either of', 'both, neither, either'],
  [90, 'all, every and whole', 'all vs every vs whole'],
  [91, 'each and every', 'each vs every'],
  // Section 12
  [92, 'Relative clauses 1: clauses with who/that/which', 'Klausa relatif (1): who/that/which'],
  [93, 'Relative clauses 2: clauses with and without who/that/which', 'Klausa relatif (2): boleh tanpa who/that'],
  [94, 'Relative clauses 3: whose/whom/where', 'Klausa relatif (3): whose/whom/where'],
  [95, 'Relative clauses 4: extra information clauses (1)', 'Klausa relatif (4): informasi tambahan'],
  [96, 'Relative clauses 5: extra information clauses (2)', 'Klausa relatif (5): most of which'],
  [97, '-ing and -ed clauses (the woman talking to Tom, the boy injured in the accident)', 'Klausa -ing & -ed'],
  // Section 13
  [98, 'Adjectives ending in -ing and -ed (boring/bored etc.)', 'boring vs bored'],
  [99, 'Adjectives: a nice new house, you look tired', 'Urutan kata sifat'],
  [100, 'Adjectives and adverbs 1 (quick/quickly)', 'Kata sifat vs keterangan (1)'],
  [101, 'Adjectives and adverbs 2 (well, fast, late, hard/hardly)', 'Kata sifat vs keterangan (2)'],
  [102, 'so and such', 'so vs such'],
  [103, 'enough and too', 'enough vs too'],
  [104, 'quite, pretty, rather and fairly', 'quite, pretty, rather, fairly'],
  [105, 'Comparative 1 (cheaper, more expensive etc.)', 'Perbandingan (1)'],
  [106, 'Comparative 2 (much better / any better etc.)', 'Perbandingan (2)'],
  [107, 'Comparative 3 (as ... as / than)', 'Perbandingan (3): as ... as'],
  [108, 'Superlative (the longest, the most enjoyable etc.)', 'Superlatif'],
  [109, 'Word order 1: verb + object; place and time', 'Urutan kata (1)'],
  [110, 'Word order 2: adverbs with the verb', 'Urutan kata (2): posisi adverb'],
  [111, 'still, any more, yet, already', 'still, any more, yet, already'],
  [112, 'even', 'even, even though, even if'],
  // Section 14
  [113, 'although, though, even though, in spite of, despite', 'although vs in spite of'],
  [114, 'in case', 'in case vs if'],
  [115, 'unless, as long as, provided/providing', 'unless, as long as, provided'],
  [116, 'as (as I walked along the street ... / as I was hungry ...)', 'as = saat / karena'],
  [117, 'like and as', 'like vs as'],
  [118, 'like / as if / as though', 'as if / as though'],
  [119, 'during, for and while', 'during vs for vs while'],
  [120, 'by and until, by the time ...', 'by vs until'],
  // Section 15
  [121, 'at/on/in (time)', 'at/on/in untuk waktu'],
  [122, 'on time and in time, at the end and in the end', 'on time vs in time'],
  [123, 'in/at/on (position) 1', 'in/at/on tempat (1)'],
  [124, 'in/at/on (position) 2', 'in/at/on tempat (2)'],
  [125, 'in/at/on (position) 3', 'in/at/on tempat (3)'],
  [126, 'to, at, in and into', 'to, at, in, into'],
  [127, 'in/on/at (other uses)', 'in/on/at (kegunaan lain)'],
  [128, 'by', 'Kegunaan by'],
  [129, 'Noun + preposition (reason for, cause of etc.)', 'Kata benda + preposisi'],
  [130, 'Adjective + preposition 1', 'Kata sifat + preposisi (1)'],
  [131, 'Adjective + preposition 2', 'Kata sifat + preposisi (2)'],
  [132, 'Verb + preposition 1: to and at', 'Kata kerja + to / at'],
  [133, 'Verb + preposition 2: about/for/of/after', 'Kata kerja + about/for/after'],
  [134, 'Verb + preposition 3: about and of', 'Kata kerja + about / of'],
  [135, 'Verb + preposition 4: of/for/from/on', 'Kata kerja + of/for/from/on'],
  [136, 'Verb + preposition 5: in/into/with/to/on', 'Kata kerja + in/into/with/on'],
  // Section 16
  [137, 'Phrasal verbs 1: General points', 'Phrasal verbs: pengantar'],
  [138, 'Phrasal verbs 2: in/out', 'Phrasal verbs: in/out'],
  [139, 'Phrasal verbs 3: out', 'Phrasal verbs: out'],
  [140, 'Phrasal verbs 4: on/off (1)', 'Phrasal verbs: on/off (1)'],
  [141, 'Phrasal verbs 5: on/off (2)', 'Phrasal verbs: on/off (2)'],
  [142, 'Phrasal verbs 6: up/down', 'Phrasal verbs: up/down'],
  [143, 'Phrasal verbs 7: up (1)', 'Phrasal verbs: up (1)'],
  [144, 'Phrasal verbs 8: up (2)', 'Phrasal verbs: up (2)'],
  [145, 'Phrasal verbs 9: away/back', 'Phrasal verbs: away/back'],
];

function sectionOf(unit: number): number {
  const sec = GIU_SECTIONS.find((s) => unit >= s.unitRange[0] && unit <= s.unitRange[1]);
  return sec ? sec.section : 1;
}

export const GIU_UNITS: GiuUnitMeta[] = RAW.map(([unit, titleEn, titleId]) => ({
  unit,
  section: sectionOf(unit),
  titleEn,
  titleId,
}));

export function getGiuUnitMeta(unit: number): GiuUnitMeta | null {
  return GIU_UNITS.find((u) => u.unit === unit) ?? null;
}

/**
 * Cek Cepat (terinspirasi Study Guide): 1 soal per bagian.
 * Jawaban salah → rekomendasikan unit terkait.
 */
export interface GiuDiagnosticItem {
  section: number;
  sentence: string;
  options: string[];
  answer: string;
  units: number[];
}

export const GIU_DIAGNOSTIC: GiuDiagnosticItem[] = [
  { section: 1, sentence: 'Please be quiet. The baby ___.', options: ['sleeps', 'is sleeping', 'slept'], answer: 'is sleeping', units: [1, 3] },
  { section: 2, sentence: 'I ___ my keys. I can\'t open the door.', options: ['lost', 'have lost', 'had lost'], answer: 'have lost', units: [7, 13] },
  { section: 3, sentence: 'A: The phone is ringing. B: OK, I ___ it.', options: ['answer', "'m going to answer", "'ll answer"], answer: "'ll answer", units: [21, 23] },
  { section: 4, sentence: 'You ___ pay for the museum. It\'s free.', options: ["mustn't", "don't have to", "can't"], answer: "don't have to", units: [31, 32] },
  { section: 5, sentence: 'If I ___ more time, I would learn to swim.', options: ['have', 'had', 'will have'], answer: 'had', units: [38, 39] },
  { section: 6, sentence: 'This bridge ___ in 1998.', options: ['built', 'was built', 'has built'], answer: 'was built', units: [42, 43] },
  { section: 7, sentence: 'Rina ___ me that she was tired.', options: ['said', 'told', 'spoke'], answer: 'told', units: [47, 48] },
  { section: 8, sentence: 'Do you know where ___?', options: ['does she live', 'she lives', 'lives she'], answer: 'she lives', units: [49, 50] },
  { section: 9, sentence: 'I enjoy ___ in the morning.', options: ['to run', 'running', 'run'], answer: 'running', units: [53, 54] },
  { section: 10, sentence: 'Can you give me some ___ about the course?', options: ['informations', 'information', 'an information'], answer: 'information', units: [69, 70] },
  { section: 11, sentence: 'There isn\'t ___ milk left in the fridge.', options: ['some', 'any', 'no'], answer: 'any', units: [85, 86] },
  { section: 12, sentence: 'The man ___ car was stolen called the police.', options: ['who', 'whose', 'which'], answer: 'whose', units: [92, 94] },
  { section: 13, sentence: 'The film was really ___. I almost fell asleep.', options: ['bored', 'boring', 'bore'], answer: 'boring', units: [98, 100] },
  { section: 14, sentence: '___ the rain, we went for a walk.', options: ['Although', 'In spite of', 'Even'], answer: 'In spite of', units: [113, 117] },
  { section: 15, sentence: 'I\'ll see you ___ Monday morning.', options: ['in', 'at', 'on'], answer: 'on', units: [121, 123] },
  { section: 16, sentence: 'It\'s cold. Put your jacket ___.', options: ['on', 'off', 'up'], answer: 'on', units: [137, 140] },
];
