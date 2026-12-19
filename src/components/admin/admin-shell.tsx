"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, collection, deleteDoc, doc, getDocs, serverTimestamp, updateDoc } from "firebase/firestore";
import { firebaseAuth, firebaseDb } from "@/lib/firebase/client";
import type { Product } from "@/types/product";
import { getProductImages } from "@/lib/legacy-image";
import { productSchema } from "@/lib/validation";

const ADMIN_EMAIL = "kahaffashion657@gmail.com";

export function AdminShell() {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [loginError, setLoginError] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [status, setStatus] = useState("");

  useEffect(() => onAuthStateChanged(firebaseAuth, async (user) => {
    if (user?.email?.toLowerCase() === ADMIN_EMAIL) {
      setUserEmail(user.email);
      await loadProducts();
    } else {
      if (user) await signOut(firebaseAuth);
      setUserEmail(null);
    }
    setLoading(false);
  }), []);

  async function loadProducts() {
    const snapshot = await getDocs(collection(firebaseDb,"products"));
    setProducts(snapshot.docs.map((item) => ({id:item.id,...item.data()} as Product)));
  }

  async function login(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      const credential = await signInWithEmailAndPassword(firebaseAuth,String(form.get("email")).trim(),String(form.get("password")));
      if (credential.user.email?.toLowerCase() !== ADMIN_EMAIL) { setLoginError("This account is not authorized."); await signOut(firebaseAuth); }
    } catch { setLoginError("Incorrect email or password."); }
  }

  async function saveProduct(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const parsed = productSchema.safeParse({
      name:String(form.get("name")).trim(),
      price:Number(form.get("price")),
      category:String(form.get("category")).trim() || undefined,
      code:String(form.get("code")).trim() || undefined,
      stock:Number(form.get("stock") || 0),
      description:String(form.get("description")).trim() || undefined,
      images:String(form.get("images")).split(/\n|,/).map((value)=>value.trim()).filter(Boolean),
      featured:form.get("featured")==="on",
      available:form.get("available")==="on",
    });
    if (!parsed.success) { setStatus(parsed.error.issues[0]?.message || "Invalid product details."); return; }
    setStatus("Saving...");
    if (editingId) await updateDoc(doc(firebaseDb,"products",editingId),{...parsed.data,updatedAt:serverTimestamp()});
    else await addDoc(collection(firebaseDb,"products"),{...parsed.data,createdAt:serverTimestamp()});
    (event.currentTarget as HTMLFormElement).reset();
    setEditingId(null); setStatus("Product saved.");
    await loadProducts();
  }

  async function removeProduct(product: Product) {
    if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) return;
    await deleteDoc(doc(firebaseDb,"products",product.id));
    await loadProducts();
  }

  function editProduct(product: Product) {
    setEditingId(product.id);
    setStatus(`Editing ${product.name}`);
  }

  if (loading) return <div className="empty-state" style={{margin:40}}>Loading admin...</div>;
  if (!userEmail) return (
    <section className="form-page" style={{maxWidth:460}}>
      <p className="hero-kicker">Kahaf Fashion</p><h1 style={{fontFamily:"var(--font-space)",fontSize:48,letterSpacing:"-.04em"}}>Admin login</h1>
      <form className="form-grid" onSubmit={login}>
        <label className="full">Email<input name="email" type="email" required /></label>
        <label className="full">Password<input name="password" type="password" required /></label>
        <div className="full"><button className="button-primary" type="submit">Login</button><p aria-live="polite" style={{color:"#a14f64"}}>{loginError}</p></div>
      </form>
    </section>
  );

  return (
    <section className="section">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:16,flexWrap:"wrap"}}><div><p className="hero-kicker">Administrator</p><h1 style={{fontFamily:"var(--font-space)",fontSize:48,margin:"8px 0"}}>Dashboard</h1></div><button className="button-secondary" onClick={() => signOut(firebaseAuth)}>Logout</button></div>
      <nav style={{display:"flex",gap:10,margin:"20px 0",flexWrap:"wrap"}}><Link className="button-secondary" href="/admin">Products</Link><Link className="button-secondary" href="/admin/collections">Collections</Link><Link className="button-secondary" href="/admin/media">Media</Link><Link className="button-secondary" href="/admin/enquiries">Enquiries</Link><Link className="button-secondary" href="/admin/settings">Settings</Link></nav>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:30}}>{[
        ["Total",products.length],["Active",products.filter((p)=>p.available!==false).length],["Out of stock",products.filter((p)=>(p.stock||0)<=0).length],["Featured",products.filter((p)=>p.featured).length]
      ].map(([label,value])=> <div key={String(label)} style={{border:"1px solid #e5deec",borderRadius:16,padding:18}}><p style={{color:"var(--muted)",fontSize:12}}>{label}</p><strong style={{fontFamily:"var(--font-space)",fontSize:28}}>{value}</strong></div>)}</div>
      <div style={{border:"1px solid #e5deec",borderRadius:18,padding:20}}>
        <h2 style={{fontFamily:"var(--font-space)"}}>{editingId ? "Edit product" : "Add product"}</h2>
        <form className="form-grid" onSubmit={saveProduct}>
          <label>Name *<input name="name" required minLength={2} defaultValue={editingId ? products.find((p)=>p.id===editingId)?.name : ""} /></label>
          <label>Price *<input name="price" type="number" min="0" required defaultValue={editingId ? products.find((p)=>p.id===editingId)?.price : ""} /></label>
          <label>Category<select name="category" defaultValue={editingId ? products.find((p)=>p.id===editingId)?.category : ""}><option value="">Select category</option>{["Zari Work","Hand Work","Neckline Design","Sleeve Work","Bridal Collection","Party Wear","Custom Designs"].map((value)=><option key={value}>{value}</option>)}</select></label>
          <label>Product code<input name="code" defaultValue={editingId ? products.find((p)=>p.id===editingId)?.code : ""} /></label>
          <label>Stock quantity<input name="stock" type="number" min="0" defaultValue={editingId ? products.find((p)=>p.id===editingId)?.stock || 0 : 0} /></label>
          <label>Image URLs *<textarea name="images" required defaultValue={editingId ? getProductImages(products.find((p)=>p.id===editingId) || {}).join("\n") : ""} /></label>
          <label className="full">Description<textarea name="description" defaultValue={editingId ? products.find((p)=>p.id===editingId)?.description : ""} /></label>
          <label className="full"><input type="checkbox" name="featured" defaultChecked={editingId ? products.find((p)=>p.id===editingId)?.featured : false} /> Featured product</label>
          <label className="full"><input type="checkbox" name="available" defaultChecked={editingId ? products.find((p)=>p.id===editingId)?.available!==false : true} /> Available</label>
          <div className="full"><button className="button-primary" type="submit">{editingId?"Update product":"Add product"}</button>{editingId && <button type="button" className="button-secondary" style={{marginLeft:8}} onClick={()=>setEditingId(null)}>Cancel</button>}<p aria-live="polite">{status}</p></div>
        </form>
      </div>
      <div style={{marginTop:30}}>
        <h2 style={{fontFamily:"var(--font-space)"}}>Products</h2>
        {products.map((product)=> <article key={product.id} style={{display:"flex",justifyContent:"space-between",gap:12,borderBottom:"1px solid #eee",padding:"14px 0",alignItems:"center"}}><div><strong>{product.name}</strong><p style={{margin:"4px 0",color:"var(--muted)",fontSize:13}}>₹{product.price} · Stock {product.stock||0}</p></div><div><button className="button-secondary" onClick={()=>editProduct(product)}>Edit</button><button className="button-secondary" style={{marginLeft:8}} onClick={()=>removeProduct(product)}>Delete</button></div></article>)}
      </div>
    </section>
  );
}
