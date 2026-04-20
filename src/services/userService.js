import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "./firebase";

export async function createUser(uid, userData) {
  if (!db) {
    console.warn("Firestore not configured, skipping user creation");
    return;
  }
  await setDoc(doc(db, "users", uid), {
    ...userData,
    createdAt: new Date().toISOString(),
  });
}

export async function getUser(uid) {
  if (!db) {
    console.warn("Firestore not configured, returning null user");
    return null;
  }
  const snap = await getDoc(doc(db, "users", uid));
  return snap.exists() ? snap.data() : null;
}
