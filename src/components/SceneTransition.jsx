import { AnimatePresence, motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const JAR_PARTICLES = [
  { emoji: '💖', x: -62, y: -112, rotate: -20, delay: 0.14 },
  { emoji: '💌', x: -24, y: -138, rotate: -8, delay: 0.18 },
  { emoji: '✨', x: 20, y: -142, rotate: 12, delay: 0.16 },
  { emoji: '💕', x: 60, y: -108, rotate: 22, delay: 0.2 },
  { emoji: '🌸', x: -45, y: -86, rotate: -14, delay: 0.24 },
  { emoji: '⭐', x: 42, y: -82, rotate: 18, delay: 0.22 },
];

const VOUCHER_CARDS = [
  { emoji: '🍦', label: 'Es Krim / Matcha', bg: 'bg-peach border-amber-300', x: -78, y: 10, rotate: -18, delay: 0.1 },
  { emoji: '🎬', label: 'Movie Date', bg: 'bg-sage border-emerald-300', x: 78, y: 10, rotate: 18, delay: 0.14 },
  { emoji: '🎟️', label: 'Voucher Kencan', bg: 'bg-blush border-roseSoft', x: 0, y: -14, rotate: 0, delay: 0.05 },
];

const STICKY_ITEMS = [
  { color: 'bg-amber-100', left: '12%', top: '20%', rotate: -7, text: '💖', delay: 0.08 },
  { color: 'bg-pink-100', left: '40%', top: '34%', rotate: 4, text: '🥰', delay: 0.2 },
  { color: 'bg-emerald-100', left: '66%', top: '18%', rotate: 8, text: '✨', delay: 0.32 },
];

const LABELS = {
  gallery: 'Membuka Buku Album Polaroid... ✨',
  reasons: 'Membuka Toples Alasan Sayang... 💖',
  letter: 'Membuka Amplop Surat Rahasia... 💌',
  vouchers: 'Menyiapkan Tiket Voucher Kencan... 🎟️',
  notes: 'Menuju Papan Sticky Notes Kita... 📌',
};

export default function SceneTransition({ transitionType }) {
  return (
    <AnimatePresence>
      {transitionType && (
        <motion.div
          key={transitionType}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-cream/85 px-4 text-center backdrop-blur-md"
        >
          {/* Animasi 1: 3D Membuka Buku Album Polaroid */}
          {transitionType === 'gallery' && (
            <div className="perspective-1500 relative flex h-56 w-52 items-center justify-center">
              {/* Bayangan buku */}
              <div className="absolute bottom-2 h-6 w-44 rounded-full bg-cocoa/15 blur-md" />

              {/* Wrapper buku kanan */}
              <div className="relative h-48 w-40">
                {/* Halaman kanan (dasar) dengan pratinjau polaroid */}
                <div className="absolute inset-0 flex flex-col items-center justify-center rounded-l-sm rounded-r-xl border border-amber-200 bg-paper p-3 shadow-book">
                  <div className="w-24 rotate-2 rounded-sm border border-stone-200 bg-white p-1.5 pb-3 shadow-polaroid">
                    <div className="h-16 w-full rounded-[1px] bg-gradient-to-br from-blush/80 to-peach/80 flex items-center justify-center text-2xl">
                      📸
                    </div>
                    <div className="mt-1.5 h-1.5 w-14 mx-auto rounded-full bg-cocoa/20" />
                  </div>
                </div>

                {/* Lembaran kertas tengah ikut membalik */}
                <motion.div
                  initial={{ rotateY: 0 }}
                  animate={{ rotateY: -145 }}
                  transition={{ duration: 0.72, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: 'left center' }}
                  className="transform-style-3d absolute inset-y-1 left-0 right-1 z-10 rounded-r-lg border border-amber-200/90 bg-gradient-to-r from-amber-50 to-paper shadow-md"
                />

                {/* Sampul depan buku hardcover pink berputar membuka */}
                <motion.div
                  initial={{ rotateY: 0 }}
                  animate={{ rotateY: -168 }}
                  transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: 'left center' }}
                  className="transform-style-3d absolute inset-0 z-20"
                >
                  {/* Sisi depan sampul */}
                  <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-l-sm rounded-r-xl border-l-[10px] border-rose-500/80 bg-gradient-to-br from-rose-300 via-blush to-roseSoft shadow-book">
                    <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-white/85 text-2xl shadow">
                      📸
                    </div>
                    <p className="font-hand text-2xl font-bold text-cocoa">Album Kita</p>
                  </div>
                  {/* Sisi dalam sampul */}
                  <div className="backface-hidden rotate-y-180 absolute inset-0 rounded-l-xl rounded-r-sm border border-roseSoft/50 bg-blush/50" />
                </motion.div>
              </div>
            </div>
          )}

          {/* Animasi 2: Toples Alasan Terbuka */}
          {transitionType === 'reasons' && (
            <div className="relative flex h-60 w-56 items-end justify-center pb-6">
              {/* Partikel hati/surat/bintang terbang keluar */}
              {JAR_PARTICLES.map((item, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, x: 0, y: -50, scale: 0.4, rotate: 0 }}
                  animate={{
                    opacity: [0, 1, 1],
                    x: item.x,
                    y: item.y,
                    scale: [0.4, 1.25, 1.05],
                    rotate: item.rotate,
                  }}
                  transition={{ duration: 0.75, delay: item.delay, ease: 'easeOut' }}
                  className="pointer-events-none absolute bottom-10 text-3xl drop-shadow-sm"
                >
                  {item.emoji}
                </motion.span>
              ))}

              <div className="relative flex flex-col items-center">
                {/* Tutup toples terangkat miring */}
                <motion.div
                  initial={{ y: 0, x: 0, rotate: 0 }}
                  animate={{ y: -54, x: 18, rotate: 24 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="z-20 flex flex-col items-center"
                >
                  <div className="h-4 w-16 rounded-t-md border border-amber-700/30 bg-gradient-to-b from-amber-500 to-amber-700 shadow-sm" />
                  <div className="h-3.5 w-24 rounded-md border border-amber-800/30 bg-gradient-to-b from-amber-600 to-amber-800 shadow" />
                </motion.div>
                {/* Leher & badan kaca */}
                <div className="z-10 -mt-0.5 h-3 w-20 border-x-2 border-white/90 bg-white/45" />
                <div className="relative -mt-0.5 flex h-28 w-28 flex-wrap items-end justify-center gap-1 rounded-[28px] border-2 border-white/95 bg-gradient-to-br from-white/80 via-blush/20 to-peach/25 p-3 shadow-book backdrop-blur-sm">
                  <div className="pointer-events-none absolute left-3 top-3 h-16 w-2.5 rounded-full bg-white/75" />
                  <span className="text-2xl">💖</span>
                  <span className="text-xl">💕</span>
                  <span className="text-2xl">💗</span>
                </div>
              </div>
            </div>
          )}

          {/* Animasi 3: Amplop Surat Terbuka */}
          {transitionType === 'letter' && (
            <div className="perspective-1500 relative flex h-56 w-72 items-end justify-center pb-6">
              <div className="relative h-36 w-60">
                {/* Bagian belakang amplop */}
                <div className="absolute inset-0 rounded-2xl border-2 border-roseSoft/70 bg-blush/50 shadow-book" />

                {/* Kertas surat meluncur naik keluar */}
                <motion.div
                  initial={{ y: 26, opacity: 0.9 }}
                  animate={{ y: -58, opacity: 1 }}
                  transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="notebook-lines absolute left-4 right-4 top-2 z-10 h-32 rounded-xl border border-amber-200 bg-paper p-3 text-left shadow-note"
                >
                  <p className="font-hand text-xl font-bold text-rose-500">Untuk Dinda,</p>
                  <div className="mt-2 space-y-2">
                    <div className="h-1.5 w-full rounded bg-roseSoft/25" />
                    <div className="h-1.5 w-5/6 rounded bg-roseSoft/25" />
                    <div className="h-1.5 w-4/6 rounded bg-roseSoft/20" />
                  </div>
                </motion.div>

                {/* Saku depan amplop */}
                <div
                  className="absolute inset-0 z-20 rounded-b-2xl bg-gradient-to-b from-paper/95 to-blush/85"
                  style={{ clipPath: 'polygon(0 0, 50% 56%, 100% 0, 100% 100%, 0 100%)' }}
                />

                {/* Lipatan segitiga atas terbuka ke atas */}
                <motion.div
                  initial={{ rotateX: 0 }}
                  animate={{ rotateX: 165 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: 'top center' }}
                  className="absolute inset-x-0 top-0 z-30 h-20"
                >
                  <div
                    className="h-full w-full bg-roseSoft/90 shadow-sm"
                    style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
                  />
                  <div className="absolute left-1/2 bottom-0 flex h-10 w-10 -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-rose-400 text-white shadow">
                    <Heart className="h-4 w-4 fill-white" />
                  </div>
                </motion.div>
              </div>
            </div>
          )}

          {/* Animasi 4: Kupon Voucher Menyebar (Fan-out) */}
          {transitionType === 'vouchers' && (
            <div className="relative flex h-52 w-80 items-center justify-center">
              {VOUCHER_CARDS.map((card, i) => (
                <motion.div
                  key={card.label}
                  initial={{ x: 0, y: 20, rotate: 0, scale: 0.75, opacity: 0 }}
                  animate={{
                    x: card.x,
                    y: card.y,
                    rotate: card.rotate,
                    scale: 1,
                    opacity: 1,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 190,
                    damping: 16,
                    delay: card.delay,
                  }}
                  style={{ zIndex: i === 2 ? 20 : 10 }}
                  className={`absolute flex h-28 w-36 flex-col items-center justify-center rounded-2xl border-2 border-dashed p-3 shadow-book ${card.bg}`}
                >
                  <span className="text-3xl">{card.emoji}</span>
                  <span className="mt-1 font-hand text-xl font-bold leading-tight text-cocoa">
                    {card.label}
                  </span>
                </motion.div>
              ))}
            </div>
          )}

          {/* Animasi 5: Sticky Notes Memantul ke Papan */}
          {transitionType === 'notes' && (
            <div className="w-72 rounded-3xl border-[6px] border-amber-800/45 bg-amber-900/15 p-1.5 shadow-book">
              <div className="cork-surface relative h-44 w-full overflow-hidden rounded-[18px]">
                {STICKY_ITEMS.map((note, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 1.45, y: -28, opacity: 0, rotate: note.rotate * 1.5 }}
                    animate={{ scale: 1, y: 0, opacity: 1, rotate: note.rotate }}
                    transition={{
                      type: 'spring',
                      stiffness: 240,
                      damping: 14,
                      delay: note.delay,
                    }}
                    style={{ left: note.left, top: note.top }}
                    className={`absolute flex h-20 w-16 flex-col items-center rounded-md p-2 shadow-note ${note.color}`}
                  >
                    <span className="-mt-3.5 mb-2 h-3.5 w-3.5 rounded-full bg-rose-400 shadow ring-2 ring-white" />
                    <span className="text-2xl">{note.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="mt-5 font-hand text-2xl font-bold text-cocoa sm:text-3xl"
          >
            {LABELS[transitionType] || 'Membuka halaman...'}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
