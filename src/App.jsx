import React from "react";
import { Routes, Route, Link, Navigate, useLocation } from "react-router-dom";
import { Heart, Menu, ShieldCheck, LogOut, LayoutDashboard } from "lucide-react";
import { useAuth } from "./context/AuthContext";
import { firebaseReady } from "./firebase";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import AuthPage from "./pages/AuthPage";
import Customer from "./pages/Customer";
import Editor from "./pages/Editor";
import PublicInvite from "./pages/PublicInvite";
import Admin from "./pages/Admin";
import { ToastProvider } from "./ui";

function Guard({ children, admin=false }) {
  const { user, loading, isAdmin } = useAuth();
  if (loading) return <div className="center-page">Memuat akun...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (admin && !isAdmin) return <Navigate to="/dashboard" replace />;
  return children;
}
function Header() {
  const { user, profile, logout, isAdmin } = useAuth();
  const loc = useLocation();
  return <header className="topbar"><Link to="/" className="brand"><span className="brand-mark"><Heart size={18}/></span><span>SAHARA<small>INVITATION</small></span></Link>
    <nav><Link className={loc.pathname==="/templates"?"active":""} to="/templates">Template</Link><a href="/#cara">Cara Kerja</a><a href="/#harga">Harga</a></nav>
    <div className="top-actions">{user ? <><Link className="btn btn-soft btn-small" to={isAdmin?"/admin":"/dashboard"}>{isAdmin?<ShieldCheck size={16}/>:<LayoutDashboard size={16}/>} {isAdmin?"Admin":"Dashboard"}</Link><button className="icon-btn" title="Keluar" onClick={logout}><LogOut size={17}/></button></> : <><Link to="/login" className="text-link">Masuk</Link><Link to="/register" className="btn btn-primary btn-small">Mulai Sekarang</Link></>}</div>
  </header>;
}
export default function App() {
  return <ToastProvider><div className="app-shell">
    {!firebaseReady && <div className="setup-banner">Firebase belum dikonfigurasi. Isi file <b>.env</b> mengikuti <b>.env.example</b>, lalu jalankan ulang aplikasi.</div>}
    <Header/>
    <Routes>
      <Route path="/" element={<Home/>}/><Route path="/templates" element={<Catalog/>}/>
      <Route path="/login" element={<AuthPage/>}/><Route path="/register" element={<AuthPage register/>}/>
      <Route path="/dashboard" element={<Guard><Customer/></Guard>}/>
      <Route path="/editor/:id" element={<Guard><Editor/></Guard>}/>
      <Route path="/admin" element={<Guard admin><Admin/></Guard>}/>
      <Route path="/i/:slug" element={<PublicInvite/>}/>
      <Route path="*" element={<Navigate to="/" replace/>}/>
    </Routes>
    <footer className="footer"><div className="brand"><span className="brand-mark"><Heart size={16}/></span><span>SAHARA<small>INVITATION</small></span></div><p>Merangkai doa, mengabadikan momen.</p><small>© {new Date().getFullYear()} SAHARA Invitation</small></footer>
  </div></ToastProvider>;
}