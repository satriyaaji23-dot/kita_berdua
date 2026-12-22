import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import FloatingDoodles from './components/FloatingDoodles';
import MusicPlayer from './components/MusicPlayer';
import CoverGate from './components/CoverGate';
import DeskHub from './components/DeskHub';
import SceneTransition from './components/SceneTransition';
import SubPageShell from './components/SubPageShell';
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
  const [isAdminRoute, setIsAdminRoute] = useState(() =>
    window.location.pathname.toLowerCase().startsWith('/admin')
  );
  const [isOpened, setIsOpened] = useState(false);
  const [activeRoom, setActiveRoom] = useState('desk');
  const [transitionType, setTransitionType] = useState(null);

  const swapTimerRef = useRef(null);
  const endTimerRef = useRef(null);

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

  useEffect(() => {
    return () => {
      if (swapTimerRef.current) clearTimeout(swapTimerRef.current);
      if (endTimerRef.current) clearTimeout(endTimerRef.current);
    };
  }, []);

  const navigateToRoom = useCallback(
    (roomId) => {
      if (roomId === activeRoom || transitionType) return;

      if (roomId === 'desk') {
        setActiveRoom('desk');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (swapTimerRef.current) clearTimeout(swapTimerRef.current);
      if (endTimerRef.current) clearTimeout(endTimerRef.current);

      setTransitionType(roomId);

      swapTimerRef.current = setTimeout(() => {
        setActiveRoom(roomId);
        window.scrollTo(0, 0);
      }, 650);

      endTimerRef.current = setTimeout(() => {
        setTransitionType(null);
      }, 1050);
    },
    [activeRoom, transitionType]
  );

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
      <SceneTransition transitionType={transitionType} />

      <AnimatePresence mode="wait">
        {!isOpened ? (
          <CoverGate key="cover" onOpen={() => setIsOpened(true)} />
        ) : activeRoom === 'desk' ? (
          <motion.div
            key="desk"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="relative z-10"
          >
            <DeskHub
              settings={settings}
              counts={{
                memories: memories.length,
                reasons: reasons.length,
                vouchers: vouchers.length,
                notes: notes.length,
              }}
              onSelectRoom={navigateToRoom}
              onOpenAdmin={openAdmin}
            />
          </motion.div>
        ) : (
          <motion.div
            key={activeRoom}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="relative z-10"
          >
            <SubPageShell
              activeRoom={activeRoom}
              onBackToDesk={() => navigateToRoom('desk')}
              onNavigateRoom={navigateToRoom}
            >
              {activeRoom === 'gallery' && (
                <PolaroidGallery
                  memories={memories}
                  onLikeMemory={handleLikeMemory}
                />
              )}
              {activeRoom === 'reasons' && (
                <ReasonsSection
                  reasons={reasons}
                  onToggleFavorite={handleToggleFavorite}
                />
              )}
              {activeRoom === 'letter' && (
                <SecretEnvelope letter={settings.letter} />
              )}
              {activeRoom === 'vouchers' && (
                <VoucherSection
                  vouchers={vouchers}
                  onClaimVoucher={handleClaimVoucher}
                />
              )}
              {activeRoom === 'notes' && (
                <GuestbookNotes notes={notes} onAddNote={handleAddNote} />
              )}
            </SubPageShell>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
