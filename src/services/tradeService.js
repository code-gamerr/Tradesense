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

const getTradesRef = () => {
  if (!db) throw new Error("Firestore not configured");
  return collection(db, "trades");
};

export function watchUserTrades(userId, onData, onError) {
  if (!db) {
    onError(new Error("Firestore not configured"));
    return () => {};
  }
  
  const tradesRef = getTradesRef();
  const q = query(
    tradesRef,
    where("userId", "==", userId),
    orderBy("timestamp", "desc")
  );
  
  console.log("Setting up trades listener for user:", userId);
  
  return onSnapshot(q, (snap) => {
    console.log("Trades snapshot received, count:", snap.docs.length);
    const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    onData(items);
  }, (error) => {
    console.error("Trades listener error:", error);
    onError(error);
  });
}

export async function createTrade(payload) {
  const tradesRef = getTradesRef();
  const body = {
    ...payload,
    timestamp: serverTimestamp(),
    createdAt: serverTimestamp(),
  };
  const result = await addDoc(tradesRef, body);
  return result.id;
}

export async function updateTrade(id, payload) {
  if (!db) throw new Error("Firestore not configured");
  await updateDoc(doc(db, "trades", id), {
    ...payload,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteTrade(id) {
  if (!db) throw new Error("Firestore not configured");
  await deleteDoc(doc(db, "trades", id));
}
