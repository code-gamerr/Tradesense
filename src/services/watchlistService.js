import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "./firebase";

const getWatchlistRef = () => {
  if (!db) throw new Error("Firestore not configured");
  return collection(db, "watchlist");
};

export function watchUserWatchlist(userId, onData, onError) {
  if (!db) {
    onError(new Error("Firestore not configured"));
    return () => {};
  }
  
  const watchlistRef = getWatchlistRef();
  const q = query(
    watchlistRef,
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(q, (snap) => {
    const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    onData(items);
  }, onError);
}

export async function addToWatchlist(payload) {
  const watchlistRef = getWatchlistRef();
  const body = {
    ...payload,
    createdAt: serverTimestamp(),
  };
  const result = await addDoc(watchlistRef, body);
  return result.id;
}

export async function updateWatchlistItem(id, payload) {
  if (!db) throw new Error("Firestore not configured");
  await updateDoc(doc(db, "watchlist", id), {
    ...payload,
    updatedAt: serverTimestamp(),
  });
}

export async function removeFromWatchlist(id) {
  if (!db) throw new Error("Firestore not configured");
  await deleteDoc(doc(db, "watchlist", id));
}
