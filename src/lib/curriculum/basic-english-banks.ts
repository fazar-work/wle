export interface BasicVocabItem {
  english: string;
  meaningId: string;
  category: string;
  exampleEn: string;
}

export interface VerbEntry {
  v1: string;
  v3s: string;
  v2: string;
  v3: string;
  ving: string;
  meaningId: string;
  objEn: string;
  objId: string;
  regular: boolean;
  setGroup?: 1 | 2 | 3;
}

export interface PronunciationCluster {
  code: string;
  focusTitle: string;
  ruleNoteId: string;
  items: Array<{
    sentence: string;
    focusWords: string[];
    meaningId: string;
  }>;
}

export const SUBJECT_POOL = [
  { pron: 'I', cap: 'I', id: 'Saya', bePres: 'am', bePast: 'was', havePres: 'have', doPres: 'do', poss: 'my', contrBe: "I'm", contrHave: "I've", contrWill: "I'll", contrHad: "I'd" },
  { pron: 'you', cap: 'You', id: 'Kamu', bePres: 'are', bePast: 'were', havePres: 'have', doPres: 'do', poss: 'your', contrBe: "You're", contrHave: "You've", contrWill: "You'll", contrHad: "You'd" },
  { pron: 'he', cap: 'He', id: 'Dia (lk)', bePres: 'is', bePast: 'was', havePres: 'has', doPres: 'does', poss: 'his', contrBe: "He's", contrHave: "He's", contrWill: "He'll", contrHad: "He'd" },
  { pron: 'she', cap: 'She', id: 'Dia (pr)', bePres: 'is', bePast: 'was', havePres: 'has', doPres: 'does', poss: 'her', contrBe: "She's", contrHave: "She's", contrWill: "She'll", contrHad: "She'd" },
  { pron: 'it', cap: 'It', id: 'Itu / Benda ini', bePres: 'is', bePast: 'was', havePres: 'has', doPres: 'does', poss: 'its', contrBe: "It's", contrHave: "It's", contrWill: "It'll", contrHad: "It'd" },
  { pron: 'we', cap: 'We', id: 'Kami', bePres: 'are', bePast: 'were', havePres: 'have', doPres: 'do', poss: 'our', contrBe: "We're", contrHave: "We've", contrWill: "We'll", contrHad: "We'd" },
  { pron: 'they', cap: 'They', id: 'Mereka', bePres: 'are', bePast: 'were', havePres: 'have', doPres: 'do', poss: 'their', contrBe: "They're", contrHave: "They've", contrWill: "They'll", contrHad: "They'd" },
  { pron: 'Nadia', cap: 'Nadia', id: 'Nadia', bePres: 'is', bePast: 'was', havePres: 'has', doPres: 'does', poss: 'her', contrBe: "Nadia's", contrHave: "Nadia's", contrWill: "Nadia will", contrHad: "Nadia had" },
  { pron: 'Bagas', cap: 'Bagas', id: 'Bagas', bePres: 'is', bePast: 'was', havePres: 'has', doPres: 'does', poss: 'his', contrBe: "Bagas's", contrHave: "Bagas's", contrWill: "Bagas will", contrHad: "Bagas had" },
  { pron: 'my friends', cap: 'My friends', id: 'Teman-temanku', bePres: 'are', bePast: 'were', havePres: 'have', doPres: 'do', poss: 'their', contrBe: 'My friends are', contrHave: 'My friends have', contrWill: 'My friends will', contrHad: 'My friends had' },
] as const;

export const TO_BE_STATES = [
  { en: 'busy today', pastEn: 'busy yesterday', id: 'sibuk', word: 'busy', wordId: 'sibuk', cat: 'Kata Sifat' },
  { en: 'ready now', pastEn: 'ready on time', id: 'siap', word: 'ready', wordId: 'siap', cat: 'Kata Sifat' },
  { en: 'at the office', pastEn: 'at the office yesterday', id: 'di kantor', word: 'office', wordId: 'kantor', cat: 'Tempat' },
  { en: 'very kind', pastEn: 'very helpful', id: 'sangat baik', word: 'kind', wordId: 'baik hati', cat: 'Kata Sifat' },
  { en: 'tired tonight', pastEn: 'tired last night', id: 'lelah', word: 'tired', wordId: 'lelah', cat: 'Perasaan' },
  { en: 'in the kitchen', pastEn: 'in the kitchen earlier', id: 'di dapur', word: 'kitchen', wordId: 'dapur', cat: 'Ruangan' },
  { en: 'early today', pastEn: 'early this morning', id: 'datang awal', word: 'early', wordId: 'lebih awal', cat: 'Waktu' },
  { en: 'late for class', pastEn: 'late for the meeting', id: 'terlambat', word: 'late', wordId: 'terlambat', cat: 'Waktu' },
  { en: 'happy with the result', pastEn: 'happy with the news', id: 'senang dengan hasilnya', word: 'happy', wordId: 'senang', cat: 'Perasaan' },
  { en: 'in Central Jakarta', pastEn: 'in Bandung last week', id: 'di Jakarta Pusat', word: 'city', wordId: 'kota', cat: 'Tempat' },
  { en: 'polite to everyone', pastEn: 'polite to the guests', id: 'sopan ke semua orang', word: 'polite', wordId: 'sopan', cat: 'Kata Sifat' },
  { en: 'calm under pressure', pastEn: 'calm during the test', id: 'tenang saat ujian', word: 'calm', wordId: 'tenang', cat: 'Kata Sifat' },
  { en: 'upstairs right now', pastEn: 'upstairs ten minutes ago', id: 'di lantai atas', word: 'upstairs', wordId: 'lantai atas', cat: 'Tempat' },
  { en: 'proud of the team', pastEn: 'proud of their work', id: 'bangga pada tim', word: 'proud', wordId: 'bangga', cat: 'Perasaan' },
];

export const EXCEPTIONAL_TO_BE = [
  { phrase: 'cold', context: 'in this room', id: 'kedinginan di ruangan ini', wrongVerb: 'have cold' },
  { phrase: 'hot', context: 'outside today', id: 'kepanasan di luar hari ini', wrongVerb: 'have hot' },
  { phrase: 'hungry', context: 'before lunch', id: 'lapar sebelum makan siang', wrongVerb: 'have hungry' },
  { phrase: 'thirsty', context: 'after running', id: 'haus setelah berlari', wrongVerb: 'have thirsty' },
  { phrase: 'right', context: 'about the schedule', id: 'benar soal jadwal itu', wrongVerb: 'have right' },
  { phrase: 'wrong', context: 'about the address', id: 'keliru soal alamat itu', wrongVerb: 'have wrong' },
  { phrase: 'afraid of', context: 'spiders', id: 'takut pada laba-laba', wrongVerb: 'have afraid of' },
  { phrase: 'scared of', context: 'dark streets', id: 'takut pada jalan gelap', wrongVerb: 'have scared of' },
  { phrase: 'ashamed of', context: 'the careless mistake', id: 'malu atas kesalahan ceroboh itu', wrongVerb: 'have ashamed of' },
  { phrase: 'twenty-four years old', context: 'this year', id: 'berusia 24 tahun tahun ini', wrongVerb: 'have twenty-four years old' },
  { phrase: 'sleepy', context: 'after dinner', id: 'mengantuk setelah makan malam', wrongVerb: 'have sleepy' },
  { phrase: 'lucky', context: 'to have good neighbors', id: 'beruntung punya tetangga baik', wrongVerb: 'have lucky' },
];

export const ADJECTIVE_NOUN_PAIRS = [
  { adj: 'clean', nounSg: 'shirt', nounPl: 'shirts', art: 'a', idSg: 'kemeja bersih', idPl: 'kemeja-kemeja bersih' },
  { adj: 'expensive', nounSg: 'watch', nounPl: 'watches', art: 'an', idSg: 'jam tangan mahal', idPl: 'jam-jam tangan mahal' },
  { adj: 'brown', nounSg: 'horse', nounPl: 'horses', art: 'a', idSg: 'kuda cokelat', idPl: 'kuda-kuda cokelat' },
  { adj: 'heavy', nounSg: 'box', nounPl: 'boxes', art: 'a', idSg: 'kotak berat', idPl: 'kotak-kotak berat' },
  { adj: 'new', nounSg: 'laptop', nounPl: 'laptops', art: 'a', idSg: 'laptop baru', idPl: 'laptop-laptop baru' },
  { adj: 'quiet', nounSg: 'library', nounPl: 'libraries', art: 'a', idSg: 'perpustakaan tenang', idPl: 'perpustakaan-perpustakaan tenang' },
  { adj: 'comfortable', nounSg: 'chair', nounPl: 'chairs', art: 'a', idSg: 'kursi nyaman', idPl: 'kursi-kursi nyaman' },
  { adj: 'fresh', nounSg: 'orange', nounPl: 'oranges', art: 'a', idSg: 'jeruk segar', idPl: 'jeruk-jeruk segar' },
  { adj: 'small', nounSg: 'apartment', nounPl: 'apartments', art: 'a', idSg: 'apartemen kecil', idPl: 'apartemen-apartemen kecil' },
  { adj: 'friendly', nounSg: 'neighbor', nounPl: 'neighbors', art: 'a', idSg: 'tetangga ramah', idPl: 'tetangga-tetangga ramah' },
  { adj: 'difficult', nounSg: 'question', nounPl: 'questions', art: 'a', idSg: 'pertanyaan sulit', idPl: 'pertanyaan-pertanyaan sulit' },
  { adj: 'sweet', nounSg: 'strawberry', nounPl: 'strawberries', art: 'a', idSg: 'stroberi manis', idPl: 'stroberi-stroberi manis' },
  { adj: 'sharp', nounSg: 'knife', nounPl: 'knives', art: 'a', idSg: 'pisau tajam', idPl: 'pisau-pisau tajam' },
  { adj: 'tall', nounSg: 'building', nounPl: 'buildings', art: 'a', idSg: 'gedung tinggi', idPl: 'gedung-gedung tinggi' },
];

export const HAVE_OBJECTS = [
  { en: 'a new umbrella', id: 'payung baru', word: 'umbrella', wordId: 'payung' },
  { en: 'two brothers', id: 'dua saudara laki-laki', word: 'brother', wordId: 'saudara laki-laki' },
  { en: 'a busy schedule', id: 'jadwal padat', word: 'schedule', wordId: 'jadwal' },
  { en: 'enough time', id: 'waktu yang cukup', word: 'enough', wordId: 'cukup' },
  { en: 'a train ticket', id: 'tiket kereta', word: 'ticket', wordId: 'tiket' },
  { en: 'a terrible headache', id: 'sakit kepala berat', word: 'headache', wordId: 'sakit kepala' },
  { en: 'an important meeting', id: 'rapat penting', word: 'meeting', wordId: 'rapat' },
  { en: 'a spare key', id: 'kunci cadangan', word: 'spare key', wordId: 'kunci cadangan' },
  { en: 'three cats at home', id: 'tiga kucing di rumah', word: 'cat', wordId: 'kucing' },
  { en: 'a question for the teacher', id: 'pertanyaan untuk guru', word: 'question', wordId: 'pertanyaan' },
  { en: 'a driver license', id: 'surat izin mengemudi', word: 'license', wordId: 'SIM / izin' },
  { en: 'a small garden', id: 'kebun kecil', word: 'garden', wordId: 'kebun' },
  { en: 'a blue backpack', id: 'ransel biru', word: 'backpack', wordId: 'ransel' },
  { en: 'fresh ideas', id: 'ide-ide segar', word: 'idea', wordId: 'ide' },
];

export const REGULAR_VERBS: VerbEntry[] = [
  { v1: 'wash', v3s: 'washes', v2: 'washed', v3: 'washed', ving: 'washing', meaningId: 'mencuci', objEn: 'the dishes', objId: 'piring-piring', regular: true },
  { v1: 'watch', v3s: 'watches', v2: 'watched', v3: 'watched', ving: 'watching', meaningId: 'menonton', objEn: 'the news', objId: 'berita', regular: true },
  { v1: 'fix', v3s: 'fixes', v2: 'fixed', v3: 'fixed', ving: 'fixing', meaningId: 'memperbaiki', objEn: 'the printer', objId: 'mesin cetak', regular: true },
  { v1: 'study', v3s: 'studies', v2: 'studied', v3: 'studied', ving: 'studying', meaningId: 'belajar', objEn: 'English grammar', objId: 'tata bahasa Inggris', regular: true },
  { v1: 'carry', v3s: 'carries', v2: 'carried', v3: 'carried', ving: 'carrying', meaningId: 'membawa', objEn: 'the grocery bags', objId: 'tas belanjaan', regular: true },
  { v1: 'try', v3s: 'tries', v2: 'tried', v3: 'tried', ving: 'trying', meaningId: 'mencoba', objEn: 'a new recipe', objId: 'resep baru', regular: true },
  { v1: 'clean', v3s: 'cleans', v2: 'cleaned', v3: 'cleaned', ving: 'cleaning', meaningId: 'membersihkan', objEn: 'the living room', objId: 'ruang tamu', regular: true },
  { v1: 'visit', v3s: 'visits', v2: 'visited', v3: 'visited', ving: 'visiting', meaningId: 'mengunjungi', objEn: 'their grandparents', objId: 'kakek-nenek', regular: true },
  { v1: 'invite', v3s: 'invites', v2: 'invited', v3: 'invited', ving: 'inviting', meaningId: 'mengundang', objEn: 'the neighbors', objId: 'para tetangga', regular: true },
  { v1: 'arrive', v3s: 'arrives', v2: 'arrived', v3: 'arrived', ving: 'arriving', meaningId: 'tiba', objEn: 'at the station', objId: 'di stasiun', regular: true },
  { v1: 'finish', v3s: 'finishes', v2: 'finished', v3: 'finished', ving: 'finishing', meaningId: 'menyelesaikan', objEn: 'the report', objId: 'laporan itu', regular: true },
  { v1: 'open', v3s: 'opens', v2: 'opened', v3: 'opened', ving: 'opening', meaningId: 'membuka', objEn: 'the shop early', objId: 'toko lebih pagi', regular: true },
  { v1: 'answer', v3s: 'answers', v2: 'answered', v3: 'answered', ving: 'answering', meaningId: 'menjawab', objEn: 'every email', objId: 'setiap email', regular: true },
  { v1: 'walk', v3s: 'walks', v2: 'walked', v3: 'walked', ving: 'walking', meaningId: 'berjalan kaki', objEn: 'to the park', objId: 'ke taman', regular: true },
  { v1: 'call', v3s: 'calls', v2: 'called', v3: 'called', ving: 'calling', meaningId: 'menelepon', objEn: 'the clinic', objId: 'klinik', regular: true },
  { v1: 'prepare', v3s: 'prepares', v2: 'prepared', v3: 'prepared', ving: 'preparing', meaningId: 'menyiapkan', objEn: 'breakfast', objId: 'sarapan', regular: true },
];

export const IRREGULAR_VERBS: VerbEntry[] = [
  // Set 1 (Ch 17)
  { v1: 'go', v3s: 'goes', v2: 'went', v3: 'gone', ving: 'going', meaningId: 'pergi', objEn: 'to the market', objId: 'ke pasar', regular: false, setGroup: 1 },
  { v1: 'buy', v3s: 'buys', v2: 'bought', v3: 'bought', ving: 'buying', meaningId: 'membeli', objEn: 'fresh fruit', objId: 'buah segar', regular: false, setGroup: 1 },
  { v1: 'drink', v3s: 'drinks', v2: 'drank', v3: 'drunk', ving: 'drinking', meaningId: 'minum', objEn: 'warm tea', objId: 'teh hangat', regular: false, setGroup: 1 },
  { v1: 'wear', v3s: 'wears', v2: 'wore', v3: 'worn', ving: 'wearing', meaningId: 'memakai', objEn: 'a neat jacket', objId: 'jaket rapi', regular: false, setGroup: 1 },
  { v1: 'teach', v3s: 'teaches', v2: 'taught', v3: 'taught', ving: 'teaching', meaningId: 'mengajar', objEn: 'basic math', objId: 'matematika dasar', regular: false, setGroup: 1 },
  { v1: 'speak', v3s: 'speaks', v2: 'spoke', v3: 'spoken', ving: 'speaking', meaningId: 'berbicara', objEn: 'clearly in class', objId: 'dengan jelas di kelas', regular: false, setGroup: 1 },
  { v1: 'take', v3s: 'takes', v2: 'took', v3: 'taken', ving: 'taking', meaningId: 'mengambil / naik', objEn: 'the morning train', objId: 'kereta pagi', regular: false, setGroup: 1 },
  { v1: 'see', v3s: 'sees', v2: 'saw', v3: 'seen', ving: 'seeing', meaningId: 'melihat', objEn: 'a bright rainbow', objId: 'pelangi cerah', regular: false, setGroup: 1 },
  { v1: 'give', v3s: 'gives', v2: 'gave', v3: 'given', ving: 'giving', meaningId: 'memberi', objEn: 'helpful advice', objId: 'saran bermanfaat', regular: false, setGroup: 1 },
  { v1: 'find', v3s: 'finds', v2: 'found', v3: 'found', ving: 'finding', meaningId: 'menemukan', objEn: 'the missing wallet', objId: 'dompet yang hilang', regular: false, setGroup: 1 },
  { v1: 'spend', v3s: 'spends', v2: 'spent', v3: 'spent', ving: 'spending', meaningId: 'menghabiskan', objEn: 'the weekend at home', objId: 'akhir pekan di rumah', regular: false, setGroup: 1 },
  { v1: 'break', v3s: 'breaks', v2: 'broke', v3: 'broken', ving: 'breaking', meaningId: 'memecahkan', objEn: 'a coffee mug', objId: 'cangkir kopi', regular: false, setGroup: 1 },
  { v1: 'pay', v3s: 'pays', v2: 'paid', v3: 'paid', ving: 'paying', meaningId: 'membayar', objEn: 'the electricity bill', objId: 'tagihan listrik', regular: false, setGroup: 1 },
  { v1: 'leave', v3s: 'leaves', v2: 'left', v3: 'left', ving: 'leaving', meaningId: 'berangkat / meninggalkan', objEn: 'the house at six', objId: 'rumah jam enam', regular: false, setGroup: 1 },
  // Set 2 (Ch 18)
  { v1: 'drive', v3s: 'drives', v2: 'drove', v3: 'driven', ving: 'driving', meaningId: 'mengemudi', objEn: 'carefully in the rain', objId: 'hati-hati saat hujan', regular: false, setGroup: 2 },
  { v1: 'come', v3s: 'comes', v2: 'came', v3: 'come', ving: 'coming', meaningId: 'datang', objEn: 'home before dark', objId: 'pulang sebelum gelap', regular: false, setGroup: 2 },
  { v1: 'wake', v3s: 'wakes', v2: 'woke', v3: 'woken', ving: 'waking', meaningId: 'bangun', objEn: 'up at five thirty', objId: 'jam setengah enam pagi', regular: false, setGroup: 2 },
  { v1: 'build', v3s: 'builds', v2: 'built', v3: 'built', ving: 'building', meaningId: 'membangun', objEn: 'a wooden shelf', objId: 'rak kayu', regular: false, setGroup: 2 },
  { v1: 'forget', v3s: 'forgets', v2: 'forgot', v3: 'forgotten', ving: 'forgetting', meaningId: 'lupa', objEn: 'the room password', objId: 'kata sandi ruangan', regular: false, setGroup: 2 },
  { v1: 'catch', v3s: 'catches', v2: 'caught', v3: 'caught', ving: 'catching', meaningId: 'menangkap / mengejar', objEn: 'the first bus', objId: 'bus pertama', regular: false, setGroup: 2 },
  { v1: 'sleep', v3s: 'sleeps', v2: 'slept', v3: 'slept', ving: 'sleeping', meaningId: 'tidur', objEn: 'eight hours', objId: 'delapan jam', regular: false, setGroup: 2 },
  { v1: 'understand', v3s: 'understands', v2: 'understood', v3: 'understood', ving: 'understanding', meaningId: 'memahami', objEn: 'the main rule', objId: 'aturan utamanya', regular: false, setGroup: 2 },
  { v1: 'bring', v3s: 'brings', v2: 'brought', v3: 'brought', ving: 'bringing', meaningId: 'membawa', objEn: 'lunch from home', objId: 'bekal dari rumah', regular: false, setGroup: 2 },
  { v1: 'win', v3s: 'wins', v2: 'won', v3: 'won', ving: 'winning', meaningId: 'memenangkan', objEn: 'the first prize', objId: 'hadiah pertama', regular: false, setGroup: 2 },
  { v1: 'send', v3s: 'sends', v2: 'sent', v3: 'sent', ving: 'sending', meaningId: 'mengirim', objEn: 'the package', objId: 'paket itu', regular: false, setGroup: 2 },
  { v1: 'choose', v3s: 'chooses', v2: 'chose', v3: 'chosen', ving: 'choosing', meaningId: 'memilih', objEn: 'the quiet seat', objId: 'kursi yang tenang', regular: false, setGroup: 2 },
  { v1: 'keep', v3s: 'keeps', v2: 'kept', v3: 'kept', ving: 'keeping', meaningId: 'menyimpan', objEn: 'the receipt', objId: 'struk belanja', regular: false, setGroup: 2 },
  { v1: 'lose', v3s: 'loses', v2: 'lost', v3: 'lost', ving: 'losing', meaningId: 'kehilangan', objEn: 'the pen cap', objId: 'tutup pulpen', regular: false, setGroup: 2 },
  // Set 3 (Ch 19)
  { v1: 'meet', v3s: 'meets', v2: 'met', v3: 'met', ving: 'meeting', meaningId: 'bertemu', objEn: 'the new manager', objId: 'manajer baru', regular: false, setGroup: 3 },
  { v1: 'sing', v3s: 'sings', v2: 'sang', v3: 'sung', ving: 'singing', meaningId: 'menyanyikan', objEn: 'an old song', objId: 'lagu lama', regular: false, setGroup: 3 },
  { v1: 'run', v3s: 'runs', v2: 'ran', v3: 'run', ving: 'running', meaningId: 'berlari', objEn: 'around the stadium', objId: 'mengelilingi stadion', regular: false, setGroup: 3 },
  { v1: 'know', v3s: 'knows', v2: 'knew', v3: 'known', ving: 'knowing', meaningId: 'mengetahui', objEn: 'the shortcut', objId: 'jalan pintasnya', regular: false, setGroup: 3 },
  { v1: 'sell', v3s: 'sells', v2: 'sold', v3: 'sold', ving: 'selling', meaningId: 'menjual', objEn: 'handmade bread', objId: 'roti buatan sendiri', regular: false, setGroup: 3 },
  { v1: 'eat', v3s: 'eats', v2: 'ate', v3: 'eaten', ving: 'eating', meaningId: 'makan', objEn: 'healthy oatmeal', objId: 'oatmeal sehat', regular: false, setGroup: 3 },
  { v1: 'swim', v3s: 'swims', v2: 'swam', v3: 'swum', ving: 'swimming', meaningId: 'berenang', objEn: 'every Saturday', objId: 'setiap Sabtu', regular: false, setGroup: 3 },
  { v1: 'tell', v3s: 'tells', v2: 'told', v3: 'told', ving: 'telling', meaningId: 'menceritakan', objEn: 'a funny story', objId: 'cerita lucu', regular: false, setGroup: 3 },
  { v1: 'fly', v3s: 'flies', v2: 'flew', v3: 'flown', ving: 'flying', meaningId: 'terbang', objEn: 'to Surabaya', objId: 'ke Surabaya', regular: false, setGroup: 3 },
  { v1: 'write', v3s: 'writes', v2: 'wrote', v3: 'written', ving: 'writing', meaningId: 'menulis', objEn: 'a clear summary', objId: 'ringkasan jelas', regular: false, setGroup: 3 },
  { v1: 'make', v3s: 'makes', v2: 'made', v3: 'made', ving: 'making', meaningId: 'membuat', objEn: 'iced lemon tea', objId: 'es teh lemon', regular: false, setGroup: 3 },
  { v1: 'read', v3s: 'reads', v2: 'read', v3: 'read', ving: 'reading', meaningId: 'membaca', objEn: 'two chapters', objId: 'dua bab buku', regular: false, setGroup: 3 },
];

export const IN_ON_ITEMS = [
  { prep: 'in', phrase: 'the kitchen', sentence: 'My mother is ___ the kitchen right now.', id: 'di dalam dapur (ruang tertutup)' },
  { prep: 'on', phrase: 'the table', sentence: 'Your glasses are ___ the dining table.', id: 'di atas permukaan meja' },
  { prep: 'in', phrase: 'October', sentence: 'The rainy season often starts ___ October.', id: 'nama bulan memakai in' },
  { prep: 'on', phrase: 'Monday morning', sentence: 'We have a team briefing ___ Monday morning.', id: 'nama hari memakai on' },
  { prep: 'in', phrase: '2025', sentence: 'They opened their bakery ___ 2025.', id: 'tahun memakai in' },
  { prep: 'on', phrase: 'the second floor', sentence: 'The dental clinic is ___ the second floor.', id: 'lantai gedung memakai on' },
  { prep: 'in', phrase: 'the morning', sentence: 'I always drink water ___ the morning.', id: 'bagian hari (morning/afternoon/evening) memakai in' },
  { prep: 'on', phrase: 'the phone', sentence: 'Nadia is talking ___ the phone right now.', id: 'alat komunikasi (on the phone / on TV) memakai on' },
  { prep: 'in', phrase: 'Jakarta', sentence: 'Bagas works ___ Jakarta.', id: 'kota atau negara memakai in' },
  { prep: 'on', phrase: 'the wall', sentence: 'There is a world map ___ the wall.', id: 'menempel di permukaan dinding memakai on' },
  { prep: 'on', phrase: 'the bus', sentence: 'I read my notes ___ the bus every morning.', id: 'kendaraan besar yang bisa dinaiki sambil berdiri memakai on' },
  { prep: 'in', phrase: 'my pocket', sentence: 'The coin is ___ my jacket pocket.', id: 'di dalam kantong memakai in' },
  { prep: 'on', phrase: 'July 17th', sentence: 'Her birthday is ___ July 17th.', id: 'tanggal spesifik memakai on' },
  { prep: 'in', phrase: 'summer', sentence: 'The days are longer ___ summer.', id: 'musim memakai in' },
  { prep: 'on', phrase: 'the right', sentence: 'The pharmacy is ___ the right.', id: 'arah kiri/kanan (on the left/right) memakai on' },
  { prep: 'in', phrase: 'a taxi', sentence: 'She left her umbrella ___ a taxi.', id: 'mobil/taksi kecil memakai in' },
];

export const TO_AT_ITEMS = [
  { prep: 'to', phrase: 'the post office', sentence: 'I am walking ___ the post office now.', id: 'arah pergerakan menuju suatu tempat memakai to' },
  { prep: 'at', phrase: 'home', sentence: 'We stayed ___ home all evening.', id: 'lokasi diam (at home / at work / at school) memakai at' },
  { prep: 'at', phrase: 'seven thirty', sentence: 'The train leaves ___ seven thirty.', id: 'jam spesifik memakai at' },
  { prep: 'to', phrase: 'music', sentence: 'Claire listens ___ music while cooking.', id: 'pasangan tetap listen to' },
  { prep: 'at', phrase: 'the whiteboard', sentence: 'Please look ___ the whiteboard carefully.', id: 'pasangan tetap look at (mengarahkan pandangan)' },
  { prep: 'to', phrase: 'her cousin', sentence: 'She sent an invitation ___ her cousin.', id: 'penerima tindakan memakai to' },
  { prep: 'at', phrase: 'the airport', sentence: 'Oliver is waiting ___ the airport gate.', id: 'titik lokasi tempat seseorang berada memakai at' },
  { prep: 'to', phrase: 'Bandung', sentence: 'They drove ___ Bandung yesterday.', id: 'perpindahan menuju kota tujuan memakai to' },
  { prep: 'at', phrase: 'night', sentence: 'The street is very quiet ___ night.', id: 'ungkapan waktu at night / at noon memakai at' },
  { prep: 'to', phrase: 'the receptionist', sentence: 'Please give this form ___ the receptionist.', id: 'give something to someone memakai to' },
  { prep: 'at', phrase: 'the front door', sentence: 'Someone is knocking ___ the front door.', id: 'titik spesifik pintu memakai at' },
  { prep: 'to', phrase: 'bed', sentence: 'I usually go ___ bed before eleven.', id: 'go to bed memakai to' },
  { prep: 'at', phrase: 'work', sentence: 'Bagas is still ___ work right now.', id: 'berada di tempat kerja memakai at work' },
  { prep: 'to', phrase: 'the dentist', sentence: 'He went ___ the dentist this morning.', id: 'pergi menuju dokter gigi memakai to' },
  { prep: 'at', phrase: 'noon', sentence: 'Lunch starts ___ noon sharp.', id: 'tengah hari tepat memakai at noon' },
  { prep: 'to', phrase: 'me', sentence: 'Please explain the rule ___ me.', id: 'explain something to someone memakai to' },
];

export const FROM_OF_ITEMS = [
  { prep: 'from', phrase: 'Yogyakarta', sentence: 'My batik shirt is ___ Yogyakarta.', id: 'asal tempat memakai from' },
  { prep: 'of', phrase: 'hot coffee', sentence: 'Would you like a cup ___ hot coffee?', id: 'isi wadah/takaran (a cup of) memakai of' },
  { prep: 'from', phrase: 'nine to five', sentence: 'The bank is open ___ nine to five.', id: 'rentang awal hingga akhir memakai from ... to ...' },
  { prep: 'of', phrase: 'the house', sentence: 'The roof ___ the house is dark blue.', id: 'bagian milik benda memakai of' },
  { prep: 'from', phrase: 'the library', sentence: 'I borrowed two novels ___ the library.', id: 'borrow from (meminjam dari sumber) memakai from' },
  { prep: 'of', phrase: 'waiting', sentence: 'The passengers are tired ___ waiting in line.', id: 'tired of (lelah karena sesuatu) memakai of' },
  { prep: 'of', phrase: 'her daughter', sentence: 'Mrs. Sari is very proud ___ her daughter.', id: 'proud of memakai of' },
  { prep: 'from', phrase: 'my office', sentence: 'The station is ten minutes ___ my office.', id: 'jarak dari suatu titik memakai from' },
  { prep: 'of', phrase: 'water', sentence: 'Please drink a glass ___ water first.', id: 'a glass of water memakai of' },
  { prep: 'from', phrase: 'a close friend', sentence: 'I received a postcard ___ a close friend.', id: 'menerima sesuatu dari pengirim memakai from' },
  { prep: 'of', phrase: 'the movie', sentence: 'The ending ___ the movie was surprising.', id: 'bagian dari keseluruhan memakai of' },
  { prep: 'of', phrase: 'dogs', sentence: 'Little Leo is not afraid ___ dogs anymore.', id: 'afraid of memakai of' },
  { prep: 'from', phrase: 'Monday to Friday', sentence: 'She studies English ___ Monday to Friday.', id: 'rentang hari memakai from ... to' },
  { prep: 'of', phrase: 'paper', sentence: 'Give me a clean piece ___ paper, please.', id: 'a piece of memakai of' },
  { prep: 'from', phrase: 'fresh oranges', sentence: 'This juice is made ___ fresh oranges.', id: 'bahan asal yang berubah bentuk memakai from' },
  { prep: 'of', phrase: 'my shoes', sentence: 'One ___ my shoes is still wet.', id: 'one of + benda jamak memakai of' },
];

export const ARTICLE_A_AN_ITEMS = [
  { art: 'an', phrase: 'hour', sentence: 'The class lasts for ___ hour.', id: 'Huruf h pada hour bisu, bunyi awalnya vokal /aʊ/ -> an hour' },
  { art: 'a', phrase: 'university', sentence: 'Nadia studies at ___ university in Depok.', id: 'University diawali bunyi konsonan /juː/ (seperti kata you) -> a university' },
  { art: 'an', phrase: 'honest answer', sentence: 'Thank you for giving ___ honest answer.', id: 'Huruf h pada honest bisu, bunyi awalnya vokal -> an honest' },
  { art: 'a', phrase: 'uniform', sentence: 'Every pilot wears ___ uniform.', id: 'Uniform diawali bunyi /juː/ -> a uniform' },
  { art: 'an', phrase: 'umbrella', sentence: 'Take ___ umbrella because it is cloudy.', id: 'Umbrella diawali bunyi vokal /ʌ/ -> an umbrella' },
  { art: 'a', phrase: 'house', sentence: 'They rented ___ house near the park.', id: 'Huruf h pada house terdengar jelas /h/ -> a house' },
  { art: 'an', phrase: 'honor', sentence: 'It is ___ honor to meet your parents.', id: 'Huruf h pada honor bisu -> an honor' },
  { art: 'a', phrase: 'one-way street', sentence: 'Be careful, this is ___ one-way street.', id: 'One diawali bunyi konsonan /w/ (seperti won) -> a one-way street' },
  { art: 'an', phrase: 'interesting book', sentence: 'Oliver is reading ___ interesting book.', id: 'Interesting diawali bunyi vokal /ɪ/ -> an interesting' },
  { art: 'a', phrase: 'European city', sentence: 'Prague is ___ European city.', id: 'European diawali bunyi konsonan /j/ -> a European' },
  { art: 'an', phrase: 'apple', sentence: 'She eats ___ apple every afternoon.', id: 'Apple diawali bunyi vokal /æ/ -> an apple' },
  { art: 'a', phrase: 'hospital', sentence: 'My uncle works at ___ hospital.', id: 'Huruf h pada hospital dibaca jelas /h/ -> a hospital' },
  { art: 'an', phrase: 'empty cup', sentence: 'There is ___ empty cup on the tray.', id: 'Empty diawali bunyi vokal /e/ -> an empty' },
  { art: 'a', phrase: 'union', sentence: 'The workers formed ___ union.', id: 'Union diawali bunyi konsonan /juː/ -> a union' },
  { art: 'an', phrase: 'uncle', sentence: 'Bagas has ___ uncle in Semarang.', id: 'Uncle diawali bunyi vokal /ʌ/ -> an uncle' },
  { art: 'a', phrase: 'useful tool', sentence: 'A dictionary is ___ useful tool.', id: 'Useful diawali bunyi konsonan /juː/ -> a useful' },
];

export const THERE_IS_ARE_NOUNS = [
  { isPlural: false, nounAff: 'a pharmacy near my house', nounNeg: 'a pharmacy on this block', nounQ: 'a pharmacy nearby', id: 'apotek di dekat sini' },
  { isPlural: true, nounAff: 'three chairs in the room', nounNeg: 'any empty chairs left', nounQ: 'enough chairs for everyone', id: 'kursi di ruangan' },
  { isPlural: false, nounAff: 'a message for you', nounNeg: 'any message on my phone', nounQ: 'a message from the office', id: 'pesan untukmu' },
  { isPlural: true, nounAff: 'two banks on this street', nounNeg: 'any ATMs inside the station', nounQ: 'any banks open today', id: 'bank di jalan ini' },
  { isPlural: false, nounAff: 'a clean towel on the bed', nounNeg: 'a towel in the bathroom', nounQ: 'an extra towel in the closet', id: 'handuk bersih' },
  { isPlural: true, nounAff: 'five apples in the basket', nounNeg: 'any apples in the fridge', nounQ: 'fresh apples at the stall', id: 'apel di keranjang' },
  { isPlural: false, nounAff: 'an elevator in the building', nounNeg: 'an elevator in the old hall', nounQ: 'an elevator to the roof', id: 'lift di gedung itu' },
  { isPlural: true, nounAff: 'many students in the library', nounNeg: 'many people on the train', nounQ: 'many students in class', id: 'banyak murid' },
  { isPlural: false, nounAff: 'a dictionary on the shelf', nounNeg: 'a dictionary on the desk', nounQ: 'an English dictionary here', id: 'kamus di rak' },
  { isPlural: true, nounAff: 'several mistakes on page two', nounNeg: 'any spelling mistakes', nounQ: 'any questions from the team', id: 'beberapa catatan' },
];

export const CONFUSING_WORDS_BANK = [
  { prompt: '___ going to finish the project tonight.', answer: "They're", wrong: ['Their', 'There', 'Theirs'], why: "They're = singkatan They are. Their untuk kepemilikan, There untuk tempat/keberadaan." },
  { prompt: 'The students put ___ bags under the desk.', answer: 'their', wrong: ['there', "they're", 'them'], why: 'Their adalah kata sifat kepemilikan sebelum kata benda bags.' },
  { prompt: 'Please wait over ___ near the reception desk.', answer: 'there', wrong: ['their', "they're", 'where'], why: 'Over there menunjukkan lokasi (di sebelah sana).' },
  { prompt: 'Do you know ___ Bagas put the car keys?', answer: 'where', wrong: ['wear', 'were', 'we are'], why: 'Where menanyakan tempat, sedangkan wear berarti memakai pakaian.' },
  { prompt: 'You should ___ a warm sweater tonight.', answer: 'wear', wrong: ['where', 'were', 'wore'], why: 'Setelah modal should gunakan kata kerja dasar wear (memakai).' },
  { prompt: 'The ___ in Bandung feels cool this week.', answer: 'weather', wrong: ['whether', 'where', 'water'], why: 'Weather = cuaca; whether = apakah.' },
  { prompt: 'Can you ___ me your pen for a minute?', answer: 'lend', wrong: ['borrow', 'rent', 'listening'], why: 'Lend = meminjamkan kepada seseorang (lend me); borrow = meminjam dari seseorang.' },
  { prompt: 'May I ___ your charger until noon?', answer: 'borrow', wrong: ['lend', 'gave', 'borrows'], why: 'Borrow dipakai ketika subjek meminta meminjam barang milik orang lain.' },
  { prompt: 'Please ___ me the truth about the schedule.', answer: 'tell', wrong: ['say', 'speak', 'talk'], why: 'Tell langsung diikuti objek orang (tell me / tell us), sedangkan say tidak langsung diikuti me tanpa to.' },
  { prompt: 'Did Claire ___ anything about the meeting?', answer: 'say', wrong: ['tell', 'told', 'says'], why: 'Tanpa objek orang langsung setelahnya, gunakan say (Did Claire say anything?).' },
  { prompt: 'I always ___ carefully to the pronunciation audio.', answer: 'listen', wrong: ['hear', 'watch', 'look'], why: 'Pasangan aktif dengan preposisi to adalah listen to.' },
  { prompt: 'Can you ___ the rain on the roof?', answer: 'hear', wrong: ['listen', 'look', 'watch'], why: 'Hear berarti menangkap suara secara alami tanpa preposisi to.' },
  { prompt: 'We ___ the train ticket online.', answer: 'bought', wrong: ['by', 'bye', 'brought'], why: 'Bought adalah bentuk lampau dari buy (membeli).' },
  { prompt: 'She walked ___ the bakery on her way home.', answer: 'by', wrong: ['buy', 'bye', 'bought'], why: 'Walk by berarti berjalan melewati suatu tempat.' },
  { prompt: 'Would you like a ___ of banana cake?', answer: 'piece', wrong: ['peace', 'peas', 'place'], why: 'A piece of = sepotong; peace = kedamaian.' },
  { prompt: 'Turn ___ after the traffic light.', answer: 'right', wrong: ['write', 'wrote', 'ride'], why: 'Turn right = belok kanan; write = menulis.' },
];

export const THEMATIC_VOCAB_DRILLS = [
  { prompt: 'You wear ___ on your hands when the weather is freezing.', answer: 'gloves', wrong: ['socks', 'scarves', 'belts'], why: 'Gloves dipakai di tangan; socks dipakai di kaki.' },
  { prompt: 'We keep milk, cheese, and vegetables cold inside the ___.', answer: 'refrigerator', wrong: ['oven', 'wardrobe', 'sink'], why: 'Refrigerator (kulkas) menyimpan bahan makanan agar tetap dingin.' },
  { prompt: 'A ___ has a very long neck and eats leaves from tall trees.', answer: 'giraffe', wrong: ['rabbit', 'turtle', 'duck'], why: 'Giraffe = jerapah berleher panjang.' },
  { prompt: 'Please hang your wet coat in the ___ near the door.', answer: 'closet', wrong: ['pillow', 'drawer', 'carpet'], why: 'Closet / wardrobe dipakai untuk menggantung mantel atau pakaian.' },
  { prompt: 'The ___ rises in the east every morning.', answer: 'sun', wrong: ['moon', 'cloud', 'valley'], why: 'The sun rises in the east = matahari terbit di timur.' },
  { prompt: 'He fastened his leather ___ because his trousers were loose.', answer: 'belt', wrong: ['tie', 'hat', 'pocket'], why: 'Belt = ikat pinggang untuk mengencangkan celana.' },
  { prompt: 'Bees collect nectar from colorful ___ in the garden.', answer: 'flowers', wrong: ['stones', 'roofs', 'spoons'], why: 'Flowers = bunga-bunga di taman.' },
  { prompt: 'Wash your hands with soap at the bathroom ___.', answer: 'sink', wrong: ['stove', 'couch', 'ceiling'], why: 'Sink = wastafel tempat mencuci tangan.' },
  { prompt: 'She put two soft ___ on the bed before sleeping.', answer: 'pillows', wrong: ['curtains', 'mirrors', 'plates'], why: 'Pillows = bantal tidur.' },
  { prompt: 'An ___ has eight arms and lives in the ocean.', answer: 'octopus', wrong: ['eagle', 'ant', 'horse'], why: 'Octopus = gurita yang hidup di laut.' },
  { prompt: 'Pull the ___ closed so the afternoon sunlight does not enter.', answer: 'curtains', wrong: ['stairs', 'blankets', 'forks'], why: 'Curtains = tirai/gorden jendela.' },
  { prompt: 'Wear comfortable ___ when you run five kilometers.', answer: 'sneakers', wrong: ['boots', 'slippers', 'necklaces'], why: 'Sneakers = sepatu olahraga lari.' },
  { prompt: 'A ___ carries its house on its back and walks slowly.', answer: 'snail', wrong: ['shark', 'tiger', 'bee'], why: 'Snail = siput bercangkang.' },
  { prompt: 'My grandmother boils water in a metal ___ on the stove.', answer: 'kettle', wrong: ['broom', 'towel', 'shelf'], why: 'Kettle = cerek/teko pemanas air.' },
  { prompt: 'After rain, the narrow ___ in the forest becomes muddy.', answer: 'path', wrong: ['ceiling', 'collar', 'sleeve'], why: 'Path = jalan setapak di hutan/taman.' },
  { prompt: 'Button your shirt ___ neatly before the interview.', answer: 'collar', wrong: ['carpet', 'branch', 'wheel'], why: 'Collar = kerah kemeja.' },
];

export const PRONUNCIATION_CLUSTERS: PronunciationCluster[] = [
  {
    code: 'P.1–P.3',
    focusTitle: 'Singkatan To Be & Negatif (I’m, isn’t, aren’t, wasn’t, weren’t)',
    ruleNoteId: 'Sambungkan bunyi konsonan akhir dengan halus tanpa jeda kaku.',
    items: [
      { sentence: "I'm ready, and she's waiting downstairs.", focusWords: ["I'm", "she's"], meaningId: 'Saya sudah siap, dan dia sedang menunggu di lantai bawah.' },
      { sentence: "He isn't angry, and they aren't late.", focusWords: ["isn't", "aren't"], meaningId: 'Dia tidak marah, dan mereka tidak terlambat.' },
      { sentence: "It wasn't expensive, and we weren't disappointed.", focusWords: ["wasn't", "weren't"], meaningId: 'Itu tidak mahal, dan kami tidak kecewa.' },
      { sentence: "You're right about the schedule today.", focusWords: ["You're"], meaningId: 'Kamu benar soal jadwal hari ini.' },
    ],
  },
  {
    code: 'P.4–P.8',
    focusTitle: 'Akhiran -s & -es pada Kata Benda Jamak dan Kata Kerja',
    ruleNoteId: 'Setelah bunyi desis (sh, ch, s, x, z), akhiran -es berbunyi /ɪz/ seperti suku kata tambahan.',
    items: [
      { sentence: 'Nadia washes the dishes and watches the news.', focusWords: ['washes', 'dishes', 'watches'], meaningId: 'Nadia mencuci piring dan menonton berita.' },
      { sentence: 'Bagas fixes two boxes before lunch.', focusWords: ['fixes', 'boxes'], meaningId: 'Bagas memperbaiki dua kotak sebelum makan siang.' },
      { sentence: 'She studies every night and carries her notes.', focusWords: ['studies', 'carries'], meaningId: 'Dia belajar setiap malam dan membawa catatannya.' },
      { sentence: 'Those brown horses run fast across the fields.', focusWords: ['horses', 'fields'], meaningId: 'Kuda-kuda cokelat itu berlari cepat melintasi ladang.' },
    ],
  },
  {
    code: 'P.9–P.11',
    focusTitle: 'Tiga Bunyi Akhiran Lampau -ed (/t/, /d/, dan /ɪd/)',
    ruleNoteId: 'Hanya kata kerja berakhiran bunyi /t/ atau /d/ (want, need, visit, invite) yang dibaca /ɪd/.',
    items: [
      { sentence: 'We walked home and talked about the trip.', focusWords: ['walked', 'talked'], meaningId: 'Kami berjalan pulang dan berbincang soal perjalanan itu. (bunyi /t/)' },
      { sentence: 'She cleaned the kitchen and called her mother.', focusWords: ['cleaned', 'called'], meaningId: 'Dia membersihkan dapur dan menelepon ibunya. (bunyi /d/)' },
      { sentence: 'They visited Bandung and invited their cousins.', focusWords: ['visited', 'invited'], meaningId: 'Mereka mengunjungi Bandung dan mengundang sepupu mereka. (bunyi /ɪd/)' },
      { sentence: 'He finished the report and answered every email.', focusWords: ['finished', 'answered'], meaningId: 'Dia menyelesaikan laporan dan menjawab setiap email.' },
    ],
  },
  {
    code: 'P.12–P.16',
    focusTitle: 'Bunyi TH Halus vs Tebal, Huruf S berbunyi /z/, & Angka Urutan',
    ruleNoteId: 'Ujung lidah sedikit menyentuh gigi atas untuk bunyi th pada this, there, three, dan fifth.',
    items: [
      { sentence: 'There are three pharmacies on the fifth floor.', focusWords: ['There', 'three', 'fifth'], meaningId: 'Ada tiga apotek di lantai lima.' },
      { sentence: 'This Thursday is my brother’s twenty-fourth birthday.', focusWords: ['This', 'Thursday', 'brother’s', 'twenty-fourth'], meaningId: 'Kamis ini adalah ulang tahun ke-24 kakakku.' },
      { sentence: 'Please close the door and put these keys on the table.', focusWords: ['close', 'these', 'keys'], meaningId: 'Tolong tutup pintu dan taruh kunci-kunci ini di atas meja.' },
      { sentence: 'The train arrives at seven thirty in the morning.', focusWords: ['thirty', 'the'], meaningId: 'Kereta tiba pukul tujuh tiga puluh pagi.' },
    ],
  },
  {
    code: 'P.17–P.27',
    focusTitle: 'Hard/Soft C & G, Bunyi CH vs SH, V, dan Huruf Bisu (Silent Letters)',
    ruleNoteId: 'Huruf k pada know/knife dan gh pada night/through tidak diucapkan.',
    items: [
      { sentence: 'Claire is choosing fresh vegetables in the city market.', focusWords: ['choosing', 'fresh', 'vegetables', 'city'], meaningId: 'Claire sedang memilih sayuran segar di pasar kota.' },
      { sentence: 'I know she wrote the note last night.', focusWords: ['know', 'wrote', 'night'], meaningId: 'Saya tahu dia menulis catatan itu tadi malam.' },
      { sentence: 'Oliver drove a van to the village at eight.', focusWords: ['drove', 'van', 'village', 'eight'], meaningId: 'Oliver mengendarai mobil van ke desa pukul delapan.' },
      { sentence: 'Who’s waiting outside the college gym right now?', focusWords: ['Who’s', 'college', 'gym', 'right'], meaningId: 'Siapa yang sedang menunggu di luar gedung olahraga kampus sekarang?' },
    ],
  },
  {
    code: 'P.29–P.33',
    focusTitle: 'Singkatan Masa Depan (’ll vs won’t) & Gugus Konsonan Akhir (-ct, -st)',
    ruleNoteId: 'Bedakan jelas bunyi vokal panjang won’t /woʊnt/ dengan want /wɑːnt/, serta artikulasikan -st/-ct di ujung kata.',
    items: [
      { sentence: "I'll call the dentist, and it won't take an hour.", focusWords: ["I'll", "dentist", "won't", "hour"], meaningId: 'Saya akan menelepon dokter gigi, dan itu tidak akan memakan waktu satu jam.' },
      { sentence: "She's an honest student at a university.", focusWords: ['honest', 'student', 'university'], meaningId: 'Dia seorang mahasiswi jujur di sebuah universitas.' },
      { sentence: "They'll check every fact before the first test.", focusWords: ["They'll", 'fact', 'first', 'test'], meaningId: 'Mereka akan memeriksa setiap fakta sebelum ujian pertama.' },
      { sentence: "We aren't going to miss the fast train tonight.", focusWords: ["aren't", 'fast'], meaningId: 'Kita tidak akan ketinggalan kereta cepat malam ini.' },
    ],
  },
  {
    code: 'P.34–P.41',
    focusTitle: 'Singkatan Perfect (’ve, ’s, ’d), Bunyi R vs L, W, & Akhiran -able',
    ruleNoteId: 'Sambungkan I’ve /aɪv/, they’ve /ðeɪv/, dan he’d /hiːd/ secara ringan sebelum kata kerja ketiga (V3).',
    items: [
      { sentence: "I've already written a comfortable summary for class.", focusWords: ["I've", 'written', 'comfortable'], meaningId: 'Saya sudah menulis ringkasan yang enak dibaca untuk kelas.' },
      { sentence: "She'd never flown to Surabaya before last April.", focusWords: ["She'd", 'flown', 'April'], meaningId: 'Dia belum pernah terbang ke Surabaya sebelum April lalu.' },
      { sentence: 'By Friday, Oliver will have finished all the tasks.', focusWords: ['will have', 'finished', 'tasks'], meaningId: 'Menjelang Jumat, Oliver akan sudah menyelesaikan semua tugas.' },
      { sentence: 'Laura really likes reading reliable news on her phone.', focusWords: ['really', 'likes', 'reading', 'reliable', 'phone'], meaningId: 'Laura sangat suka membaca berita tepercaya di ponselnya.' },
    ],
  },
  {
    code: 'P.42–P.50',
    focusTitle: 'Homofon (Bunyi Kembar Ejaan Beda) & Kata Sehari-hari yang Sering Keliru',
    ruleNoteId: 'Their, there, dan they’re terdengar sama persis; maknanya dibedakan dari struktur kalimat.',
    items: [
      { sentence: "They're leaving their luggage over there.", focusWords: ["They're", 'their', 'there'], meaningId: 'Mereka menaruh koper mereka di sebelah sana.' },
      { sentence: 'I do not know whether the weather will clear up.', focusWords: ['know', 'whether', 'weather'], meaningId: 'Saya tidak tahu apakah cuacanya akan membaik.' },
      { sentence: 'On Wednesday, we ate vegetable soup at a quiet restaurant.', focusWords: ['Wednesday', 'vegetable', 'quiet', 'restaurant'], meaningId: 'Pada hari Rabu, kami makan sup sayur di restoran yang tenang.' },
      { sentence: 'February’s schedule looks busy, but practice makes it natural.', focusWords: ['February’s', 'schedule', 'busy', 'practice'], meaningId: 'Jadwal bulan Februari tampak padat, tetapi latihan membuatnya terasa alami.' },
    ],
  },
];
