import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Shuffle, Sparkles } from 'lucide-react';
import { fireLoveConfetti } from '../utils/confetti';

export default function ReasonsSection({ reasons, onToggleFavorite }) {
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [spotlightReason, setSpotlightReason] = useState(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(reasons.map((r) => r.category).filter(Boolean)));
    return ['Semua', ...unique];
  }, [reasons]);

  const filteredReasons = useMemo(() => {
    if (activeCategory === 'Semua') return reasons;
    return reasons.filter((r) => r.category === activeCategory);
  }, [reasons, activeCategory]);

  const pickRandomReason = () => {
    if (!reasons.length) return;
    const random = reasons[Math.floor(Math.random() * reasons.length)];
    setSpotlightReason(random);
    fireLoveConfetti({ x: 0.5, y: 0.45 });
  };

  return (
    <section id="reasons" className="mx-auto max-w-5xl px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blush/40 px-4 py-1 text-xs font-bold uppercase tracking-wider text-cocoa">
          <Sparkles className="h-3.5 w-3.5 text-rose-500" />
          Reason Why I Love You
        </span>
        <h2 className="mt-2 font-hand text-3xl font-bold text-cocoa sm:text-5xl">
          Alasan Kenapa Aku Sayang Kamu, Dinda
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-cocoaLight">
          Klik tombol hati di alasan favorit kamu, atau klik tombol acak kalau mau baca 1 alasan kejutan hari ini.
        </p>

        {/* Filter + Tombol Surprise */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                activeCategory === cat
                  ? 'bg-cocoa text-cream shadow-md'
                  : 'border border-blush/80 bg-white text-cocoaLight hover:bg-blush/25'
              }`}
            >
              {cat}
            </button>
          ))}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={pickRandomReason}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-rose-400 to-roseSoft px-4 py-2 text-xs font-bold text-white shadow-md"
          >
            <Shuffle className="h-3.5 w-3.5" />
            Acak 1 Alasan!
          </motion.button>
        </div>
      </motion.div>

      {/* Kartu Spotlight Acak */}
      <AnimatePresence>
        {spotlightReason && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: -10 }}
            className="mx-auto mt-7 max-w-xl rounded-3xl border-2 border-roseSoft bg-gradient-to-br from-white to-blush/20 p-5 text-center shadow-polaroid sm:p-6"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-rose-500">
              ✨ Alasan Kejutan Untukmu Hari Ini ✨
            </p>
            <h3 className="mt-2 break-words font-hand text-2xl font-bold text-cocoa sm:text-3xl">
              {spotlightReason.title}
            </h3>
            <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-cocoaLight">
              &ldquo;{spotlightReason.description}&rdquo;
            </p>
            <button
              onClick={() => setSpotlightReason(null)}
              className="mt-4 text-xs font-bold text-rose-400 underline hover:text-rose-500"
            >
              Tutup kartu kejutan
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grid Kartu Kertas Notebook */}
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filteredReasons.map((reason, idx) => (
            <motion.article
              layout
              key={reason.id}
              initial={{ opacity: 0, y: 24, rotate: idx % 2 === 0 ? -1.2 : 1.2 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35 }}
              className="relative flex min-w-0 flex-col justify-between rounded-2xl border border-amber-200/80 bg-paper p-5 pt-7 shadow-note"
            >
              {/* Washi tape */}
              <div
                className={`washi-tape absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 ${
                  reason.tapeColor || 'bg-blush'
                } ${idx % 2 === 0 ? '-rotate-2' : 'rotate-2'}`}
              />

              <div className="min-w-0">
                <div className="flex min-w-0 items-center justify-between gap-2">
                  <span className="max-w-[calc(100%-2.5rem)] truncate rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-cocoaLight shadow-sm">
                    #{idx + 1} · {reason.category}
                  </span>
                  <motion.button
                    whileTap={{ scale: 1.35 }}
                    onClick={() => {
                      if (!reason.isFavorited) fireLoveConfetti();
                      onToggleFavorite(reason.id, !reason.isFavorited);
                    }}
                    className="shrink-0 rounded-full p-1.5 transition hover:bg-blush/30"
                    title="Tandai alasan favorit"
                  >
                    <Heart
                      className={`h-5 w-5 transition ${
                        reason.isFavorited
                          ? 'fill-rose-500 text-rose-500'
                          : 'text-cocoaLight/50'
                      }`}
                    />
                  </motion.button>
                </div>

                <h3 className="mt-3 break-words font-hand text-xl font-bold leading-snug text-cocoa sm:text-2xl">
                  {reason.title}
                </h3>
                <p className="notebook-lines mt-2 whitespace-pre-wrap break-words text-sm text-cocoaLight">
                  {reason.description}
                </p>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
