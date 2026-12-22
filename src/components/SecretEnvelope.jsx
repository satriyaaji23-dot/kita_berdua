import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail, MailOpen, Heart } from 'lucide-react';
import { fireCelebrationBurst } from '../utils/confetti';

export default function SecretEnvelope({ letter }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    if (!isOpen) fireCelebrationBurst();
    setIsOpen((prev) => !prev);
  };

  return (
    <section id="letter" className="mx-auto max-w-3xl px-4 py-14">
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-lavender/70 px-4 py-1 text-xs font-bold uppercase tracking-wider text-cocoa">
          <Mail className="h-3.5 w-3.5" />
          Amplop Rahasia
        </span>
        <h2 className="mt-2 font-hand text-3xl font-bold text-cocoa sm:text-5xl">
          Ada Surat Kecil Buat Kamu 💌
        </h2>
        <p className="mt-1 text-sm text-cocoaLight">
          Klik amplop di bawah ini buat buka isinya ya, Dinda.
        </p>
      </div>

      <div className="mt-8 flex flex-col items-center">
        {/* Amplop Interaktif */}
        {!isOpen && (
          <motion.button
            whileHover={{ scale: 1.04, rotate: -1 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleToggle}
            className="group relative flex h-52 w-full max-w-md flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-roseSoft/70 bg-gradient-to-b from-blush/55 to-paper px-4 text-center shadow-polaroid"
          >
            {/* Segitiga lipatan amplop */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-blush/70"
              style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
            />
            <motion.div
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="relative z-10 mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-rose-400 text-white shadow-lg"
            >
              <Heart className="h-6 w-6 fill-white" />
            </motion.div>
            <p className="relative z-10 mt-4 font-hand text-xl font-bold text-cocoa sm:text-2xl">
              Klik untuk buka amplop ✨
            </p>
          </motion.button>
        )}

        {/* Isi Surat yang Muncul */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 120, damping: 16 }}
              className="relative w-full rounded-3xl border-2 border-roseSoft/60 bg-paper p-5 shadow-polaroid sm:p-10"
            >
              <div className="washi-tape mx-auto -mt-9 mb-5 h-7 w-32 -rotate-1 bg-lavender/90 sm:-mt-12" />

              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-roseSoft/50 pb-4">
                <div className="flex min-w-0 items-center gap-2 text-rose-500">
                  <MailOpen className="h-5 w-5 shrink-0" />
                  <span className="break-words text-xs font-bold uppercase tracking-wider">
                    Terbuka Khusus Untuk Dinda
                  </span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="shrink-0 text-xs font-bold text-cocoaLight underline hover:text-rose-500"
                >
                  Lipat kembali
                </button>
              </div>

              <div className="notebook-lines mt-5 space-y-4 text-sm text-cocoa sm:text-base">
                <p className="break-words font-hand text-2xl font-bold text-rose-500 sm:text-3xl">
                  {letter.greeting}
                </p>
                {letter.paragraphs.map((p, idx) => (
                  <p key={idx} className="whitespace-pre-wrap break-words leading-relaxed">
                    {p}
                  </p>
                ))}
                <div className="pt-4 text-right">
                  <p className="break-words text-sm text-cocoaLight">{letter.closing}</p>
                  <p className="break-words font-hand text-2xl font-bold text-cocoa sm:text-3xl">
                    {letter.signature} 💖
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
