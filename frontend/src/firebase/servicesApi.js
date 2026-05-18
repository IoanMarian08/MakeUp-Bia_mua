import { addDoc, collection, deleteDoc, doc, getDocs, orderBy, query, serverTimestamp, updateDoc } from 'firebase/firestore';
import { serviceSeed } from '../data/services';
import { db, isFirebaseConfigured } from './firebaseConfig';

const STORAGE_KEY = 'bia-mua-services';

const readLocal = () => JSON.parse(localStorage.getItem(STORAGE_KEY) || JSON.stringify(serviceSeed));
const writeLocal = (services) => localStorage.setItem(STORAGE_KEY, JSON.stringify(services));

export async function getServices() {
  if (!isFirebaseConfigured) return readLocal();

  const snapshot = await getDocs(query(collection(db, 'services'), orderBy('createdAt', 'desc')));
  const services = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
  return services.length ? services : serviceSeed;
}

export async function saveService(payload) {
  if (!isFirebaseConfigured) {
    const services = readLocal();
    const nextItem = payload.id ? payload : { ...payload, id: crypto.randomUUID() };
    const next = payload.id ? services.map((item) => (item.id === payload.id ? nextItem : item)) : [nextItem, ...services];
    writeLocal(next);
    return nextItem;
  }

  if (payload.id) {
    const { id, ...data } = payload;
    await updateDoc(doc(db, 'services', id), data);
    return payload;
  }

  const docRef = await addDoc(collection(db, 'services'), { ...payload, createdAt: serverTimestamp() });
  return { id: docRef.id, ...payload };
}

export async function deleteService(id) {
  if (!isFirebaseConfigured) {
    writeLocal(readLocal().filter((item) => item.id !== id));
    return;
  }

  await deleteDoc(doc(db, 'services', id));
}
