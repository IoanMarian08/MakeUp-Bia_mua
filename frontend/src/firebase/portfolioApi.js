import { addDoc, collection, deleteDoc, doc, getDocs, orderBy, query, serverTimestamp, updateDoc } from 'firebase/firestore';
import { portfolioSeed } from '../data/portfolio';
import { db, isFirebaseConfigured } from './firebaseConfig';

const STORAGE_KEY = 'bia-mua-portfolio';

const readLocal = () => JSON.parse(localStorage.getItem(STORAGE_KEY) || JSON.stringify(portfolioSeed));
const writeLocal = (items) => localStorage.setItem(STORAGE_KEY, JSON.stringify(items));

export async function getPortfolioItems() {
  if (!isFirebaseConfigured) return readLocal();

  const snapshot = await getDocs(query(collection(db, 'portfolio'), orderBy('createdAt', 'desc')));
  const items = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
  return items.length ? items : portfolioSeed;
}

export async function savePortfolioItem(payload) {
  if (!isFirebaseConfigured) {
    const items = readLocal();
    const nextItem = payload.id ? payload : { ...payload, id: crypto.randomUUID() };
    const next = payload.id ? items.map((item) => (item.id === payload.id ? nextItem : item)) : [nextItem, ...items];
    writeLocal(next);
    return nextItem;
  }

  if (payload.id) {
    const { id, ...data } = payload;
    await updateDoc(doc(db, 'portfolio', id), data);
    return payload;
  }

  const docRef = await addDoc(collection(db, 'portfolio'), { ...payload, createdAt: serverTimestamp() });
  return { id: docRef.id, ...payload };
}

export async function deletePortfolioItem(id) {
  if (!isFirebaseConfigured) {
    writeLocal(readLocal().filter((item) => item.id !== id));
    return;
  }

  await deleteDoc(doc(db, 'portfolio', id));
}
