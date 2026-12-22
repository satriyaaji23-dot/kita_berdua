import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, X } from 'lucide-react';
import PolaroidCard from './PolaroidCard';
import { optimizeCloudinaryUrl } from '../services/cloudinary';

export default function PolaroidGallery({ memories, onLikeMemory }) {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [zoomedMemory, setZoomedMemory] = useState(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(memories.map((m) => m.category).filter(Boolean)));
    return ['Semua', ...unique];
  }, [memories]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'Semua') return memories;
    return memories.filter((m) => m.category === selectedCategory);
  }, [memories, selectedCategory]);

  return (
    <section id="gallery" className="mx-auto max-w-6xl px-4 py-14">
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

      {/* Grid Polaroid */}
      <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((memory, index) => (
          <PolaroidCard
            key={memory.id}
            memory={memory}
            index={index}
            onLike={onLikeMemory}
            onZoom={setZoomedMemory}
          />
        ))}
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
