import type { Metadata } from "next";

export const metadata: Metadata = { title:"Contact", description:"Contact Kahaf Fashion." };

export default function ContactPage() {
  return <section className="content-page"><p className="hero-kicker">Connect</p><h1>Let&apos;s talk.</h1><p>For product enquiries and custom design discussions, contact Kahaf Fashion.</p><p><strong>Email:</strong> <a href="mailto:kahaffashion657@gmail.com">kahaffashion657@gmail.com</a></p><p><strong>WhatsApp:</strong> <a href="https://wa.me/919867495547" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></p></section>;
}
