import admin from 'firebase-admin';
import { env } from './env.js';

function getCredential() {
  if (env.firebase.serviceAccountJson) {
    return admin.credential.cert(JSON.parse(env.firebase.serviceAccountJson));
  }

  if (env.firebase.projectId && env.firebase.clientEmail && env.firebase.privateKey) {
    return admin.credential.cert({
      projectId: env.firebase.projectId,
      clientEmail: env.firebase.clientEmail,
      privateKey: env.firebase.privateKey,
    });
  }

  return null;
}

let firebaseAdmin = null;
let firestore = null;

try {
  const credential = getCredential();

  if (credential && !admin.apps.length) {
    firebaseAdmin = admin.initializeApp({
      credential,
      databaseURL: env.firebase.databaseUrl,
      storageBucket: env.firebase.storageBucket,
    });
    firestore = admin.firestore();
  }
} catch (error) {
  console.warn(`Firebase Admin not initialized: ${error.message}`);
}

export const isFirebaseAdminConfigured = Boolean(firestore);
export { firebaseAdmin, firestore };
