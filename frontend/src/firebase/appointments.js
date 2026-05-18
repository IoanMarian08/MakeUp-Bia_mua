import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebaseConfig';

const STORAGE_KEY = 'bia-mua-appointments';

const readLocal = () => JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
const writeLocal = (appointments) => localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));

export async function getAppointments() {
  if (!isFirebaseConfigured) return readLocal();

  const snapshot = await getDocs(query(collection(db, 'appointments'), orderBy('createdAt', 'desc')));
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
}

export async function getBookedSlots(date) {
  if (!date) return [];

  if (!isFirebaseConfigured) {
    return readLocal()
      .filter((item) => item.date === date && item.status !== 'cancelled')
      .map((item) => item.time);
  }

  const snapshot = await getDocs(query(collection(db, 'appointments'), where('date', '==', date)));
  return snapshot.docs
    .map((item) => item.data())
    .filter((item) => item.status !== 'cancelled')
    .map((item) => item.time);
}

export async function createAppointment(payload) {
  const duplicateSlots = await getBookedSlots(payload.date);
  if (duplicateSlots.includes(payload.time)) {
    throw new Error('This time slot is no longer available. Please choose another one.');
  }

  const appointment = {
    ...payload,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };

  if (!isFirebaseConfigured) {
    const appointments = readLocal();
    const next = [{ ...appointment, id: crypto.randomUUID() }, ...appointments];
    writeLocal(next);
    return next[0];
  }

  const docRef = await addDoc(collection(db, 'appointments'), {
    ...payload,
    status: 'pending',
    createdAt: serverTimestamp(),
  });
  return { id: docRef.id, ...appointment };
}

export async function updateAppointmentStatus(id, status) {
  if (!isFirebaseConfigured) {
    const next = readLocal().map((item) => (item.id === id ? { ...item, status } : item));
    writeLocal(next);
    return;
  }

  await updateDoc(doc(db, 'appointments', id), { status });
}

export async function deleteAppointment(id) {
  if (!isFirebaseConfigured) {
    writeLocal(readLocal().filter((item) => item.id !== id));
    return;
  }

  await deleteDoc(doc(db, 'appointments', id));
}
