import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Music, Pause, Play, Volume2 } from 'lucide-react';
import { SCRAPBOOK_CONFIG } from '../config/scrapbookConfig';

/**
 * Mini pemutar musik ala piringan hitam (vinyl) di pojok kanan bawah.
 * - Jika kamu menaruh lagu MP3 di public/music/our-song.mp3, otomatis memutar lagu itu.
 * - Jika belum ada MP3, otomatis memainkan melodi music-box lembut pakai Web Audio API!
 */
export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [mode, setMode] = useState('audio'); // 'audio' | 'musicbox'
  const audioRef = useRef(null);
  const audioCtxRef = useRef(null);
  const intervalRef = useRef(null);

  const stopMusicBox = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
  };

  const startMusicBox = () => {
    stopMusicBox();
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    audioCtxRef.current = ctx;

    // Nada music-box romantis lembut (C major pentatonic)
    const notes = [523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 523.25, 392.0];
    let step = 0;

    const playNote = () => {
      if (!audioCtxRef.current) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(notes[step % notes.length], ctx.currentTime);

      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0008, ctx.currentTime + 0.9);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.95);
      step += 1;
    };

    playNote();
    intervalRef.current = setInterval(playNote, 700);
  };

  useEffect(() => {
    return () => {
      stopMusicBox();
    };
  }, []);

  const togglePlay = async () => {
    if (isPlaying) {
      if (audioRef.current) audioRef.current.pause();
      stopMusicBox();
      setIsPlaying(false);
      return;
    }

    if (audioRef.current) {
      try {
        await audioRef.current.play();
        setMode('audio');
        setIsPlaying(true);
        return;
      } catch {
        // File MP3 belum ada -> fallback ke music box lembut
        setMode('musicbox');
        startMusicBox();
        setIsPlaying(true);
      }
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-40">
      <audio ref={audioRef} src={SCRAPBOOK_CONFIG.musicPath} loop preload="none" />
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={togglePlay}
        className="flex items-center gap-2.5 rounded-full border-2 border-roseSoft/50 bg-white/95 px-3.5 py-2 shadow-polaroid backdrop-blur-md"
        title="Putar / Jeda Musik Latar"
      >
        <motion.div
          animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
          transition={isPlaying ? { duration: 4, repeat: Infinity, ease: 'linear' } : {}}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-roseSoft to-peach text-white shadow-inner"
        >
          <Music className="h-4 w-4" />
        </motion.div>
        <div className="hidden text-left sm:block">
          <p className="text-xs font-bold leading-tight text-cocoa">
            {mode === 'musicbox' ? 'Music Box Lembut' : SCRAPBOOK_CONFIG.musicTitle}
          </p>
          <p className="flex items-center gap-1 text-[11px] text-cocoaLight">
            <Volume2 className="h-3 w-3 text-roseSoft" />
            {isPlaying ? 'Sedang diputar...' : 'Klik putar musik'}
          </p>
        </div>
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blush/40 text-cocoa">
          {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
        </span>
      </motion.button>
    </div>
  );
}
