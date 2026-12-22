import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Camera, ChevronLeft, ChevronRight, X } from 'lucide-react';
import PolaroidCard from './PolaroidCard';
import { optimizeCloudinaryUrl } from '../services/cloudinary';

const ITEMS_PER_PAGE = 6;

const pageVariants = {
  enter: (direction) => ({
    opacity: 0,
    x: direction >= 0 ? 36 : -36,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction >= 0 ? -36 : 36,
  }),
};

export default function PolaroidGallery({ memories, onLikeMemory }) {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [zoomedMemory, setZoomedMemory] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageDirection, setPageDirection] = useState(1);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(memories.map((m) => m.category).filter(Boolean)));
    return ['Semua', ...unique];
  }, [memories]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'Semua') return memories;
    return memories.filter((m) => m.category === selectedCategory);
  }, [memories, selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));

  useEffect(() => {
    setCurrentPage(1);
    setPageDirection(1);
  }, [selectedCategory]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const pageMemories = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filtered.slice(start, start + ITEMS_PER_PAGE);
  }, [filtered, currentPage]);

  const goToPage = (nextPage) => {
    if (nextPage < 1 || nextPage > totalPages || nextPage === currentPage) return;
    setPageDirection(nextPage > currentPage ? 1 : -1);
    setCurrentPage(nextPage);
  };

  return (
    <section id="gallery" className="mx-auto max-w-6xl px-3 py-8 sm:px-4 sm:py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full bg-peach/55 px-4 py-1 text-xs font-bold uppercase tracking-wider text-cocoa">
          <Camera className="h-3.5 w-3.5 text-cocoa" />
          Galeri Polaroid Kita
        </span>
        <h2 className="mt-2 font-hand text-3xl font-bold text-cocoa sm:text-5xl">
          Kumpulan Momen & Kegiatan Kita Berdua
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-cocoaLight">
          Sentuh atau klik bingkai polaroid mana saja untuk membalik fotonya dan membaca cerita di balik momen itu.
        </p>

        {/* Filter Kategori */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`max-w-full break-words rounded-full px-4 py-2 text-xs font-bold transition ${
                selectedCategory === cat
                  ? 'bg-cocoa text-cream shadow-md'
                  : 'border border-peach bg-white text-cocoaLight hover:bg-peach/35'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Buku Album Terbuka */}
      <div className="mt-8 rounded-[28px] bg-gradient-to-br from-roseSoft/55 via-blush/50 to-peach/50 p-2 shadow-book sm:mt-10 sm:p-3.5">
        <div className="relative overflow-hidden rounded-[22px] border border-amber-200/90 bg-paper px-3 py-6 sm:px-8 sm:py-9">
          {/* Garis lipatan tengah buku (desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-4 left-1/2 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-amber-900/15 to-transparent lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-4 left-1/2 hidden w-12 -translate-x-1/2 bg-gradient-to-r from-transparent via-amber-900/[0.04] to-transparent lg:block"
          />

          {/* Header halaman buku */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-roseSoft/45 pb-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-cocoaLight">
              <BookOpen className="h-3.5 w-3.5 text-rose-400" />
              Album Kenangan — {selectedCategory}
            </span>
            <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold text-cocoa shadow-sm">
              Halaman {currentPage} / {totalPages}
            </span>
          </div>

          {/* Grid Polaroid dengan animasi geser halaman */}
          <AnimatePresence mode="wait" custom={pageDirection}>
            <motion.div
              key={`${selectedCategory}-${currentPage}`}
              custom={pageDirection}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3"
            >
              {pageMemories.length > 0 ? (
                pageMemories.map((memory, index) => (
                  <PolaroidCard
                    key={memory.id}
                    memory={memory}
                    index={index}
                    onLike={onLikeMemory}
                    onZoom={setZoomedMemory}
                  />
                ))
              ) : (
                <div className="col-span-full py-12 text-center">
                  <p className="font-hand text-3xl font-bold text-cocoaLight">
                    Belum ada foto di kategori ini 📸
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigasi Pagination Halaman Buku */}
          {totalPages > 1 && (
            <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-roseSoft/45 pt-5">
              <button
                type="button"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="inline-flex items-center gap-1.5 rounded-full border border-blush bg-white px-4 py-2 text-xs font-bold text-cocoa shadow-sm transition hover:bg-blush/35 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
                Halaman Sebelumnya
              </button>

              <span className="text-xs font-bold text-cocoaLight">
                {currentPage} dari {totalPages}
              </span>

              <button
                type="button"
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="inline-flex items-center gap-1.5 rounded-full bg-rose-400 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-rose-500 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Halaman Berikutnya
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Modal untuk Perbesar Foto */}
      <AnimatePresence>
        {zoomedMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedMemory(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-cocoa/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-4 shadow-2xl"
            >
              <button
                onClick={() => setZoomedMemory(null)}
                className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-2 text-cocoa shadow hover:bg-blush/50"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={optimizeCloudinaryUrl(zoomedMemory.imageUrl)}
                alt={zoomedMemory.title}
                className="max-h-[65vh] w-full rounded-lg object-contain bg-stone-50"
              />
              <div className="mt-3 px-1">
                <h3 className="break-words font-hand text-2xl font-bold text-cocoa sm:text-3xl">
                  {zoomedMemory.title}
                </h3>
                <p className="break-words text-xs font-bold text-rose-400">
                  {zoomedMemory.date}
                </p>
                <p className="mt-2 whitespace-pre-wrap break-words text-sm text-cocoaLight">
                  {zoomedMemory.story}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
