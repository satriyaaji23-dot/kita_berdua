import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, RotateCw, Expand } from 'lucide-react';
import { fireLoveConfetti } from '../utils/confetti';
import { optimizeCloudinaryUrl } from '../services/cloudinary';

export default function PolaroidCard({ memory, index, onLike, onZoom }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [justLiked, setJustLiked] = useState(false);

  const tilt = memory.tilt ?? (index % 2 === 0 ? -2.2 : 2.2);
  const imgSrc = optimizeCloudinaryUrl(memory.imageUrl);

  const handleLike = (e) => {
    e.stopPropagation();
    setJustLiked(true);
    fireLoveConfetti();
    onLike(memory.id);
    setTimeout(() => setJustLiked(false), 700);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
      className="perspective-1000 group relative mx-auto w-full max-w-[300px] sm:max-w-[320px]"
    >
      {/* Washi tape tempelan di atas polaroid */}
      <div
        className={`washi-tape pointer-events-none absolute -top-3 left-1/2 z-20 h-7 w-28 -translate-x-1/2 ${
          memory.tapeColor || 'bg-blush'
        } ${index % 2 === 0 ? '-rotate-3' : 'rotate-3'}`}
      />

      {/* Container 3D Flip */}
      <motion.div
        animate={{
          rotateY: isFlipped ? 180 : 0,
          rotateZ: isFlipped ? 0 : tilt,
        }}
        whileHover={{ rotateZ: 0, y: -6 }}
        transition={{ duration: 0.65, type: 'spring', stiffness: 120, damping: 16 }}
        onClick={() => setIsFlipped((prev) => !prev)}
        className="transform-style-3d relative h-[430px] w-full cursor-pointer sm:h-[440px]"
      >
        {/* SISI DEPAN: FOTO POLAROID */}
        <div className="backface-hidden absolute inset-0 flex flex-col overflow-hidden rounded-sm border border-stone-200 bg-white p-3 pb-4 shadow-polaroid sm:p-3.5 sm:pb-5">
          <div className="relative h-[250px] w-full shrink-0 overflow-hidden rounded-[2px] bg-stone-100 sm:h-[275px]">
            <img
              src={imgSrc}
              alt={memory.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              onError={(e) => {
                e.currentTarget.src =
                  'data:image/svg+xml;charset=UTF-8,' +
                  encodeURIComponent(
                    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600"><rect width="600" height="600" fill="#FFE6EE"/><text x="300" y="290" font-size="72" text-anchor="middle">📷</text><text x="300" y="360" font-family="sans-serif" font-size="22" fill="#6E6161" text-anchor="middle">Foto tidak bisa dimuat</text></svg>`
                  );
              }}
            />

            {/* Badge kategori & tombol zoom */}
            <span className="absolute left-2.5 top-2.5 max-w-[calc(100%-1.25rem)] truncate rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-cocoa shadow-sm backdrop-blur-sm">
              {memory.category}
            </span>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onZoom(memory);
              }}
              className="absolute bottom-2.5 right-2.5 rounded-full bg-cocoa/65 p-2 text-white opacity-90 transition hover:bg-cocoa"
              title="Perbesar foto"
            >
              <Expand className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Caption tulisan tangan di bawah polaroid */}
          <div className="mt-2.5 flex min-h-0 flex-1 flex-col justify-between gap-1 px-1">
            <div className="min-w-0">
              <h3 className="line-clamp-2 break-words font-hand text-xl font-bold leading-tight text-cocoa sm:text-2xl">
                {memory.title}
              </h3>
              <p className="truncate text-xs font-semibold text-cocoaLight">{memory.date}</p>
            </div>
            <div className="flex shrink-0 items-center justify-between gap-2 text-[11px] font-semibold text-rose-400">
              <span className="inline-flex items-center gap-1">
                <RotateCw className="h-3 w-3" />
                Klik untuk balik foto
              </span>
              <span className="inline-flex shrink-0 items-center gap-1 text-cocoaLight">
                <Heart className="h-3.5 w-3.5 fill-rose-400 text-rose-400" />
                {memory.likes || 0}
              </span>
            </div>
          </div>
        </div>

        {/* SISI BELAKANG: CERITA & ALASAN DI BALIK MOMEN */}
        <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col overflow-hidden rounded-sm border border-amber-200 bg-paper p-4 shadow-polaroid sm:p-5">
          <div className="flex shrink-0 items-start justify-between gap-2 border-b border-dashed border-roseSoft/50 pb-2.5">
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-rose-400">
                Di balik foto ini
              </p>
              <h3 className="line-clamp-2 break-words font-hand text-xl font-bold leading-tight text-cocoa sm:text-2xl">
                {memory.title}
              </h3>
            </div>
            <span className="max-w-[44%] shrink-0 truncate rounded-full bg-blush/40 px-2.5 py-1 text-[10px] font-bold text-cocoa sm:text-[11px]">
              {memory.date}
            </span>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1">
            <p className="notebook-lines mt-2.5 whitespace-pre-wrap break-words text-xs text-cocoa sm:text-sm">
              {memory.story}
            </p>

            {memory.reasonNote && (
              <div className="mt-3 rounded-xl border border-roseSoft/40 bg-white/85 p-2.5 sm:p-3">
                <p className="text-[11px] font-bold text-rose-500">💖 Reason why I love this moment:</p>
                <p className="mt-0.5 break-words font-hand text-lg leading-snug text-cocoa sm:text-xl">
                  &ldquo;{memory.reasonNote}&rdquo;
                </p>
              </div>
            )}
          </div>

          <div className="mt-2 flex shrink-0 items-center justify-between gap-2 border-t border-dashed border-amber-200/70 pt-2.5">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-cocoaLight">
              <RotateCw className="h-3.5 w-3.5" />
              Balik lagi
            </span>
            <motion.button
              whileTap={{ scale: 1.25 }}
              onClick={handleLike}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold shadow-sm transition ${
                justLiked
                  ? 'bg-rose-500 text-white'
                  : 'bg-blush/50 text-cocoa hover:bg-blush'
              }`}
            >
              <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />
              Suka ({memory.likes || 0})
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
