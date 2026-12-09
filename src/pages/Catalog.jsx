import React,{useEffect,useMemo,useState} from "react";
import { Link } from "react-router-dom";
import { Search, ArrowUpRight } from "lucide-react";
import { collection,getDocs,query,where } from "firebase/firestore";
import { db,firebaseReady } from "../firebase";
import { Loading,Empty } from "../ui";
const defaults=[
{id:"demo-islamic",name:"Islamic Sage",category:"Syar'i",description:"Nuansa sage, botanical, dan ornamen geometris.",price:99000,accent:"sage",active:true},
{id:"demo-jawa",name:"Jawa Heritage",category:"Adat Jawa",description:"Sentuhan batik dan warna bumi yang hangat.",price:199000,accent:"sand",active:true},
{id:"demo-bugis",name:"Bugis Royal",category:"Adat Bugis",description:"Terinspirasi Lipa Sabbe dan keanggunan Bugis.",price:199000,accent:"rose",active:true},
{id:"demo-minang",name:"Minang Maroon",category:"Adat Minang",description:"Palet maroon dan emas yang megah.",price:199000,accent:"wine",active:true},
{id:"demo-modern",name:"Ivory Minimal",category:"Modern",description:"Editorial minimal dengan tipografi elegan.",price:49000,accent:"ivory",active:true},
{id:"demo-sunda",name:"Sunda Garden",category:"Adat Sunda",description:"Floral lembut dengan sentuhan tradisi Sunda.",price:149000,accent:"sage",active:true}
];
export default function Catalog(){
 const [items,setItems]=useState(defaults),[loading,setLoading]=useState(true),[search,setSearch]=useState(""),[cat,setCat]=useState("Semua");
 useEffect(()=>{(async()=>{if(firebaseReady){try{const s=await getDocs(query(collection(db,"templates"),where("active","==",true)));if(!s.empty)setItems(s.docs.map(d=>({id:d.id,...d.data()})));}catch(e){console.error(e)}}setLoading(false)})()},[]);
 const cats=["Semua","Syar'i","Adat Jawa","Adat Bugis","Adat Minang","Adat Sunda","Modern"];
 const filtered=useMemo(()=>items.filter(x=>(cat==="Semua"||x.category===cat)&&`${x.name} ${x.category}`.toLowerCase().includes(search.toLowerCase())),[items,cat,search]);
 return <main className="container page"><div className="page-heading"><span className="eyebrow">THE COLLECTION</span><h1>Temukan desain yang terasa seperti kamu.</h1><p>Kurasi desain Islami, adat Nusantara, dan modern untuk momen istimewa.</p></div><div className="catalog-tools"><div className="search-box"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Cari template..."/></div><div className="filter-pills">{cats.map(c=><button className={cat===c?"filter active":"filter"} onClick={()=>setCat(c)} key={c}>{c}</button>)}</div></div>{loading?<Loading/>:filtered.length===0?<Empty title="Template tidak ditemukan" desc="Coba kata kunci atau kategori lain."/>:<div className="catalog-grid">{filtered.map((x,i)=><article className="catalog-card" key={x.id}><div className={`catalog-art ${x.accent||"sage"}`}><span className="catalog-art-top">THE WEDDING OF</span><div className="catalog-art-symbol">{["۞","❋","✺","✧"][i%4]}</div><strong>{x.sampleNames||"A & N"}</strong><span className="catalog-art-bottom">SAVE THE DATE · 2027</span><span className="catalog-category">{x.category}</span></div><div className="catalog-card-body"><div><h3>{x.name}</h3><p>{x.description}</p><b>Rp{Number(x.price||0).toLocaleString("id-ID")}</b></div><Link to="/register" className="round-arrow" title="Gunakan template"><ArrowUpRight size={19}/></Link></div></article>)}</div>}</main>
}