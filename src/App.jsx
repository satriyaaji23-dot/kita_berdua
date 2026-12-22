import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Lock, Sparkles } from 'lucide-react';
import FloatingDoodles from './components/FloatingDoodles';
import MusicPlayer from './components/MusicPlayer';
import CoverGate from './components/CoverGate';
import LoveCounter from './components/LoveCounter';
import ReasonsSection from './components/ReasonsSection';
import PolaroidGallery from './components/PolaroidGallery';
import SecretEnvelope from './components/SecretEnvelope';
import VoucherSection from './components/VoucherSection';
import GuestbookNotes from './components/GuestbookNotes';
import AdminPanel from './components/AdminPanel';
import { SCRAPBOOK_CONFIG } from './config/scrapbookConfig';
import {
  addNote,
  claimVoucher,
  fetchMemories,
  fetchNotes,
  fetchReasons,
  fetchSettings,
  fetchVouchers,
  likeMemory,
  toggleReasonFavorite,
} from './services/scrapbookService';

export default function App() {
  const [isAdminRoute, setIsAdminRoute] = useState(
    () => window.location.pathname.toLowerCase().startsWith('/admin')
  );
  const [isOpened, setIsOpened] = useState(false);

  const [reasons, setReasons] = useState([]);
  const [memories, setMemories] = useState([]);
  const [vouchers, setVouchers] = useState([]);
  const [notes, setNotes] = useState([]);
  const [settings, setSettings] = useState({
    anniversaryDate: SCRAPBOOK_CONFIG.anniversaryDate,
    letter: SCRAPBOOK_CONFIG.defaultLetter,
  });

  const loadAllData = useCallback(async () => {
    const [r, m, v, n, s] = await Promise.all([
      fetchReasons(),
      fetchMemories(),
      fetchVouchers(),
      fetchNotes(),
      fetchSettings(),
    ]);
    setReasons(r);
    setMemories(m);
    setVouchers(v);
    setNotes(n);
    setSettings(s);
  }, []);

  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  const openAdmin = () => {
    window.history.pushState({}, '', '/admin');
    setIsAdminRoute(true);
  };

  const exitAdmin = () => {
    window.history.pushState({}, '', '/');
    setIsAdminRoute(false);
  };

  const handleToggleFavorite = async (id, nextVal) => {
    setReasons((prev) =>
      prev.map((r) => (r.id === id ? { ...r, isFavorited: nextVal } : r))
    );
    await toggleReasonFavorite(id, nextVal);
  };

  const handleLikeMemory = async (id) => {
    setMemories((prev) =>
      prev.map((m) => (m.id === id ? { ...m, likes: (m.likes || 0) + 1 } : m))
    );
    await likeMemory(id);
  };

  const handleClaimVoucher = async (id) => {
    const claimedAt = await claimVoucher(id);
    setVouchers((prev) =>
      prev.map((v) => (v.id === id ? { ...v, isClaimed: true, claimedAt } : v))
    );
  };

  const handleAddNote = async (noteData) => {
    const created = await addNote(noteData);
    setNotes((prev) => [created, ...prev]);
  };

  if (isAdminRoute) {
    return (
      <div className="relative min-h-screen overflow-x-clip">
        <FloatingDoodles />
        <AdminPanel
          reasons={reasons}
          memories={memories}
          vouchers={vouchers}
          notes={notes}
          settings={settings}
          onReload={loadAllData}
          onExit={exitAdmin}
        />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-x-clip pb-24">
      <FloatingDoodles />
      <MusicPlayer />

      <AnimatePresence mode="wait">
        {!isOpened ? (
          <CoverGate key="cover" onOpen={() => setIsOpened(true)} />
        ) : (
          <motion.main
            key="scrapbook"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10"
          >
            {/* Navbar Ringkas Melayang */}
            <header className="sticky top-2.5 z-30 mx-auto max-w-2xl px-3 sm:top-3 sm:px-4">
              <nav className="flex items-center justify-between gap-2 rounded-full border border-blush/70 bg-white/90 px-3 py-2 shadow-note backdrop-blur-md sm:px-4 sm:py-2.5">
                <span className="shrink-0 whitespace-nowrap font-hand text-xl font-bold text-rose-500 sm:text-2xl">
                  Untuk Dinda 💖
                </span>
                <div className="flex min-w-0 items-center gap-2 text-[11px] font-bold text-cocoaLight sm:gap-5 sm:text-xs">
                  <a href="#reasons" className="whitespace-nowrap hover:text-rose-500">
                    Alasan
                  </a>
                  <a href="#gallery" className="whitespace-nowrap hover:text-rose-500">
                    Polaroid
                  </a>
                  <a href="#letter" className="whitespace-nowrap hover:text-rose-500">
                    Surat
                  </a>
                  <a href="#vouchers" className="whitespace-nowrap hover:text-rose-500">
                    Voucher
                  </a>
                  <a href="#notes" className="hidden whitespace-nowrap hover:text-rose-500 sm:inline">
                    Notes
                  </a>
                </div>
              </nav>
            </header>

            {/* Hero Scrapbook */}
            <section className="mx-auto max-w-4xl px-4 pt-12 pb-6 text-center">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
              >
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blush/40 px-4 py-1 text-xs font-bold text-cocoa">
                  <Sparkles className="h-3.5 w-3.5 text-rose-500" />
                  Reason Why Do You Love Me?
                </span>
                <h1 className="mt-3 break-words font-hand text-4xl font-bold leading-tight text-cocoa sm:text-6xl">
                  Digital Scrapbook untuk{' '}
                  <span className="text-rose-500">{SCRAPBOOK_CONFIG.partnerName}</span>
                </h1>
                <p className="mx-auto mt-3 max-w-xl break-words text-sm leading-relaxed text-cocoaLight sm:text-base">
                  {SCRAPBOOK_CONFIG.heroSubtitle}
                </p>
              </motion.div>
            </section>

            {/* Counter Waktu Bersama */}
            <LoveCounter anniversaryDate={settings.anniversaryDate} />

            {/* Alasan Mencintai Dinda */}
            <ReasonsSection
              reasons={reasons}
              onToggleFavorite={handleToggleFavorite}
            />

            {/* Galeri Polaroid 3D Flip */}
            <PolaroidGallery
              memories={memories}
              onLikeMemory={handleLikeMemory}
            />

            {/* Amplop Rahasia */}
            <SecretEnvelope letter={settings.letter} />

            {/* Voucher Kencan */}
            <VoucherSection
              vouchers={vouchers}
              onClaimVoucher={handleClaimVoucher}
            />

            {/* Sticky Notes dari Dinda */}
            <GuestbookNotes notes={notes} onAddNote={handleAddNote} />

            {/* Footer */}
            <footer className="mx-auto mt-10 max-w-4xl px-4 text-center">
              <div className="border-t border-dashed border-blush pt-6">
                <p className="inline-flex flex-wrap items-center justify-center gap-1.5 font-hand text-xl font-bold text-cocoa sm:text-2xl">
                  Dibuat dengan penuh{' '}
                  <Heart className="h-4 w-4 fill-rose-500 text-rose-500" /> untuk{' '}
                  {SCRAPBOOK_CONFIG.partnerName}
                </p>
                <div className="mt-3">
                  <button
                    onClick={openAdmin}
                    className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold text-cocoaLight/60 transition hover:bg-blush/30 hover:text-cocoa"
                  >
                    <Lock className="h-3 w-3" />
                    Admin Scrapbook
                  </button>
                </div>
              </div>
            </footer>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
