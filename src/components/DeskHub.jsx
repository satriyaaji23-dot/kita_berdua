import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarHeart, Heart, Lock, Sparkles } from 'lucide-react';
import { SCRAPBOOK_CONFIG } from '../config/scrapbookConfig';

function calculateElapsed(startDateStr) {
  const start = new Date(startDateStr).getTime();
  const now = Date.now();
  const diff = Math.max(0, now - start);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds };
}

export default function DeskHub({ settings, counts, onSelectRoom, onOpenAdmin }) {
  const anniversaryDate = settings?.anniversaryDate || SCRAPBOOK_CONFIG.anniversaryDate;
  const [elapsed, setElapsed] = useState(() => calculateElapsed(anniversaryDate));

  useEffect(() => {
    setElapsed(calculateElapsed(anniversaryDate));
    const timer = setInterval(() => {
      setElapsed(calculateElapsed(anniversaryDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [anniversaryDate]);

  const formattedStart = new Date(anniversaryDate).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const counterItems = [
    { label: 'Hari', value: elapsed.days, bg: 'bg-blush/50' },
    { label: 'Jam', value: elapsed.hours, bg: 'bg-peach/55' },
    { label: 'Menit', value: elapsed.minutes, bg: 'bg-sage/65' },
    { label: 'Detik', value: elapsed.seconds, bg: 'bg-lavender/70' },
  ];

  const deskObjects = [
    {
      id: 'gallery',
      title: 'Buku Album Polaroid',
      subtitle: 'Buka lembaran foto & cerita di balik momen kita.',
      badge: `${counts?.memories ?? 0} Foto`,
      badgeStyle: 'bg-blush/55 text-cocoa',
      tilt: '-rotate-1',
      illustration: (
        <div className="perspective-1000 relative mx-auto flex h-32 w-36 items-center justify-center">
          {/* Bayangan dasar buku */}
          <div className="absolute bottom-1 h-4 w-28 rounded-full bg-cocoa/15 blur-sm" />
          {/* Wrapper buku */}
          <div className="relative h-28 w-24">
            {/* Halaman dalam krem */}
            <div className="absolute inset-y-0.5 left-1 right-0 rounded-r-md border border-amber-200 bg-paper shadow-inner">
              <div className="mt-4 ml-2 h-8 w-14 rounded-sm border border-stone-200 bg-white p-0.5 shadow-sm">
                <div className="h-5 w-full rounded-[1px] bg-gradient-to-br from-peach/70 to-blush/70" />
              </div>
              <div className="mx-2 mt-2 space-y-1">
                <div className="h-1 w-full rounded bg-roseSoft/30" />
                <div className="h-1 w-4/5 rounded bg-roseSoft/25" />
              </div>
            </div>
            {/* Pita pembatas */}
            <div
              className="absolute -bottom-2 right-5 z-20 h-6 w-3 bg-rose-400 shadow-sm"
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 75%, 0 100%)' }}
            />
            {/* Sampul depan pink yang sedikit terbuka saat hover */}
            <div className="origin-left absolute inset-0 z-10 flex flex-col items-center justify-center rounded-l-sm rounded-r-lg border-l-[6px] border-rose-500/80 bg-gradient-to-br from-rose-300 via-blush to-roseSoft shadow-md transition-transform duration-500 ease-out group-hover:[transform:rotateY(-28deg)]">
              <div className="mb-1 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-sm shadow-sm">
                📸
              </div>
              <span className="px-1 text-center font-hand text-base font-bold leading-none text-cocoa">
                Album Kita
              </span>
              <div className="mt-1.5 h-0.5 w-10 rounded-full bg-white/70" />
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'reasons',
      title: 'Toples Alasan Sayang',
      subtitle: 'Ambil alasan manis kenapa aku sayang banget sama kamu.',
      badge: `${counts?.reasons ?? 0} Alasan`,
      badgeStyle: 'bg-peach/65 text-cocoa',
      tilt: 'rotate-1',
      illustration: (
        <div className="relative mx-auto flex h-32 w-36 items-center justify-center">
          <div className="absolute bottom-1 h-4 w-24 rounded-full bg-cocoa/15 blur-sm" />
          <div className="relative mt-3 flex flex-col items-center">
            {/* Tutup kayu toples yang terangkat saat hover */}
            <div className="z-20 flex flex-col items-center transition-transform duration-500 ease-out group-hover:-translate-y-3 group-hover:-rotate-6">
              <div className="h-3 w-12 rounded-t-md border border-amber-700/30 bg-gradient-to-b from-amber-500 to-amber-700 shadow-sm" />
              <div className="h-2.5 w-16 rounded-md border border-amber-800/30 bg-gradient-to-b from-amber-600 to-amber-800 shadow" />
            </div>
            {/* Leher kaca */}
            <div className="z-10 -mt-0.5 h-2.5 w-14 border-x-2 border-white/80 bg-white/40" />
            {/* Badan toples kaca */}
            <div className="relative -mt-0.5 flex h-20 w-20 flex-wrap items-end justify-center gap-0.5 overflow-hidden rounded-[22px] border-2 border-white/90 bg-gradient-to-br from-white/75 via-blush/20 to-peach/25 p-2 shadow-inner backdrop-blur-sm">
              {/* Kilau kaca */}
              <div className="pointer-events-none absolute left-2 top-2 h-12 w-2 rounded-full bg-white/70" />
              <span className="text-base leading-none transition-transform duration-300 group-hover:-translate-y-1">
                💖
              </span>
              <span className="text-sm leading-none transition-transform duration-300 delay-75 group-hover:-translate-y-2">
                ✨
              </span>
              <span className="text-base leading-none transition-transform duration-300 group-hover:-translate-y-1.5">
                💕
              </span>
              <span className="text-sm leading-none transition-transform duration-300 delay-100 group-hover:-translate-y-1">
                🌸
              </span>
              <span className="text-base leading-none transition-transform duration-300 delay-75 group-hover:-translate-y-2">
                💗
              </span>
              <span className="text-xs leading-none transition-transform duration-300 group-hover:-translate-y-1">
                ⭐
              </span>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'letter',
      title: 'Amplop Surat Rahasia',
      subtitle: 'Surat hangat khusus buat dibaca kapan pun kamu rindu.',
      badge: '1 Surat Rahasia',
      badgeStyle: 'bg-lavender/80 text-cocoa',
      tilt: '-rotate-1',
      illustration: (
        <div className="relative mx-auto flex h-32 w-36 items-center justify-center">
          <div className="absolute bottom-2 h-4 w-28 rounded-full bg-cocoa/15 blur-sm" />
          <div className="relative h-20 w-32 overflow-hidden rounded-xl border-2 border-roseSoft/60 bg-gradient-to-b from-paper to-blush/40 shadow-md transition-transform duration-300 group-hover:-rotate-2 group-hover:scale-105">
            {/* Lipatan segitiga atas */}
            <div
              className="absolute inset-x-0 top-0 h-12 bg-blush/85 transition-transform duration-300 origin-top group-hover:-translate-y-0.5"
              style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
            />
            {/* Garis bawah halus */}
            <div
              className="absolute inset-x-0 bottom-0 h-10 bg-white/45"
              style={{ clipPath: 'polygon(0 100%, 50% 25%, 100% 100%)' }}
            />
            {/* Segel hati wax */}
            <div className="absolute left-1/2 top-[46%] z-10 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-rose-400 text-white shadow-md transition-transform duration-300 group-hover:scale-110">
              <Heart className="h-4 w-4 fill-white" />
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'vouchers',
      title: 'Tiket Voucher Kencan',
      subtitle: 'Kumpulan kupon manis yang siap kamu klaim kapan saja.',
      badge: `${counts?.vouchers ?? 0} Kupon`,
      badgeStyle: 'bg-sage/75 text-cocoa',
      tilt: 'rotate-1',
      illustration: (
        <div className="relative mx-auto flex h-32 w-36 items-center justify-center">
          <div className="absolute bottom-2 h-4 w-28 rounded-full bg-cocoa/15 blur-sm" />
          <div className="relative h-20 w-28">
            {/* Kupon kiri (peach) */}
            <div className="absolute inset-0 flex items-center justify-center rounded-xl border-2 border-dashed border-amber-300 bg-peach/90 shadow-sm transition-transform duration-500 ease-out -rotate-6 -translate-x-2 group-hover:-rotate-[16deg] group-hover:-translate-x-5">
              <span className="text-xl">🍦</span>
            </div>
            {/* Kupon kanan (sage) */}
            <div className="absolute inset-0 flex items-center justify-center rounded-xl border-2 border-dashed border-emerald-300 bg-sage/90 shadow-sm transition-transform duration-500 ease-out rotate-6 translate-x-2 group-hover:rotate-[16deg] group-hover:translate-x-5">
              <span className="text-xl">🎬</span>
            </div>
            {/* Kupon tengah (blush) */}
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-roseSoft bg-blush/95 px-2 shadow-md transition-transform duration-500 ease-out group-hover:-translate-y-2">
              <span className="text-2xl leading-none">🎟️</span>
              <span className="mt-0.5 font-hand text-base font-bold leading-none text-cocoa">
                Klaim Date!
              </span>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'notes',
      title: 'Papan Sticky Notes Kita',
      subtitle: 'Tulis pesan balasan, cerita random, atau request kencan.',
      badge: `${counts?.notes ?? 0} Catatan`,
      badgeStyle: 'bg-amber-100 text-cocoa',
      tilt: '-rotate-1',
      illustration: (
        <div className="relative mx-auto flex h-32 w-36 items-center justify-center">
          <div className="absolute bottom-2 h-4 w-28 rounded-full bg-cocoa/15 blur-sm" />
          {/* Papan gabus mini berbingkai kayu */}
          <div className="w-32 rounded-xl border-[5px] border-amber-800/45 bg-amber-900/15 p-0.5 shadow-md">
            <div className="cork-surface relative h-20 w-full rounded-md p-1.5">
              {/* Note 1 */}
              <div className="absolute left-2 top-2.5 h-10 w-9 -rotate-6 rounded-[2px] bg-amber-100 shadow-sm transition-transform duration-300 group-hover:-rotate-12 group-hover:-translate-y-0.5">
                <span className="mx-auto -mt-1 block h-2 w-2 rounded-full bg-rose-400 shadow-sm" />
                <div className="mx-1.5 mt-2 space-y-1">
                  <div className="h-0.5 rounded bg-cocoa/25" />
                  <div className="h-0.5 w-3/4 rounded bg-cocoa/20" />
                </div>
              </div>
              {/* Note 2 */}
              <div className="absolute left-1/2 top-5 z-10 h-10 w-9 -translate-x-1/2 rotate-3 rounded-[2px] bg-pink-100 shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:-translate-y-1">
                <span className="mx-auto -mt-1 block h-2 w-2 rounded-full bg-amber-500 shadow-sm" />
                <span className="mt-1 block text-center text-xs">💖</span>
              </div>
              {/* Note 3 */}
              <div className="absolute right-2 top-2 h-10 w-9 rotate-6 rounded-[2px] bg-emerald-100 shadow-sm transition-transform duration-300 group-hover:rotate-12 group-hover:-translate-y-0.5">
                <span className="mx-auto -mt-1 block h-2 w-2 rounded-full bg-rose-400 shadow-sm" />
                <div className="mx-1.5 mt-2 space-y-1">
                  <div className="h-0.5 rounded bg-cocoa/25" />
                  <div className="h-0.5 w-2/3 rounded bg-cocoa/20" />
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="relative z-10 mx-auto max-w-5xl px-4 py-8 sm:py-12">
      {/* Header Sambutan + Mini Counter */}
      <motion.header
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blush/40 px-4 py-1 text-xs font-bold text-cocoa">
          <Sparkles className="h-3.5 w-3.5 text-rose-500" />
          Meja Kenangan Spesial
        </span>
        <h1 className="mt-3 break-words font-hand text-4xl font-bold leading-tight text-cocoa sm:text-5xl">
          Selamat Datang di Meja Kenangan,{' '}
          <span className="text-rose-500">{SCRAPBOOK_CONFIG.partnerName}</span>
        </h1>
        <p className="mx-auto mt-2 max-w-xl break-words text-sm leading-relaxed text-cocoaLight sm:text-base">
          Pilih dan klik salah satu benda di atas meja ini untuk membuka kenangan kita ✨
        </p>

        {/* Mini Realtime Love Counter Widget */}
        <div className="mx-auto mt-6 max-w-md rounded-3xl border border-dashed border-roseSoft/60 bg-white/90 px-4 py-3.5 shadow-note backdrop-blur-sm sm:px-5">
          <div className="flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-500">
            <CalendarHeart className="h-3.5 w-3.5" />
            <span>Waktu Kita Bersama</span>
          </div>
          <div className="mt-2.5 grid grid-cols-4 gap-2">
            {counterItems.map((item) => (
              <div
                key={item.label}
                className={`rounded-xl ${item.bg} px-1.5 py-2 text-center shadow-sm`}
              >
                <div className="tabular-nums font-hand text-2xl font-bold leading-none text-cocoa sm:text-3xl">
                  {String(item.value).padStart(2, '0')}
                </div>
                <div className="mt-0.5 text-[10px] font-bold uppercase tracking-wide text-cocoaLight">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[11px] font-medium text-cocoaLight">
            Sejak {formattedStart} — dan masih terus bertambah 💖
          </p>
        </div>
      </motion.header>

      {/* Meja Kenangan dengan 5 Objek Interaktif */}
      <section className="relative mt-10 rounded-[2rem] border-2 border-amber-200/70 bg-gradient-to-b from-paper/90 to-peach/20 p-5 shadow-note backdrop-blur-sm sm:p-8">
        {/* Washi tape hiasan meja */}
        <div className="washi-tape pointer-events-none mx-auto -mt-8 mb-5 h-6 w-32 -rotate-1 bg-peach/90 sm:-mt-11 sm:mb-7" />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {deskObjects.map((obj, idx) => (
            <motion.button
              key={obj.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              whileHover={{ y: -6, rotate: 0 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelectRoom(obj.id)}
              className={`group flex min-w-0 flex-col items-center rounded-3xl border border-blush/60 bg-white/95 p-5 text-center shadow-note transition-shadow hover:shadow-polaroid ${obj.tilt} ${
                idx === 3 ? 'lg:col-span-1' : ''
              }`}
            >
              <span
                className={`mb-2 inline-flex rounded-full px-3 py-0.5 text-[11px] font-bold ${obj.badgeStyle}`}
              >
                {obj.badge}
              </span>

              {obj.illustration}

              <h2 className="mt-2 break-words font-hand text-2xl font-bold leading-tight text-cocoa sm:text-[26px]">
                {obj.title}
              </h2>
              <p className="mt-1 break-words text-xs leading-relaxed text-cocoaLight">
                {obj.subtitle}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-cream px-3 py-1 text-[11px] font-bold text-rose-500 transition group-hover:bg-blush/40">
                Buka →
              </span>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mx-auto mt-10 max-w-4xl px-2 text-center">
        <div className="border-t border-dashed border-blush pt-6">
          <p className="inline-flex flex-wrap items-center justify-center gap-1.5 font-hand text-xl font-bold text-cocoa sm:text-2xl">
            Dibuat dengan penuh{' '}
            <Heart className="h-4 w-4 fill-rose-500 text-rose-500" /> untuk{' '}
            {SCRAPBOOK_CONFIG.partnerName}
          </p>
          <div className="mt-3">
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold text-cocoaLight/60 transition hover:bg-blush/30 hover:text-cocoa"
            >
              <Lock className="h-3 w-3" />
              Admin Scrapbook
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
