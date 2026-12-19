import type { Metadata } from "next";
import { CustomEnquiryForm } from "@/components/store/custom-enquiry-form";

export const metadata: Metadata = { title:"Custom Design", description:"Submit a custom fashion design enquiry to Kahaf Fashion." };

export default function CustomDesignPage() {
  return <section className="form-page"><p className="hero-kicker">Custom design</p><h1 style={{fontFamily:"var(--font-space)",fontSize:"clamp(48px,8vw,82px)",lineHeight:.95,letterSpacing:"-.055em"}}>Your Vision. Our Craft.</h1><p style={{color:"var(--muted)",lineHeight:1.8}}>Share your requirements and reference image link. Your enquiry can also be continued on WhatsApp.</p><CustomEnquiryForm /></section>;
}
