import React, { createContext, useContext, useState } from "react";
import { CheckCircle2, AlertCircle, X } from "lucide-react";
const ToastCtx = createContext(()=>{});
export function ToastProvider({children}) {
  const [items,setItems] = useState([]);
  const toast = (message,type="success") => { const id=Date.now(); setItems(v=>[...v,{id,message,type}]); setTimeout(()=>setItems(v=>v.filter(x=>x.id!==id)),3600); };
  return <ToastCtx.Provider value={toast}>{children}<div className="toast-stack">{items.map(x=><div className="toast" key={x.id}><span>{x.type==="error"?<AlertCircle/>:<CheckCircle2/>}</span>{x.message}<button onClick={()=>setItems(v=>v.filter(y=>y.id!==x.id))}><X size={15}/></button></div>)}</div></ToastCtx.Provider>;
}
export const useToast = () => useContext(ToastCtx);
export function Loading({label="Memuat..."}) { return <div className="loading"><span className="spinner"/>{label}</div>; }
export function Empty({title="Belum ada data",desc="Data akan tampil di sini."}) { return <div className="empty"><div className="empty-icon">✦</div><b>{title}</b><p>{desc}</p></div>; }
export function SectionTitle({eyebrow,title,desc,action}) { return <div className="section-title"><div>{eyebrow&&<span className="eyebrow">{eyebrow}</span>}<h2>{title}</h2>{desc&&<p>{desc}</p>}</div>{action}</div>; }