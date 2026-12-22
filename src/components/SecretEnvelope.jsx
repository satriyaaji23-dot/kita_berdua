import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, MailOpen } from 'lucide-react';
import { fireCelebrationBurst } from '../utils/confetti';

export default function SecretEnvelope({ letter }) {
  const [hugCount, setHugCount] = useState(0);

  const handleSendHug = () => {
    fireCelebrationBurst();
    setHugCount((c) => c + 1);
  };

  return (
    <section id="letter" className="mx-auto max-w-3xl px-4 py-10 sm:py-12">
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-lavender/70 px-4 py-1 text-xs font-bold uppercase tracking-wider text-cocoa">
          <MailOpen className="h-3.5 w-3.5" />
          Amplop Rahasia
        </span>
        <h2 className="mt-2 font-hand text-3xl font-bold text-cocoa sm:text-5xl">
          Surat Kecil Buat Kamu 💌
        </h2>
        <p className="mt-1 text-sm text-cocoaLight">
          Baca pelan-pelan yaa, semua kata ini tulus buat kamu, Dinda.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 26, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative mt-10 w-full rounded-3xl border-2 border-roseSoft/60 bg-paper p-5 shadow-polaroid sm:p-10"
      >
        <div className="washi-tape mx-auto -mt-9 mb-5 h-7 w-32 -rotate-1 bg-lavender/90 sm:-mt-12" />

        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-roseSoft/50 pb-4">
          <div className="flex min-w-0 items-center gap-2 text-rose-500">
            <MailOpen className="h-5 w-5 shrink-0" />
            <span className="break-words text-xs font-bold uppercase tracking-wider">
              Terbuka Khusus Untuk Dinda
            </span>
          </div>
          <span className="shrink-0 rounded-full bg-blush/40 px-3 py-1 text-[11px] font-bold text-cocoa">
            Dengan penuh cinta 💖
          </span>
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

        {/* Tombol Peluk Virtual */}
        <div className="mt-8 flex flex-col items-center gap-2 border-t border-dashed border-roseSoft/45 pt-6 text-center">
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            onClick={handleSendHug}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-400 to-roseSoft px-6 py-3 text-sm font-bold text-white shadow-lg shadow-roseSoft/35 transition hover:brightness-105"
          >
            <Heart className="h-4 w-4 fill-white" />
            Kirim Peluk Virtual! 🤗💖
          </motion.button>

          {hugCount > 0 && (
            <motion.p
              key={hugCount}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs font-bold text-rose-500"
            >
              Peluk hangat sudah terkirim! 🥰 ({hugCount}x peluk)
            </motion.p>
          )}
        </div>
      </motion.div>
    </section>
  );
}
