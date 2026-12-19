// Pengaturan utama scrapbook — kamu bisa ubah langsung di sini atau lewat /admin
export const SCRAPBOOK_CONFIG = {
  partnerName: 'Dinda Ratri Purwanti',
  nickname: 'Dinda',
  senderName: 'Satriya',
  // Format: YYYY-MM-DDTHH:mm:ss (ubah ke tanggal jadian kalian!)
  anniversaryDate: '2021-09-06T00:00:00',
  heroSubtitle: 'Buku kenangan kecil berisi alasan kenapa aku selalu jatuh cinta sama kamu setiap hari.',
  // Jika punya file MP3 lagu favorit, taruh di folder public/music/our-song.mp3
  musicPath: '/music/our-song.mp3',
  musicTitle: 'Lagu Favorit Kita',
  adminPin: import.meta.env.VITE_ADMIN_PIN || '2707',
  defaultLetter: {
    greeting: 'Untuk Dinda Ratri Purwanti tersayang,',
    paragraphs: [
      'Terima kasih ya sudah jadi bagian paling hangat di hari-hariku. Dari hal-hal kecil yang kadang nggak kamu sadari sampai momen-momen random kita berdua, semuanya selalu berhasil bikin aku senyum sendiri.',
      'Web scrapbook kecil ini aku buat supaya setiap kali kamu lagi capek, sedih, atau tiba-tiba nanya "kenapa sih kamu sayang sama aku?", kamu bisa buka halaman ini kapan aja dan baca ulang semua alasannya.',
      'Semoga masih banyak banget halaman kosong di buku kenangan kita yang bakal kita isi bareng dengan cerita baru, kulineran baru, foto-foto lucu baru, dan tawa yang nggak ada habisnya.',
    ],
    closing: 'Selalu sayang kamu,',
    signature: 'Satriya',
  },
};
