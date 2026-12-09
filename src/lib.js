import { addDoc, collection, deleteDoc, doc, getDocs, orderBy, query, serverTimestamp, updateDoc, where } from "firebase/firestore";
import { db } from "./firebase";

export const money = n => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(Number(n || 0));
export const slugify = s => (s || "undangan").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
export const stamp = () => serverTimestamp();
export async function list(collectionName, constraints = []) {
  const q = query(collection(db, collectionName), ...constraints);
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}
export const create = (name, data) => addDoc(collection(db, name), { ...data, createdAt: stamp(), updatedAt: stamp() });
export const patch = (name, id, data) => updateDoc(doc(db, name, id), { ...data, updatedAt: stamp() });
export const remove = (name, id) => deleteDoc(doc(db, name, id));
export const owned = (name, uid) => list(name, [where("userId","==",uid)]);
export const byNewest = [orderBy("createdAt","desc")];