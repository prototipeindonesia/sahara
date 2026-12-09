import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile } from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db, firebaseReady } from "../firebase";

const Ctx = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!firebaseReady) { setLoading(false); return; }
    return onAuthStateChanged(auth, async u => {
      setUser(u);
      if (u) {
        try {
          const snap = await getDoc(doc(db, "users", u.uid));
          setProfile(snap.exists() ? snap.data() : { name: u.displayName || "", email: u.email, role: "customer" });
        } catch { setProfile({ name: u.displayName || "", email: u.email, role: "customer" }); }
      } else setProfile(null);
      setLoading(false);
    });
  }, []);
  const register = async (name, email, password) => {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName: name });
    await setDoc(doc(db, "users", cred.user.uid), { name, email, role: "customer", createdAt: serverTimestamp() });
    setProfile({ name, email, role: "customer" });
  };
  const login = (email, password) => signInWithEmailAndPassword(auth, email, password);
  const logout = () => signOut(auth);
  return <Ctx.Provider value={{ user, profile, loading, register, login, logout, isAdmin: ["admin","superadmin"].includes(profile?.role) }}>{children}</Ctx.Provider>;
}
export const useAuth = () => useContext(Ctx);