// Data awal (juga dipakai otomatis kalau Firebase belum dikonfigurasi,
// atau bisa langsung di-upload ke Firebase lewat tombol "Isi Data Awal" di halaman /admin)

// Ilustrasi SVG lucu sebagai placeholder sebelum kamu upload foto asli dari Google Drive ke Cloudinary
const makeCutePlaceholder = (bg1, bg2, emoji, label) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="800" height="800" fill="url(#g)"/>
    <circle cx="150" cy="140" r="65" fill="#ffffff" fill-opacity="0.35"/>
    <circle cx="670" cy="650" r="95" fill="#ffffff" fill-opacity="0.3"/>
    <circle cx="660" cy="170" r="35" fill="#ffffff" fill-opacity="0.4"/>
    <text x="400" y="380" font-size="130" text-anchor="middle">${emoji}</text>
    <text x="400" y="485" font-family="sans-serif" font-size="34" font-weight="600" fill="#3D3535" text-anchor="middle">${label}</text>
    <text x="400" y="535" font-family="sans-serif" font-size="22" fill="#6E6161" text-anchor="middle">Upload foto aslimu di /admin</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

export const DEFAULT_REASONS = [
  {
    id: 'reason-1',
    title: 'Senyum Kamu yang Nular Banget',
    description: 'Setiap kali lihat kamu senyum atau ketawa lepas, semua rasa capekku hari itu rasanya langsung hilang begitu aja.',
    category: 'Hal Manis',
    isFavorited: true,
    order: 1,
    tapeColor: 'bg-blush',
  },
  {
    id: 'reason-2',
    title: 'Ekspresi Lucu Pas Lagi Bingung Pilih Makanan',
    description: 'Lucu banget tiap kita mau makan terus kamu bilang "terserah", tapi begitu dikasih pilihan malah mikir serius banget.',
    category: 'Bikin Gemas',
    isFavorited: false,
    order: 2,
    tapeColor: 'bg-peach',
  },
  {
    id: 'reason-3',
    title: 'Selalu Jadi Tempat Pulang Paling Nyaman',
    description: 'Cerita hal penting sampai hal paling receh pun selalu terasa enak kalau diceritain ke kamu. Kamu selalu dengerin dengan tulus.',
    category: 'Bersyukur Ada Kamu',
    isFavorited: true,
    order: 3,
    tapeColor: 'bg-sage',
  },
  {
    id: 'reason-4',
    title: 'Perhatian-Perhatian Kecil Kamu',
    description: 'Hal sederhana kayak ngingetin makan, nanya udah sampai mana, atau sekadar kirim chat random — itu semua berarti banget buat aku.',
    category: 'Hal Manis',
    isFavorited: false,
    order: 4,
    tapeColor: 'bg-lavender',
  },
  {
    id: 'reason-5',
    title: 'Cara Kamu Cerita dengan Antusias',
    description: 'Aku paling suka dengerin kamu cerita soal hari kamu. Mata kamu berbinar dan nadanya semangat banget — gemes pol!',
    category: 'Bikin Gemas',
    isFavorited: false,
    order: 5,
    tapeColor: 'bg-blush',
  },
  {
    id: 'reason-6',
    title: 'Sabar dan Tetap Bertumbuh Bareng',
    description: 'Terima kasih sudah mau berproses bareng, saling mengerti saat lagi beda pendapat, dan selalu pilih untuk tetap bareng.',
    category: 'Bersyukur Ada Kamu',
    isFavorited: true,
    order: 6,
    tapeColor: 'bg-peach',
  },
];

export const DEFAULT_MEMORIES = [
  {
    id: 'mem-1',
    title: 'Awal Cerita Kita',
    date: 'September 2021',
    category: 'Kenangan Awal',
    story: 'Salah satu momen awal yang selalu bikin senyum kalau diingat lagi. Masih malu-malu tapi rasanya udah nyaman banget deket kamu.',
    reasonNote: 'Karena sejak awal, deket kamu rasanya selalu ringan dan bahagia.',
    imageUrl: makeCutePlaceholder('#FFE3EC', '#FFD8BE', '📸', 'Momen Awal Kita'),
    likes: 12,
    tilt: -2.5,
    tapeColor: 'bg-blush',
  },
  {
    id: 'mem-2',
    title: 'Misi Kulineran Favorit',
    date: 'Januari 2022',
    category: 'Kulineran',
    story: 'Berburu jajanan dan makanan enak bareng kamu nggak pernah gagal jadi date terbaik. Yang penting makannya bareng Dinda!',
    reasonNote: 'Makanan biasa aja rasanya jadi bintang lima kalau makannya sama kamu.',
    imageUrl: makeCutePlaceholder('#FFF0D4', '#F9C6D0', '🍜', 'Date Kulineran'),
    likes: 9,
    tilt: 2.2,
    tapeColor: 'bg-peach',
  },
  {
    id: 'mem-3',
    title: 'Jalan Sore & Foto Random',
    date: 'Mei 2022',
    category: 'Jalan-Jalan',
    story: 'Nggak perlu tempat yang jauh atau mewah, cukup muter-muter bareng sambil ngobrol ngalor-ngidul dan foto-foto lucu.',
    reasonNote: 'Kamu bikin tempat sederhana jadi kenangan yang nggak tergantikan.',
    imageUrl: makeCutePlaceholder('#D8E8D4', '#FFF5E1', '🚲', 'Jalan Sore Bareng'),
    likes: 15,
    tilt: -1.8,
    tapeColor: 'bg-sage',
  },
  {
    id: 'mem-4',
    title: 'Momen Random Paling Gemas',
    date: 'Juni 2022',
    category: 'Momen Random',
    story: 'Foto candid dan gaya konyol kita berdua yang selalu berhasil bikin ketawa tiap kali scroll galeri lama.',
    reasonNote: 'Karena bareng kamu, aku bisa jadi diri sendiri tanpa jaim sama sekali.',
    imageUrl: makeCutePlaceholder('#E5D9F2', '#FFE3EC', '🧸', 'Momen Random Gemas'),
    likes: 11,
    tilt: 2.8,
    tapeColor: 'bg-lavender',
  },
];

export const DEFAULT_VOUCHERS = [
  {
    id: 'voucher-1',
    title: 'Voucher Traktir Es Krim / Matcha',
    description: 'Berlaku kapan saja saat Dinda lagi pengen yang manis-manis atau butuh mood booster instan.',
    emoji: '🍦',
    color: 'bg-blush/40 border-roseSoft',
    isClaimed: false,
    claimedAt: null,
  },
  {
    id: 'voucher-2',
    title: 'Voucher Movie Date Pilihan Dinda',
    description: 'Kamu bebas pilih film apapun (bebas genre!), plus popcorn & cemilan favorit kamu.',
    emoji: '🎬',
    color: 'bg-peach/45 border-amber-300',
    isClaimed: false,
    claimedAt: null,
  },
  {
    id: 'voucher-3',
    title: 'Voucher Jalan Sore + Foto Estetik',
    description: 'Aku siap jadi fotografer pribadi kamu seharian sampai dapat foto yang paling cakep!',
    emoji: '📷',
    color: 'bg-sage/55 border-emerald-300',
    isClaimed: false,
    claimedAt: null,
  },
  {
    id: 'voucher-4',
    title: 'Voucher Bebas Ngambek & Peluk Lama',
    description: 'Kartu sakti! Bisa dipakai buat minta maaf kilat, dengerin curhat full perhatian, dan dimanjain.',
    emoji: '🤗',
    color: 'bg-lavender/60 border-purple-300',
    isClaimed: false,
    claimedAt: null,
  },
];

export const DEFAULT_NOTES = [
  {
    id: 'note-1',
    sender: 'Satriya',
    mood: '💖',
    message: 'Selamat datang di buku kenangan kita, Dinda! Kamu boleh tulis pesan balasan atau request date di papan ini ya ✨',
    color: 'bg-amber-100',
    createdAt: new Date().toISOString(),
  },
];
