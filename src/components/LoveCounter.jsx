import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarHeart } from 'lucide-react';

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

export default function LoveCounter({ anniversaryDate }) {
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

  const blocks = [
    { label: 'Hari', value: elapsed.days, bg: 'bg-blush/45' },
    { label: 'Jam', value: elapsed.hours, bg: 'bg-peach/50' },
    { label: 'Menit', value: elapsed.minutes, bg: 'bg-sage/60' },
    { label: 'Detik', value: elapsed.seconds, bg: 'bg-lavender/65' },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      className="mx-auto max-w-3xl px-4 py-8"
    >
      <div className="relative rounded-3xl border-2 border-dashed border-roseSoft/55 bg-white/90 p-5 text-center shadow-note backdrop-blur-sm sm:p-8">
        <div className="washi-tape mx-auto -mt-8 mb-3 h-6 w-28 rotate-1 bg-peach/90 sm:-mt-10" />
        <div className="inline-flex items-center gap-2 text-rose-500">
          <CalendarHeart className="h-5 w-5" />
          <span className="text-xs font-bold uppercase tracking-widest">
            Waktu Kita Bersama
          </span>
        </div>
        <h2 className="mt-1 break-words font-hand text-2xl font-bold text-cocoa sm:text-4xl">
          Sudah sejauh ini kita jalan bareng ✨
        </h2>
        <p className="mt-1 text-xs font-medium text-cocoaLight">
          Terhitung sejak {formattedStart} — dan masih terus bertambah!
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {blocks.map((b) => (
            <div
              key={b.label}
              className={`rounded-2xl ${b.bg} px-3 py-4 shadow-sm transition-transform hover:-translate-y-1`}
            >
              <div className="tabular-nums font-hand text-3xl font-bold text-cocoa sm:text-5xl">
                {String(b.value).padStart(2, '0')}
              </div>
              <div className="mt-0.5 text-xs font-bold uppercase tracking-wider text-cocoaLight">
                {b.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
