import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, StickyNote } from 'lucide-react';
import { fireLoveConfetti } from '../utils/confetti';

const MOODS = ['💖', '🥰', '🤭', '🥹', '🍦', '✨'];
const NOTE_COLORS = [
  'bg-amber-100',
  'bg-pink-100',
  'bg-emerald-100',
  'bg-purple-100',
  'bg-orange-100',
];

export default function GuestbookNotes({ notes, onAddNote }) {
  const [sender, setSender] = useState('Dinda');
  const [mood, setMood] = useState('🥰');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSubmitting(true);
    try {
      const randomColor = NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)];
      await onAddNote({
        sender: sender.trim() || 'Dinda',
        mood,
        message: message.trim(),
        color: randomColor,
      });
      setMessage('');
      fireLoveConfetti();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="notes" className="mx-auto max-w-5xl px-4 py-14">
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-4 py-1 text-xs font-bold uppercase tracking-wider text-cocoa">
          <StickyNote className="h-3.5 w-3.5" />
          Papan Sticky Notes Kita
        </span>
        <h2 className="mt-2 font-hand text-3xl font-bold text-cocoa sm:text-5xl">
          Tulis Pesan atau Request Date di Sini! 📌
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-cocoaLight">
          Habis baca semua halaman ini, tempelkan sticky note lucu dari kamu ya — langsung tersimpan di papan kenangan kita.
        </p>
      </div>

      {/* Form Tambah Sticky Note */}
      <form
        onSubmit={handleSubmit}
        className="mx-auto mt-8 max-w-xl rounded-3xl border-2 border-blush/60 bg-white/95 p-5 shadow-note sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <label className="text-xs font-bold text-cocoaLight">Dari:</label>
            <input
              type="text"
              value={sender}
              onChange={(e) => setSender(e.target.value)}
              className="w-32 rounded-full border border-blush/80 bg-cream px-3 py-1 text-xs font-bold text-cocoa focus:border-roseSoft focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {MOODS.map((m) => (
              <button
                type="button"
                key={m}
                onClick={() => setMood(m)}
                className={`flex h-8 w-8 items-center justify-center rounded-full text-base transition ${
                  mood === m
                    ? 'scale-110 bg-blush/70 ring-2 ring-roseSoft'
                    : 'bg-cream hover:bg-blush/30'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tulis balasan manis, pesan random, atau tempat date yang lagi kamu pengen..."
          className="mt-4 w-full rounded-2xl border border-blush/70 bg-cream p-3.5 text-sm text-cocoa placeholder:text-cocoaLight/60 focus:border-roseSoft focus:outline-none"
        />

        <div className="mt-3 flex justify-end">
          <button
            type="submit"
            disabled={submitting || !message.trim()}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-400 to-roseSoft px-5 py-2.5 text-xs font-bold text-white shadow transition hover:brightness-105 disabled:opacity-50"
          >
            <Send className="h-3.5 w-3.5" />
            {submitting ? 'Menempelkan...' : 'Tempel Sticky Note'}
          </button>
        </div>
      </form>

      {/* Papan Gabus Kumpulan Sticky Notes */}
      <div className="mt-10 rounded-3xl border-[6px] border-amber-800/45 bg-amber-900/15 p-1.5 shadow-polaroid sm:border-[8px] sm:p-2">
        <div className="cork-surface relative rounded-[18px] border border-amber-900/20 p-4 sm:p-7">
          {/* Paku hiasan sudut papan */}
          <span className="pointer-events-none absolute left-3 top-3 h-3 w-3 rounded-full bg-amber-700/70 shadow-sm ring-1 ring-white/60" />
          <span className="pointer-events-none absolute right-3 top-3 h-3 w-3 rounded-full bg-amber-700/70 shadow-sm ring-1 ring-white/60" />
          <span className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 rounded-full bg-amber-700/70 shadow-sm ring-1 ring-white/60" />
          <span className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 rounded-full bg-amber-700/70 shadow-sm ring-1 ring-white/60" />

          {notes.length > 0 ? (
            <div className="grid gap-6 py-2 sm:grid-cols-2 lg:grid-cols-3">
              {notes.map((note, idx) => (
                <motion.div
                  key={note.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  whileHover={{ rotate: 0, y: -4 }}
                  className={`relative min-w-0 rounded-xl p-5 shadow-note ${note.color || 'bg-amber-100'} ${
                    idx % 2 === 0 ? '-rotate-1' : 'rotate-1'
                  }`}
                >
                  {/* Pin merah lucu di atas */}
                  <div className="mx-auto -mt-7 mb-3 h-4 w-4 rounded-full bg-rose-400 shadow ring-2 ring-white" />
                  <div className="flex items-center justify-between gap-2">
                    <span className="min-w-0 break-words font-hand text-2xl font-bold text-cocoa">
                      {note.sender}
                    </span>
                    <span className="shrink-0 text-xl">{note.mood || '💖'}</span>
                  </div>
                  <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-cocoa">
                    {note.message}
                  </p>
                  <p className="mt-4 text-[11px] font-semibold text-cocoaLight/80">
                    {note.createdAt
                      ? new Date(note.createdAt).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })
                      : ''}
                  </p>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="py-10 text-center">
              <p className="font-hand text-3xl font-bold text-cocoa">
                Belum ada catatan di papan ini 📌
              </p>
              <p className="mt-1 text-xs font-semibold text-cocoa/75">
                Jadilah yang pertama menempel sticky note manis di atas!
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
