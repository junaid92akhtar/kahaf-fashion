"use client";

import { useState } from "react";
import { firebaseAuth } from "@/lib/firebase/client";

export default function MediaPage() {
  const [status,setStatus]=useState("");
  async function upload(files: FileList|null) {
    if (!files?.length) return;
    const token=await firebaseAuth.currentUser?.getIdToken();
    if (!token) { setStatus("Please sign in again."); return; }
    const authResponse=await fetch("/api/imagekit/auth",{method:"POST",headers:{Authorization:`Bearer ${token}`}});
    const auth=await authResponse.json();
    if (!authResponse.ok) {setStatus(auth.error || "Upload unavailable.");return;}
    setStatus("Uploading...");
    for (const file of Array.from(files)) {
      if (!["image/jpeg","image/png","image/webp"].includes(file.type) || file.size>10*1024*1024) {setStatus(`Rejected ${file.name}: use JPG, PNG or WEBP under 10 MB.`);continue;}
      const form=new FormData();form.append("file",file);form.append("fileName",file.name);form.append("publicKey",auth.publicKey);form.append("signature",auth.signature);form.append("expire",String(auth.expire));form.append("token",auth.token);
      const response=await fetch("https://upload.imagekit.io/api/v1/files/upload",{method:"POST",body:form});
      if (!response.ok){setStatus(`Upload failed: ${file.name}`);continue;}
      const result=await response.json();setStatus(`${file.name}: ${result.url}`);
    }
  }
  return <section className="section"><p className="hero-kicker">Admin</p><h1 style={{fontFamily:"var(--font-space)",fontSize:48}}>Media library</h1><label className="button-secondary" style={{cursor:"pointer",width:"fit-content"}}>Choose images<input type="file" accept="image/jpeg,image/png,image/webp" multiple hidden onChange={(event)=>upload(event.target.files)} /></label><p aria-live="polite" style={{overflowWrap:"anywhere",marginTop:20}}>{status}</p></section>;
}
