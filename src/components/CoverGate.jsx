import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { SCRAPBOOK_CONFIG } from '../config/scrapbookConfig';
import { fireCelebrationBurst } from '../utils/confetti';

const RUNAWAY_TEXTS = [
  'Nggak mau 😝',
  'Eits, nggak bisa!',
  'Yakin nih nggak mau?',
  'Coba tangkep dong wlee 😜',
  'Klik "Mau banget!" ajaa 💖',
  'Tombol ini lagi mogok 🏃‍♂️',
];

export default function CoverGate({ onOpen }) {
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [dodgeCount, setDodgeCount] = useState(0);

  const dodgeButton = () => {
    const maxX = window.innerWidth < 500 ? 55 : 150;
    const maxY = window.innerWidth < 500 ? 40 : 95;
    const randomX = Math.floor((Math.random() - 0.5) * 2 * maxX);
    const randomY = Math.floor((Math.random() - 0.5) * 2 * maxY);
    setNoPos({ x: randomX, y: randomY });
    setDodgeCount((c) => c + 1);
  };

  const handleAccept = () => {
    fireCelebrationBurst();
    onOpen();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.06, filter: 'blur(6px)' }}
      transition={{ duration: 0.55 }}
      className="relative z-10 flex min-h-screen items-center justify-center px-4 py-10"
    >
      {/* Sampul Scrapbook */}
      <motion.div
        initial={{ y: 30, opacity: 0, rotate: -1.5 }}
        animate={{ y: 0, opacity: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 110, damping: 14 }}
        className="relative w-full max-w-lg rounded-3xl border-2 border-blush/70 bg-paper p-5 text-center shadow-polaroid sm:p-10"
      >
        {/* Washi tape hiasan atas */}
        <div className="washi-tape mx-auto -mt-9 mb-5 h-7 w-36 -rotate-2 bg-blush/90 sm:-mt-11" />

        {/* Stiker karakter lucu memantul */}
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [-2, 3, -2] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-blush/60 to-peach/60 text-5xl shadow-md"
        >
          🧸
        </motion.div>

        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-blush/35 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cocoa">
          <Sparkles className="h-3.5 w-3.5 text-roseSoft" />
          Digital Scrapbook Spesial
        </div>

        <h1 className="break-words font-hand text-3xl font-bold leading-tight text-cocoa sm:text-5xl">
          Hai, {SCRAPBOOK_CONFIG.partnerName}!
        </h1>

        <p className="mx-auto mt-3 max-w-md break-words text-sm font-medium leading-relaxed text-cocoaLight sm:text-base">
          Aku punya buku kenangan kecil buat kamu. Sebelum dibuka, jawab jujur dulu yaa...
        </p>

        <div className="my-6 rounded-2xl border border-dashed border-roseSoft/60 bg-white/85 px-4 py-4">
          <p className="break-words font-hand text-xl font-bold text-rose-500 sm:text-3xl">
            &ldquo;Mau tahu nggak alasan kenapa aku sayang banget sama kamu?&rdquo;
          </p>
        </div>

        {/* Tombol Interaktif */}
        <div className="relative mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <motion.button
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.94 }}
            onClick={handleAccept}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-400 to-roseSoft px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-roseSoft/40 transition hover:brightness-105"
          >
            <Heart className="h-4 w-4 fill-white" />
            Mau banget! 💖
          </motion.button>

          <motion.button
            animate={{ x: noPos.x, y: noPos.y }}
            transition={{ type: 'spring', stiffness: 320, damping: 18 }}
            onMouseEnter={dodgeButton}
            onClick={dodgeButton}
            className="rounded-full border-2 border-cocoa/15 bg-white px-5 py-3 text-sm font-semibold text-cocoaLight shadow-sm"
          >
            {RUNAWAY_TEXTS[dodgeCount % RUNAWAY_TEXTS.length]}
          </motion.button>
        </div>

        {dodgeCount >= 2 && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 text-xs font-semibold text-rose-400"
          >
            Hehe udah ketebak pasti penasaran kan? Klik tombol pink ajaa 🤭
          </motion.p>
        )}
      </motion.div>
    </motion.div>
  );
}
