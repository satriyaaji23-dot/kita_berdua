import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  setDoc,
  getDoc,
  serverTimestamp,
  orderBy,
  query,
  increment,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import {
  DEFAULT_REASONS,
  DEFAULT_MEMORIES,
  DEFAULT_VOUCHERS,
  DEFAULT_NOTES,
} from '../data/defaultData';
import { SCRAPBOOK_CONFIG } from '../config/scrapbookConfig';

const LS_KEYS = {
  reasons: 'dinda_scrapbook_reasons',
  memories: 'dinda_scrapbook_memories',
  vouchers: 'dinda_scrapbook_vouchers',
  notes: 'dinda_scrapbook_notes',
  settings: 'dinda_scrapbook_settings',
};

function readLocal(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocal(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Abaikan jika storage penuh
  }
}

// ==================== SETTINGS (Surat & Tanggal Jadian) ====================
export async function fetchSettings() {
  const fallback = {
    anniversaryDate: SCRAPBOOK_CONFIG.anniversaryDate,
    letter: SCRAPBOOK_CONFIG.defaultLetter,
  };

  if (!isFirebaseConfigured) {
    return readLocal(LS_KEYS.settings, fallback);
  }

  const ref = doc(db, 'settings', 'main');
  const snap = await getDoc(ref);
  if (!snap.exists()) return fallback;
  return { ...fallback, ...snap.data() };
}

export async function saveSettings(newSettings) {
  if (!isFirebaseConfigured) {
    writeLocal(LS_KEYS.settings, newSettings);
    return newSettings;
  }
  const ref = doc(db, 'settings', 'main');
  await setDoc(ref, newSettings, { merge: true });
  return newSettings;
}

// ==================== REASONS ====================
export async function fetchReasons() {
  if (!isFirebaseConfigured) {
    return readLocal(LS_KEYS.reasons, DEFAULT_REASONS);
  }
  const q = query(collection(db, 'reasons'), orderBy('order', 'asc'));
  const snap = await getDocs(q);
  if (snap.empty) return DEFAULT_REASONS;
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function addReason(reason) {
  if (!isFirebaseConfigured) {
    const list = readLocal(LS_KEYS.reasons, DEFAULT_REASONS);
    const created = { ...reason, id: `reason-${Date.now()}` };
    const updated = [...list, created];
    writeLocal(LS_KEYS.reasons, updated);
    return created;
  }
  const docRef = await addDoc(collection(db, 'reasons'), {
    ...reason,
    createdAt: serverTimestamp(),
  });
  return { id: docRef.id, ...reason };
}

export async function toggleReasonFavorite(id, nextValue) {
  if (!isFirebaseConfigured) {
    const list = readLocal(LS_KEYS.reasons, DEFAULT_REASONS);
    const updated = list.map((r) => (r.id === id ? { ...r, isFavorited: nextValue } : r));
    writeLocal(LS_KEYS.reasons, updated);
    return;
  }
  try {
    await updateDoc(doc(db, 'reasons', id), { isFavorited: nextValue });
  } catch {
    // Jika masih data demo yang belum di-seed ke Firestore
  }
}

export async function deleteReason(id) {
  if (!isFirebaseConfigured) {
    const list = readLocal(LS_KEYS.reasons, DEFAULT_REASONS).filter((r) => r.id !== id);
    writeLocal(LS_KEYS.reasons, list);
    return;
  }
  await deleteDoc(doc(db, 'reasons', id));
}

export async function updateReason(id, updates) {
  if (!isFirebaseConfigured) {
    const list = readLocal(LS_KEYS.reasons, DEFAULT_REASONS);
    const updated = list.map((r) => (r.id === id ? { ...r, ...updates } : r));
    writeLocal(LS_KEYS.reasons, updated);
    return { id, ...updates };
  }
  await setDoc(
    doc(db, 'reasons', id),
    { ...updates, updatedAt: serverTimestamp() },
    { merge: true }
  );
  return { id, ...updates };
}

// ==================== MEMORIES (Polaroid) ====================
export async function fetchMemories() {
  if (!isFirebaseConfigured) {
    return readLocal(LS_KEYS.memories, DEFAULT_MEMORIES);
  }
  const snap = await getDocs(collection(db, 'memories'));
  if (snap.empty) return DEFAULT_MEMORIES;
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function addMemory(memory) {
  if (!isFirebaseConfigured) {
    const list = readLocal(LS_KEYS.memories, DEFAULT_MEMORIES);
    const created = { ...memory, id: `mem-${Date.now()}`, likes: 0 };
    writeLocal(LS_KEYS.memories, [created, ...list]);
    return created;
  }
  const docRef = await addDoc(collection(db, 'memories'), {
    ...memory,
    likes: 0,
    createdAt: serverTimestamp(),
  });
  return { id: docRef.id, ...memory, likes: 0 };
}

export async function likeMemory(id) {
  if (!isFirebaseConfigured) {
    const list = readLocal(LS_KEYS.memories, DEFAULT_MEMORIES);
    const updated = list.map((m) =>
      m.id === id ? { ...m, likes: (m.likes || 0) + 1 } : m
    );
    writeLocal(LS_KEYS.memories, updated);
    return;
  }
  try {
    await updateDoc(doc(db, 'memories', id), { likes: increment(1) });
  } catch {
    // Abaikan jika data demo belum di-seed
  }
}

export async function deleteMemory(id) {
  if (!isFirebaseConfigured) {
    const list = readLocal(LS_KEYS.memories, DEFAULT_MEMORIES).filter((m) => m.id !== id);
    writeLocal(LS_KEYS.memories, list);
    return;
  }
  await deleteDoc(doc(db, 'memories', id));
}

export async function updateMemory(id, updates) {
  if (!isFirebaseConfigured) {
    const list = readLocal(LS_KEYS.memories, DEFAULT_MEMORIES);
    const updated = list.map((m) => (m.id === id ? { ...m, ...updates } : m));
    writeLocal(LS_KEYS.memories, updated);
    return { id, ...updates };
  }
  await setDoc(
    doc(db, 'memories', id),
    { ...updates, updatedAt: serverTimestamp() },
    { merge: true }
  );
  return { id, ...updates };
}

// ==================== VOUCHERS ====================
export async function fetchVouchers() {
  if (!isFirebaseConfigured) {
    return readLocal(LS_KEYS.vouchers, DEFAULT_VOUCHERS);
  }
  const snap = await getDocs(collection(db, 'vouchers'));
  if (snap.empty) return DEFAULT_VOUCHERS;
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function claimVoucher(id) {
  const claimedAt = new Date().toISOString();
  if (!isFirebaseConfigured) {
    const list = readLocal(LS_KEYS.vouchers, DEFAULT_VOUCHERS);
    const updated = list.map((v) =>
      v.id === id ? { ...v, isClaimed: true, claimedAt } : v
    );
    writeLocal(LS_KEYS.vouchers, updated);
    return claimedAt;
  }
  try {
    await updateDoc(doc(db, 'vouchers', id), { isClaimed: true, claimedAt });
  } catch {
    // Abaikan jika data demo belum di-seed
  }
  return claimedAt;
}

export async function resetVoucher(id) {
  if (!isFirebaseConfigured) {
    const list = readLocal(LS_KEYS.vouchers, DEFAULT_VOUCHERS);
    const updated = list.map((v) =>
      v.id === id ? { ...v, isClaimed: false, claimedAt: null } : v
    );
    writeLocal(LS_KEYS.vouchers, updated);
    return;
  }
  await updateDoc(doc(db, 'vouchers', id), { isClaimed: false, claimedAt: null });
}

export async function addVoucher(voucher) {
  if (!isFirebaseConfigured) {
    const list = readLocal(LS_KEYS.vouchers, DEFAULT_VOUCHERS);
    const created = { ...voucher, id: `voucher-${Date.now()}`, isClaimed: false, claimedAt: null };
    writeLocal(LS_KEYS.vouchers, [...list, created]);
    return created;
  }
  const docRef = await addDoc(collection(db, 'vouchers'), {
    ...voucher,
    isClaimed: false,
    claimedAt: null,
  });
  return { id: docRef.id, ...voucher, isClaimed: false, claimedAt: null };
}

export async function deleteVoucher(id) {
  if (!isFirebaseConfigured) {
    const list = readLocal(LS_KEYS.vouchers, DEFAULT_VOUCHERS).filter((v) => v.id !== id);
    writeLocal(LS_KEYS.vouchers, list);
    return;
  }
  await deleteDoc(doc(db, 'vouchers', id));
}

export async function updateVoucher(id, updates) {
  if (!isFirebaseConfigured) {
    const list = readLocal(LS_KEYS.vouchers, DEFAULT_VOUCHERS);
    const updated = list.map((v) => (v.id === id ? { ...v, ...updates } : v));
    writeLocal(LS_KEYS.vouchers, updated);
    return { id, ...updates };
  }
  await setDoc(
    doc(db, 'vouchers', id),
    { ...updates, updatedAt: serverTimestamp() },
    { merge: true }
  );
  return { id, ...updates };
}

// ==================== STICKY NOTES ====================
export async function fetchNotes() {
  if (!isFirebaseConfigured) {
    return readLocal(LS_KEYS.notes, DEFAULT_NOTES);
  }
  const snap = await getDocs(collection(db, 'notes'));
  if (snap.empty) return DEFAULT_NOTES;
  const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  return items.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
}

export async function addNote(note) {
  const payload = {
    ...note,
    createdAt: new Date().toISOString(),
  };
  if (!isFirebaseConfigured) {
    const list = readLocal(LS_KEYS.notes, DEFAULT_NOTES);
    const created = { ...payload, id: `note-${Date.now()}` };
    writeLocal(LS_KEYS.notes, [created, ...list]);
    return created;
  }
  const docRef = await addDoc(collection(db, 'notes'), payload);
  return { id: docRef.id, ...payload };
}

export async function deleteNote(id) {
  if (!isFirebaseConfigured) {
    const list = readLocal(LS_KEYS.notes, DEFAULT_NOTES).filter((n) => n.id !== id);
    writeLocal(LS_KEYS.notes, list);
    return;
  }
  await deleteDoc(doc(db, 'notes', id));
}

// ==================== SEED DATA AWAL KE FIREBASE ====================
export async function seedInitialDataToFirebase() {
  if (!isFirebaseConfigured) {
    throw new Error('Isi file .env Firebase dulu sebelum melakukan seed data ke Firestore.');
  }

  for (const r of DEFAULT_REASONS) {
    const { id, ...data } = r;
    await setDoc(doc(db, 'reasons', id), data);
  }
  for (const m of DEFAULT_MEMORIES) {
    const { id, ...data } = m;
    await setDoc(doc(db, 'memories', id), data);
  }
  for (const v of DEFAULT_VOUCHERS) {
    const { id, ...data } = v;
    await setDoc(doc(db, 'vouchers', id), data);
  }
  for (const n of DEFAULT_NOTES) {
    const { id, ...data } = n;
    await setDoc(doc(db, 'notes', id), data);
  }
  await setDoc(doc(db, 'settings', 'main'), {
    anniversaryDate: SCRAPBOOK_CONFIG.anniversaryDate,
    letter: SCRAPBOOK_CONFIG.defaultLetter,
  });
}
