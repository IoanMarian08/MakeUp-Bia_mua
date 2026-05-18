import { randomUUID } from 'node:crypto';
import { firestore, isFirebaseAdminConfigured } from '../config/firebaseAdmin.js';

const memoryCollections = new Map();

function getMemoryCollection(name, seed = []) {
  if (!memoryCollections.has(name)) {
    memoryCollections.set(name, [...seed]);
  }

  return memoryCollections.get(name);
}

export function createCollectionService(name, seed = []) {
  const memoryItems = () => getMemoryCollection(name, seed);

  return {
    async list() {
      if (!isFirebaseAdminConfigured) return memoryItems();

      const snapshot = await firestore.collection(name).orderBy('createdAt', 'desc').get();
      return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    },

    async create(payload) {
      const item = {
        ...payload,
        id: randomUUID(),
        createdAt: new Date().toISOString(),
      };

      if (!isFirebaseAdminConfigured) {
        memoryItems().unshift(item);
        return item;
      }

      const { id, ...data } = item;
      const docRef = await firestore.collection(name).add(data);
      return { ...item, id: docRef.id };
    },

    async update(id, payload) {
      if (!isFirebaseAdminConfigured) {
        const items = memoryItems();
        const index = items.findIndex((item) => item.id === id);
        if (index === -1) return null;
        items[index] = { ...items[index], ...payload };
        return items[index];
      }

      await firestore.collection(name).doc(id).update(payload);
      const snapshot = await firestore.collection(name).doc(id).get();
      return { id: snapshot.id, ...snapshot.data() };
    },

    async remove(id) {
      if (!isFirebaseAdminConfigured) {
        const items = memoryItems();
        const index = items.findIndex((item) => item.id === id);
        if (index !== -1) items.splice(index, 1);
        return;
      }

      await firestore.collection(name).doc(id).delete();
    },
  };
}
