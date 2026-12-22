import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  CloudUpload,
  Database,
  Link2,
  Lock,
  Pencil,
  Plus,
  RotateCcw,
  Save,
  ShieldAlert,
  Trash2,
  X,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { SCRAPBOOK_CONFIG } from '../config/scrapbookConfig';
import { isFirebaseConfigured } from '../services/firebase';
import {
  convertGoogleDriveLink,
  isCloudinaryConfigured,
  uploadImageToCloudinary,
} from '../services/cloudinary';
import {
  addMemory,
  addReason,
  addVoucher,
  deleteMemory,
  deleteNote,
  deleteReason,
  deleteVoucher,
  resetVoucher,
  saveSettings,
  seedInitialDataToFirebase,
  updateMemory,
  updateReason,
  updateVoucher,
} from '../services/scrapbookService';

const CUSTOM_CATEGORY_VALUE = '__custom__';

const MEMORY_CATEGORY_PRESETS = [
  'Jalan-Jalan',
  'Kulineran',
  'Momen Random',
  'Kenangan Awal',
  'Date Spesial',
  'Anniversary',
  'Ulang Tahun',
  'Liburan & Traveling',
  'Foto Studio / Estetik',
  'Nongkrong & Kafe',
  'Quality Time di Rumah',
  'Momen Lucu & Candid',
];

const REASON_CATEGORY_PRESETS = [
  'Hal Manis',
  'Bikin Gemas',
  'Bersyukur Ada Kamu',
  'Perhatian Kecil',
  'Sifat & Sikap Kamu',
  'Kenangan Bareng',
  'Harapan Kita',
];

export default function AdminPanel({
  reasons,
  memories,
  vouchers,
  notes,
  settings,
  onReload,
  onExit,
}) {
  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [tab, setTab] = useState('memories'); // memories | reasons | vouchers | settings | notes
  const [statusMsg, setStatusMsg] = useState(null);

  // Modal Konfirmasi Reset Data Awal
  const [showSeedModal, setShowSeedModal] = useState(false);
  const [seedConfirmText, setSeedConfirmText] = useState('');
  const [seedPinInput, setSeedPinInput] = useState('');
  const [seedError, setSeedError] = useState('');
  const [seeding, setSeeding] = useState(false);

  // Form Memory
  const [editingMemoryId, setEditingMemoryId] = useState(null);
  const [memTitle, setMemTitle] = useState('');
  const [memDate, setMemDate] = useState('');
  const [memCategory, setMemCategory] = useState('Jalan-Jalan');
  const [memCustomCategory, setMemCustomCategory] = useState('');
  const [memStory, setMemStory] = useState('');
  const [memReasonNote, setMemReasonNote] = useState('');
  const [memImageUrl, setMemImageUrl] = useState('');
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  // Form Reason
  const [editingReasonId, setEditingReasonId] = useState(null);
  const [reasonTitle, setReasonTitle] = useState('');
  const [reasonDesc, setReasonDesc] = useState('');
  const [reasonCategory, setReasonCategory] = useState('Hal Manis');
  const [reasonCustomCategory, setReasonCustomCategory] = useState('');

  const memoryCategoryOptions = useMemo(() => {
    const saved = memories.map((m) => m.category).filter(Boolean);
    return Array.from(new Set([...MEMORY_CATEGORY_PRESETS, ...saved]));
  }, [memories]);

  const reasonCategoryOptions = useMemo(() => {
    const saved = reasons.map((r) => r.category).filter(Boolean);
    return Array.from(new Set([...REASON_CATEGORY_PRESETS, ...saved]));
  }, [reasons]);

  // Form Voucher
  const [editingVoucherId, setEditingVoucherId] = useState(null);
  const [voucherTitle, setVoucherTitle] = useState('');
  const [voucherDesc, setVoucherDesc] = useState('');
  const [voucherEmoji, setVoucherEmoji] = useState('🎁');

  // Form Settings
  const [annivInput, setAnnivInput] = useState(
    (settings?.anniversaryDate || SCRAPBOOK_CONFIG.anniversaryDate).slice(0, 10)
  );
  const [letterGreeting, setLetterGreeting] = useState(
    settings?.letter?.greeting || SCRAPBOOK_CONFIG.defaultLetter.greeting
  );
  const [letterBody, setLetterBody] = useState(
    (settings?.letter?.paragraphs || SCRAPBOOK_CONFIG.defaultLetter.paragraphs).join('\n\n')
  );
  const [letterSignature, setLetterSignature] = useState(
    settings?.letter?.signature || SCRAPBOOK_CONFIG.defaultLetter.signature
  );

  const showToast = (type, text) => {
    setStatusMsg({ type, text });
    setTimeout(() => setStatusMsg(null), 4500);
  };

  const handlePinSubmit = (e) => {
    e.preventDefault();
    if (pinInput.trim() === String(SCRAPBOOK_CONFIG.adminPin)) {
      setUnlocked(true);
      setPinError('');
    } else {
      setPinError('PIN salah. Silakan coba lagi.');
    }
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPhoto(true);
    try {
      const url = await uploadImageToCloudinary(file);
      setMemImageUrl(url);
      showToast('ok', 'Foto berhasil diunggah ke Cloudinary!');
    } catch (err) {
      showToast('err', err.message);
    } finally {
      setUploadingPhoto(false);
      e.target.value = '';
    }
  };

  const handleConvertDrive = () => {
    if (!memImageUrl.trim()) return;
    const converted = convertGoogleDriveLink(memImageUrl);
    setMemImageUrl(converted);
    showToast(
      'ok',
      'Link Google Drive dikonversi! Pastikan izin file di Drive sudah "Siapa saja yang memiliki link".'
    );
  };

  const handleStartEditMemory = (m) => {
    setEditingMemoryId(m.id);
    setMemTitle(m.title || '');
    setMemDate(m.date || '');
    setMemCategory(m.category || 'Jalan-Jalan');
    setMemCustomCategory('');
    setMemStory(m.story || '');
    setMemReasonNote(m.reasonNote || '');
    setMemImageUrl(m.imageUrl || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEditMemory = () => {
    setEditingMemoryId(null);
    setMemTitle('');
    setMemDate('');
    setMemCategory('Jalan-Jalan');
    setMemCustomCategory('');
    setMemStory('');
    setMemReasonNote('');
    setMemImageUrl('');
  };

  const handleStartEditReason = (r) => {
    setEditingReasonId(r.id);
    setReasonTitle(r.title || '');
    setReasonDesc(r.description || '');
    setReasonCategory(r.category || 'Hal Manis');
    setReasonCustomCategory('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEditReason = () => {
    setEditingReasonId(null);
    setReasonTitle('');
    setReasonDesc('');
    setReasonCategory('Hal Manis');
    setReasonCustomCategory('');
  };

  const handleStartEditVoucher = (v) => {
    setEditingVoucherId(v.id);
    setVoucherTitle(v.title || '');
    setVoucherDesc(v.description || '');
    setVoucherEmoji(v.emoji || '🎁');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEditVoucher = () => {
    setEditingVoucherId(null);
    setVoucherTitle('');
    setVoucherDesc('');
    setVoucherEmoji('🎁');
  };

  const handleAddMemory = async (e) => {
    e.preventDefault();
    if (!memTitle.trim() || !memImageUrl.trim()) {
      showToast('err', 'Judul dan Foto (Cloudinary / Link) wajib diisi.');
      return;
    }
    const finalCategory =
      memCategory === CUSTOM_CATEGORY_VALUE ? memCustomCategory.trim() : memCategory;
    if (!finalCategory) {
      showToast('err', 'Tulis nama kategori custom terlebih dahulu.');
      return;
    }
    try {
      const payload = {
        title: memTitle.trim(),
        date: memDate.trim() || 'Momen Spesial',
        category: finalCategory,
        story: memStory.trim() || 'Momen indah kita berdua.',
        reasonNote: memReasonNote.trim(),
        imageUrl: convertGoogleDriveLink(memImageUrl),
      };
      if (editingMemoryId) {
        await updateMemory(editingMemoryId, payload);
        handleCancelEditMemory();
        await onReload();
        showToast('ok', 'Foto & cerita Polaroid berhasil diperbarui!');
      } else {
        const tapeOptions = ['bg-blush', 'bg-peach', 'bg-sage', 'bg-lavender'];
        await addMemory({
          ...payload,
          tilt: Number(((Math.random() - 0.5) * 5).toFixed(1)),
          tapeColor: tapeOptions[Math.floor(Math.random() * tapeOptions.length)],
        });
        handleCancelEditMemory();
        await onReload();
        showToast('ok', 'Polaroid baru berhasil ditambahkan!');
      }
    } catch (err) {
      showToast('err', err.message || 'Gagal menyimpan perubahan.');
    }
  };

  const handleAddReason = async (e) => {
    e.preventDefault();
    if (!reasonTitle.trim() || !reasonDesc.trim()) return;
    const finalCategory =
      reasonCategory === CUSTOM_CATEGORY_VALUE ? reasonCustomCategory.trim() : reasonCategory;
    if (!finalCategory) {
      showToast('err', 'Tulis nama kategori custom terlebih dahulu.');
      return;
    }
    try {
      const payload = {
        title: reasonTitle.trim(),
        description: reasonDesc.trim(),
        category: finalCategory,
      };
      if (editingReasonId) {
        await updateReason(editingReasonId, payload);
        handleCancelEditReason();
        await onReload();
        showToast('ok', 'Alasan berhasil diperbarui!');
      } else {
        const tapeOptions = ['bg-blush', 'bg-peach', 'bg-sage', 'bg-lavender'];
        await addReason({
          ...payload,
          isFavorited: false,
          order: reasons.length + 1,
          tapeColor: tapeOptions[Math.floor(Math.random() * tapeOptions.length)],
        });
        handleCancelEditReason();
        await onReload();
        showToast('ok', 'Alasan baru berhasil ditambahkan!');
      }
    } catch (err) {
      showToast('err', err.message || 'Gagal menyimpan perubahan.');
    }
  };

  const handleAddVoucher = async (e) => {
    e.preventDefault();
    if (!voucherTitle.trim()) return;
    try {
      const payload = {
        title: voucherTitle.trim(),
        description: voucherDesc.trim() || 'Klaim kapan aja kamu mau ya!',
        emoji: voucherEmoji || '🎁',
      };
      if (editingVoucherId) {
        await updateVoucher(editingVoucherId, payload);
        handleCancelEditVoucher();
        await onReload();
        showToast('ok', 'Voucher berhasil diperbarui!');
      } else {
        await addVoucher({
          ...payload,
          color: 'bg-blush/40 border-roseSoft',
        });
        handleCancelEditVoucher();
        await onReload();
        showToast('ok', 'Voucher baru berhasil ditambahkan!');
      }
    } catch (err) {
      showToast('err', err.message || 'Gagal menyimpan perubahan.');
    }
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    await saveSettings({
      anniversaryDate: `${annivInput}T00:00:00`,
      letter: {
        greeting: letterGreeting,
        paragraphs: letterBody
          .split(/\n\s*\n/)
          .map((s) => s.trim())
          .filter(Boolean),
        closing: 'Selalu sayang kamu,',
        signature: letterSignature,
      },
    });
    await onReload();
    showToast('ok', 'Pengaturan tanggal jadian & surat berhasil disimpan!');
  };

  const openSeedModal = () => {
    setSeedConfirmText('');
    setSeedPinInput('');
    setSeedError('');
    setShowSeedModal(true);
  };

  const closeSeedModal = () => {
    if (seeding) return;
    setShowSeedModal(false);
    setSeedConfirmText('');
    setSeedPinInput('');
    setSeedError('');
  };

  const handleSeed = async (e) => {
    e.preventDefault();
    if (seedConfirmText.trim().toUpperCase() !== 'RESET') {
      setSeedError('Ketik kata RESET terlebih dahulu untuk konfirmasi.');
      return;
    }
    if (seedPinInput.trim() !== String(SCRAPBOOK_CONFIG.adminPin)) {
      setSeedError('PIN admin salah. Reset dibatalkan.');
      return;
    }
    setSeeding(true);
    setSeedError('');
    try {
      await seedInitialDataToFirebase();
      await onReload();
      setShowSeedModal(false);
      setSeedConfirmText('');
      setSeedPinInput('');
      showToast('ok', 'Data awal berhasil dikirim ke Firebase Firestore!');
    } catch (err) {
      setSeedError(err.message || 'Gagal mereset data awal.');
    } finally {
      setSeeding(false);
    }
  };

  if (!unlocked) {
    return (
      <div className="relative z-10 flex min-h-screen items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm rounded-3xl border-2 border-blush bg-white p-7 text-center shadow-polaroid"
        >
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-blush/40 text-rose-500">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="font-hand text-3xl font-bold text-cocoa">Halaman Admin Rahasia</h1>
          <p className="mt-1 text-xs text-cocoaLight">
            Masukkan PIN untuk menambah foto Polaroid, alasan, dan voucher.
          </p>

          <form onSubmit={handlePinSubmit} className="mt-5 space-y-3">
            <input
              type="password"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="Masukkan PIN"
              className="w-full rounded-xl border border-blush bg-cream px-4 py-2.5 text-center text-sm font-bold tracking-widest focus:border-roseSoft focus:outline-none"
            />
            {pinError && <p className="text-xs font-semibold text-rose-500">{pinError}</p>}
            <button
              type="submit"
              className="w-full rounded-full bg-cocoa py-2.5 text-xs font-bold text-cream hover:bg-rose-500"
            >
              Masuk Admin
            </button>
          </form>

          <button
            onClick={onExit}
            className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-cocoaLight hover:text-cocoa"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Scrapbook
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative z-10 mx-auto min-h-screen max-w-5xl px-4 py-8">
      {/* Header Admin */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-blush bg-white/95 p-4 shadow-note sm:p-5">
        <div className="min-w-0">
          <h1 className="break-words font-hand text-2xl font-bold text-cocoa sm:text-3xl">
            Dashboard Scrapbook Dinda 🛠️
          </h1>
          <div className="mt-1 flex flex-wrap gap-2 text-[11px] font-bold">
            <span
              className={`rounded-full px-2.5 py-0.5 ${
                isFirebaseConfigured
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-amber-100 text-amber-800'
              }`}
            >
              Firebase: {isFirebaseConfigured ? 'Terhubung (Live)' : 'Mode Demo (LocalStorage)'}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 ${
                isCloudinaryConfigured
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-amber-100 text-amber-800'
              }`}
            >
              Cloudinary: {isCloudinaryConfigured ? 'Siap Upload' : 'Belum diisi di .env'}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isFirebaseConfigured && (
            <button
              type="button"
              onClick={openSeedModal}
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-700 hover:bg-emerald-100"
            >
              <Database className="h-3.5 w-3.5" />
              Isi Data Awal ke Firestore
            </button>
          )}
          <button
            onClick={onExit}
            className="inline-flex items-center gap-1.5 rounded-full bg-cocoa px-4 py-2 text-xs font-bold text-cream hover:bg-rose-500"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Lihat Scrapbook
          </button>
        </div>
      </div>

      {/* Toast Status */}
      {statusMsg && (
        <div
          className={`mt-4 flex items-center gap-2 rounded-2xl px-4 py-3 text-xs font-bold ${
            statusMsg.type === 'ok'
              ? 'bg-emerald-100 text-emerald-800'
              : 'bg-rose-100 text-rose-700'
          }`}
        >
          {statusMsg.type === 'ok' ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" />
          )}
          {statusMsg.text}
        </div>
      )}

      {/* Navigasi Tab */}
      <div className="mt-6 flex flex-wrap gap-2">
        {[
          { id: 'memories', label: `Foto Polaroid (${memories.length})` },
          { id: 'reasons', label: `Alasan (${reasons.length})` },
          { id: 'vouchers', label: `Voucher (${vouchers.length})` },
          { id: 'notes', label: `Sticky Notes (${notes.length})` },
          { id: 'settings', label: 'Surat & Tanggal' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-full px-4 py-2 text-xs font-bold transition ${
              tab === t.id
                ? 'bg-rose-400 text-white shadow'
                : 'bg-white text-cocoaLight hover:bg-blush/30'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: MEMORIES / POLAROID */}
      {tab === 'memories' && (
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <form
            onSubmit={handleAddMemory}
            className={`min-w-0 space-y-3 rounded-3xl border bg-white p-4 shadow-note transition sm:p-6 ${
              editingMemoryId
                ? 'border-amber-300 ring-2 ring-amber-200/60'
                : 'border-blush/60'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-hand text-2xl font-bold text-cocoa">
                {editingMemoryId ? '✏️ Edit Foto Polaroid' : '+ Tambah Foto Polaroid Baru'}
              </h2>
              {editingMemoryId && (
                <button
                  type="button"
                  onClick={handleCancelEditMemory}
                  className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-3 py-1 text-[11px] font-bold text-cocoaLight hover:bg-stone-200"
                >
                  <X className="h-3.5 w-3.5" />
                  Batal
                </button>
              )}
            </div>

            {/* Upload ke Cloudinary */}
            <div className="rounded-2xl border-2 border-dashed border-roseSoft/60 bg-cream p-4">
              <label className="flex cursor-pointer flex-col items-center gap-1.5 text-center">
                <CloudUpload className="h-6 w-6 text-rose-400" />
                <span className="text-xs font-bold text-cocoa">
                  {uploadingPhoto
                    ? 'Mengunggah ke Cloudinary...'
                    : editingMemoryId
                      ? 'Ganti Foto via Cloudinary'
                      : 'Upload Foto Langsung ke Cloudinary'}
                </span>
                <span className="text-[11px] text-cocoaLight">
                  Pilih foto dari HP/laptop (hasil download dari Google Drive)
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  disabled={uploadingPhoto}
                  className="hidden"
                />
              </label>
            </div>

            {/* Atau tempel URL Cloudinary / Google Drive */}
            <div>
              <label className="text-xs font-bold text-cocoaLight">
                URL Foto (otomatis terisi setelah upload, atau tempel link Google Drive):
              </label>
              <div className="mt-1 flex gap-2">
                <input
                  type="text"
                  value={memImageUrl}
                  onChange={(e) => setMemImageUrl(e.target.value)}
                  placeholder="https://res.cloudinary.com/... atau link Google Drive"
                  className="min-w-0 flex-1 rounded-xl border border-blush bg-cream px-3 py-2 text-xs focus:border-roseSoft focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleConvertDrive}
                  className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-amber-100 px-3 py-2 text-[11px] font-bold text-cocoa hover:bg-amber-200"
                  title="Ubah link Google Drive jadi link gambar"
                >
                  <Link2 className="h-3.5 w-3.5" />
                  Drive
                </button>
              </div>
            </div>

            {memImageUrl && (
              <img
                src={memImageUrl}
                alt="Preview"
                className="h-40 w-full rounded-xl object-cover border border-stone-200"
              />
            )}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={memTitle}
                onChange={(e) => setMemTitle(e.target.value)}
                placeholder="Judul momen (misal: Ngedate di Kafe)"
                className="rounded-xl border border-blush bg-cream px-3 py-2 text-xs focus:outline-none"
              />
              <input
                type="text"
                value={memDate}
                onChange={(e) => setMemDate(e.target.value)}
                placeholder="Tanggal (misal: 14 Mei 2022)"
                className="rounded-xl border border-blush bg-cream px-3 py-2 text-xs focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <select
                value={memCategory}
                onChange={(e) => setMemCategory(e.target.value)}
                className="w-full rounded-xl border border-blush bg-cream px-3 py-2 text-xs font-semibold focus:outline-none"
              >
                {memoryCategoryOptions.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
                <option value={CUSTOM_CATEGORY_VALUE}>
                  + Kategori Custom (tulis sendiri)...
                </option>
              </select>
              {memCategory === CUSTOM_CATEGORY_VALUE && (
                <input
                  type="text"
                  value={memCustomCategory}
                  onChange={(e) => setMemCustomCategory(e.target.value)}
                  placeholder="Tulis nama kategori custom (misal: Konser, Wisuda, Pantai)"
                  className="w-full rounded-xl border border-roseSoft bg-white px-3 py-2 text-xs font-semibold focus:border-rose-400 focus:outline-none"
                />
              )}
            </div>

            <textarea
              rows={3}
              value={memStory}
              onChange={(e) => setMemStory(e.target.value)}
              placeholder="Cerita di balik foto ini..."
              className="w-full rounded-xl border border-blush bg-cream p-3 text-xs focus:outline-none"
            />

            <input
              type="text"
              value={memReasonNote}
              onChange={(e) => setMemReasonNote(e.target.value)}
              placeholder="Alasan manis di balik momen ini (muncul di belakang polaroid)"
              className="w-full rounded-xl border border-blush bg-cream px-3 py-2 text-xs focus:outline-none"
            />

            <button
              type="submit"
              className={`inline-flex w-full items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-bold text-white shadow ${
                editingMemoryId
                  ? 'bg-amber-500 hover:bg-amber-600'
                  : 'bg-rose-400 hover:bg-rose-500'
              }`}
            >
              {editingMemoryId ? (
                <>
                  <Save className="h-4 w-4" />
                  Simpan Perubahan
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" />
                  Simpan Polaroid
                </>
              )}
            </button>
          </form>

          {/* Daftar Polaroid */}
          <div className="min-w-0 space-y-3 rounded-3xl border border-blush/60 bg-white p-4 shadow-note sm:p-6">
            <h2 className="font-hand text-2xl font-bold text-cocoa">Daftar Foto Saat Ini</h2>
            <div className="max-h-[540px] space-y-3 overflow-y-auto pr-1">
              {memories.map((m) => {
                const isCloudinary = m.imageUrl?.includes('res.cloudinary.com');
                const isPlaceholder = m.imageUrl?.startsWith('data:image/svg');
                return (
                  <div
                    key={m.id}
                    className={`flex items-center gap-3 rounded-2xl border p-2.5 transition ${
                      editingMemoryId === m.id
                        ? 'border-amber-300 bg-amber-50/70'
                        : 'border-stone-100 bg-cream'
                    }`}
                  >
                    <img
                      src={m.imageUrl}
                      alt={m.title}
                      className="h-14 w-14 shrink-0 rounded-lg object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold text-cocoa">{m.title}</p>
                      <p className="break-words text-[11px] text-cocoaLight">
                        {m.date} · {m.category}
                      </p>
                      <span
                        className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          isCloudinary
                            ? 'bg-emerald-100 text-emerald-700'
                            : isPlaceholder
                              ? 'bg-stone-200 text-stone-600'
                              : 'bg-sky-100 text-sky-700'
                        }`}
                      >
                        {isCloudinary
                          ? 'Cloudinary ✓'
                          : isPlaceholder
                            ? 'Contoh'
                            : 'Link Eksternal'}
                      </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleStartEditMemory(m)}
                        className="rounded-full p-2 text-amber-600 hover:bg-amber-100"
                        title="Edit foto & cerita"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await deleteMemory(m.id);
                          if (editingMemoryId === m.id) handleCancelEditMemory();
                          await onReload();
                        }}
                        className="rounded-full p-2 text-rose-400 hover:bg-rose-100"
                        title="Hapus foto"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: REASONS */}
      {tab === 'reasons' && (
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <form
            onSubmit={handleAddReason}
            className={`min-w-0 space-y-3 rounded-3xl border bg-white p-4 shadow-note transition sm:p-6 ${
              editingReasonId
                ? 'border-amber-300 ring-2 ring-amber-200/60'
                : 'border-blush/60'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-hand text-2xl font-bold text-cocoa">
                {editingReasonId ? '✏️ Edit Alasan' : '+ Tambah Alasan Baru'}
              </h2>
              {editingReasonId && (
                <button
                  type="button"
                  onClick={handleCancelEditReason}
                  className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-3 py-1 text-[11px] font-bold text-cocoaLight hover:bg-stone-200"
                >
                  <X className="h-3.5 w-3.5" />
                  Batal
                </button>
              )}
            </div>
            <input
              type="text"
              value={reasonTitle}
              onChange={(e) => setReasonTitle(e.target.value)}
              placeholder="Judul alasan..."
              className="w-full rounded-xl border border-blush bg-cream px-3 py-2 text-xs focus:outline-none"
            />
            <div className="space-y-2">
              <select
                value={reasonCategory}
                onChange={(e) => setReasonCategory(e.target.value)}
                className="w-full rounded-xl border border-blush bg-cream px-3 py-2 text-xs font-semibold focus:outline-none"
              >
                {reasonCategoryOptions.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
                <option value={CUSTOM_CATEGORY_VALUE}>
                  + Kategori Custom (tulis sendiri)...
                </option>
              </select>
              {reasonCategory === CUSTOM_CATEGORY_VALUE && (
                <input
                  type="text"
                  value={reasonCustomCategory}
                  onChange={(e) => setReasonCustomCategory(e.target.value)}
                  placeholder="Tulis kategori alasan custom (misal: Support System, Momen Lucu)"
                  className="w-full rounded-xl border border-roseSoft bg-white px-3 py-2 text-xs font-semibold focus:border-rose-400 focus:outline-none"
                />
              )}
            </div>
            <textarea
              rows={4}
              value={reasonDesc}
              onChange={(e) => setReasonDesc(e.target.value)}
              placeholder="Tulis penjelasan alasannya di sini..."
              className="w-full rounded-xl border border-blush bg-cream p-3 text-xs focus:outline-none"
            />
            <button
              type="submit"
              className={`inline-flex w-full items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-bold text-white ${
                editingReasonId
                  ? 'bg-amber-500 hover:bg-amber-600'
                  : 'bg-rose-400 hover:bg-rose-500'
              }`}
            >
              {editingReasonId ? (
                <>
                  <Save className="h-4 w-4" />
                  Simpan Perubahan
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" />
                  Simpan Alasan
                </>
              )}
            </button>
          </form>

          <div className="min-w-0 space-y-2.5 rounded-3xl border border-blush/60 bg-white p-4 shadow-note sm:p-6">
            <h2 className="font-hand text-2xl font-bold text-cocoa">Daftar Alasan</h2>
            {reasons.map((r) => (
              <div
                key={r.id}
                className={`flex items-start justify-between gap-2 rounded-2xl border p-3 transition ${
                  editingReasonId === r.id
                    ? 'border-amber-300 bg-amber-50/70'
                    : 'border-transparent bg-cream'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <p className="break-words text-xs font-bold text-cocoa">{r.title}</p>
                  <p className="break-words text-[11px] text-cocoaLight">{r.category}</p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleStartEditReason(r)}
                    className="rounded-full p-1.5 text-amber-600 hover:bg-amber-100"
                    title="Edit alasan"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      await deleteReason(r.id);
                      if (editingReasonId === r.id) handleCancelEditReason();
                      await onReload();
                    }}
                    className="rounded-full p-1.5 text-rose-400 hover:bg-rose-100"
                    title="Hapus alasan"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: VOUCHERS */}
      {tab === 'vouchers' && (
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <form
            onSubmit={handleAddVoucher}
            className={`min-w-0 space-y-3 rounded-3xl border bg-white p-4 shadow-note transition sm:p-6 ${
              editingVoucherId
                ? 'border-amber-300 ring-2 ring-amber-200/60'
                : 'border-blush/60'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-hand text-2xl font-bold text-cocoa">
                {editingVoucherId ? '✏️ Edit Voucher Kencan' : '+ Tambah Voucher Kencan'}
              </h2>
              {editingVoucherId && (
                <button
                  type="button"
                  onClick={handleCancelEditVoucher}
                  className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-3 py-1 text-[11px] font-bold text-cocoaLight hover:bg-stone-200"
                >
                  <X className="h-3.5 w-3.5" />
                  Batal
                </button>
              )}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={voucherEmoji}
                onChange={(e) => setVoucherEmoji(e.target.value)}
                className="w-16 shrink-0 rounded-xl border border-blush bg-cream px-3 py-2 text-center text-base"
              />
              <input
                type="text"
                value={voucherTitle}
                onChange={(e) => setVoucherTitle(e.target.value)}
                placeholder="Nama voucher..."
                className="min-w-0 flex-1 rounded-xl border border-blush bg-cream px-3 py-2 text-xs"
              />
            </div>
            <textarea
              rows={3}
              value={voucherDesc}
              onChange={(e) => setVoucherDesc(e.target.value)}
              placeholder="Syarat lucu / deskripsi voucher..."
              className="w-full rounded-xl border border-blush bg-cream p-3 text-xs"
            />
            <button
              type="submit"
              className={`inline-flex w-full items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-bold text-white ${
                editingVoucherId
                  ? 'bg-amber-500 hover:bg-amber-600'
                  : 'bg-rose-400 hover:bg-rose-500'
              }`}
            >
              {editingVoucherId ? (
                <>
                  <Save className="h-4 w-4" />
                  Simpan Perubahan
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" />
                  Simpan Voucher
                </>
              )}
            </button>
          </form>

          <div className="min-w-0 space-y-2.5 rounded-3xl border border-blush/60 bg-white p-4 shadow-note sm:p-6">
            <h2 className="font-hand text-2xl font-bold text-cocoa">Daftar Voucher</h2>
            {vouchers.map((v) => (
              <div
                key={v.id}
                className={`flex items-center justify-between gap-2 rounded-2xl border p-3 transition ${
                  editingVoucherId === v.id
                    ? 'border-amber-300 bg-amber-50/70'
                    : 'border-transparent bg-cream'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <p className="break-words text-xs font-bold text-cocoa">
                    {v.emoji} {v.title}
                  </p>
                  <p className="text-[11px] text-cocoaLight">
                    Status: {v.isClaimed ? 'Sudah diklaim ✅' : 'Belum diklaim'}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  {v.isClaimed && (
                    <button
                      type="button"
                      onClick={async () => {
                        await resetVoucher(v.id);
                        await onReload();
                      }}
                      className="rounded-full p-1.5 text-amber-600 hover:bg-amber-100"
                      title="Reset voucher agar bisa diklaim lagi"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleStartEditVoucher(v)}
                    className="rounded-full p-1.5 text-amber-600 hover:bg-amber-100"
                    title="Edit voucher"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      await deleteVoucher(v.id);
                      if (editingVoucherId === v.id) handleCancelEditVoucher();
                      await onReload();
                    }}
                    className="rounded-full p-1.5 text-rose-400 hover:bg-rose-100"
                    title="Hapus voucher"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: NOTES */}
      {tab === 'notes' && (
        <div className="mt-6 min-w-0 rounded-3xl border border-blush/60 bg-white p-4 shadow-note sm:p-6">
          <h2 className="font-hand text-2xl font-bold text-cocoa">
            Sticky Notes dari Dinda & Kamu
          </h2>
          <div className="mt-4 space-y-2.5">
            {notes.map((n) => (
              <div
                key={n.id}
                className="flex items-start justify-between gap-3 rounded-2xl bg-cream p-3.5"
              >
                <div className="min-w-0 flex-1">
                  <p className="break-words text-xs font-bold text-cocoa">
                    {n.mood} {n.sender}
                  </p>
                  <p className="mt-1 whitespace-pre-wrap break-words text-xs text-cocoaLight">
                    {n.message}
                  </p>
                </div>
                <button
                  onClick={async () => {
                    await deleteNote(n.id);
                    await onReload();
                  }}
                  className="shrink-0 rounded-full p-1.5 text-rose-400 hover:bg-rose-100"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: SETTINGS */}
      {tab === 'settings' && (
        <form
          onSubmit={handleSaveSettings}
          className="mt-6 max-w-2xl space-y-4 rounded-3xl border border-blush/60 bg-white p-4 shadow-note sm:p-6"
        >
          <h2 className="font-hand text-2xl font-bold text-cocoa">
            Atur Tanggal Jadian & Isi Surat Rahasia
          </h2>
          <div>
            <label className="text-xs font-bold text-cocoaLight">Tanggal Jadian:</label>
            <input
              type="date"
              value={annivInput}
              onChange={(e) => setAnnivInput(e.target.value)}
              className="mt-1 block rounded-xl border border-blush bg-cream px-3 py-2 text-xs font-bold"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-cocoaLight">Salam Pembuka Surat:</label>
            <input
              type="text"
              value={letterGreeting}
              onChange={(e) => setLetterGreeting(e.target.value)}
              className="mt-1 w-full rounded-xl border border-blush bg-cream px-3 py-2 text-xs"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-cocoaLight">
              Isi Surat (pisahkan paragraf dengan Enter 2x):
            </label>
            <textarea
              rows={6}
              value={letterBody}
              onChange={(e) => setLetterBody(e.target.value)}
              className="mt-1 w-full rounded-xl border border-blush bg-cream p-3 text-xs"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-cocoaLight">Nama Pengirim:</label>
            <input
              type="text"
              value={letterSignature}
              onChange={(e) => setLetterSignature(e.target.value)}
              className="mt-1 w-full rounded-xl border border-blush bg-cream px-3 py-2 text-xs"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-rose-400 px-6 py-2.5 text-xs font-bold text-white"
          >
            <Save className="h-4 w-4" />
            Simpan Perubahan
          </button>
        </form>
      )}

      {/* Modal Konfirmasi Keamanan Reset Data Awal */}
      <AnimatePresence>
        {showSeedModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSeedModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-cocoa/65 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl border-2 border-rose-200 bg-white p-5 shadow-2xl sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-600">
                    <ShieldAlert className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="break-words font-hand text-2xl font-bold leading-tight text-cocoa">
                      Konfirmasi Reset Data Awal
                    </h2>
                    <p className="text-[11px] font-semibold text-rose-500">
                      Verifikasi keamanan 2 langkah
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeSeedModal}
                  disabled={seeding}
                  className="shrink-0 rounded-full p-1.5 text-cocoaLight hover:bg-stone-100 disabled:opacity-40"
                  title="Tutup"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-900">
                Tindakan ini akan <strong>menimpa ulang</strong> Tanggal Jadian, Surat Rahasia, dan data contoh bawaan di Firestore ke pengaturan awal.
                <span className="mt-1 block text-[11px] text-amber-800">
                  Foto/item baru yang kamu tambahkan sendiri tidak terhapus, tetapi data contoh &amp; pengaturan yang sudah diedit akan ter-reset.
                </span>
              </div>

              <form onSubmit={handleSeed} className="mt-4 space-y-3">
                <div>
                  <label className="text-xs font-bold text-cocoaLight">
                    Ketik <span className="font-extrabold text-rose-600">RESET</span> untuk konfirmasi:
                  </label>
                  <input
                    type="text"
                    value={seedConfirmText}
                    onChange={(e) => {
                      setSeedConfirmText(e.target.value);
                      if (seedError) setSeedError('');
                    }}
                    placeholder="Ketik RESET"
                    autoComplete="off"
                    className="mt-1 w-full rounded-xl border border-blush bg-cream px-3 py-2 text-xs font-bold tracking-wider uppercase focus:border-rose-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-cocoaLight">
                    Masukkan PIN Admin:
                  </label>
                  <input
                    type="password"
                    value={seedPinInput}
                    onChange={(e) => {
                      setSeedPinInput(e.target.value);
                      if (seedError) setSeedError('');
                    }}
                    placeholder="Masukkan PIN Admin"
                    className="mt-1 w-full rounded-xl border border-blush bg-cream px-3 py-2 text-xs font-bold tracking-widest focus:border-rose-400 focus:outline-none"
                  />
                </div>

                {seedError && (
                  <p className="flex items-center gap-1.5 rounded-xl bg-rose-50 px-3 py-2 text-xs font-bold text-rose-600">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {seedError}
                  </p>
                )}

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={closeSeedModal}
                    disabled={seeding}
                    className="rounded-full bg-stone-100 px-4 py-2 text-xs font-bold text-cocoaLight hover:bg-stone-200 disabled:opacity-50"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={
                      seeding ||
                      seedConfirmText.trim().toUpperCase() !== 'RESET' ||
                      !seedPinInput.trim()
                    }
                    className="inline-flex items-center gap-1.5 rounded-full bg-rose-500 px-5 py-2 text-xs font-bold text-white shadow transition hover:bg-rose-600 disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <Database className="h-3.5 w-3.5" />
                    {seeding ? 'Memproses...' : 'Ya, Reset Data Awal'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
