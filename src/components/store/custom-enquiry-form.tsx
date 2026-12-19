"use client";

import { useState } from "react";
import { WHATSAPP_NUMBER } from "@/lib/whatsapp";

export function CustomEnquiryForm() {
  const [status, setStatus] = useState("");
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const description = String(form.get("description") || "").trim();
    const referenceUrl = String(form.get("referenceUrl") || "").trim();
    if (name.length < 2 || phone.length < 7 || description.length < 10) { setStatus("Please complete the required fields."); return; }
    const message = [`Hello Kahaf Fashion,`, ``, `Custom design enquiry`, `Name: ${name}`, `Contact: ${phone}`, `Requirements: ${description}`, referenceUrl ? `Reference: ${referenceUrl}` : ""].filter(Boolean).join("\n");
    setStatus("Opening WhatsApp...");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }
  return <form className="form-grid" onSubmit={submit}><label>Name *<input name="name" required minLength={2} /></label><label>Contact number *<input name="phone" required minLength={7} /></label><label className="full">Design description *<textarea name="description" required minLength={10} /></label><label className="full">Reference image URL<input name="referenceUrl" type="url" /></label><div className="full"><button className="button-primary" type="submit">Send via WhatsApp</button><p aria-live="polite">{status}</p></div></form>;
}
