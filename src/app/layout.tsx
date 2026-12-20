import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  title: {
    default: "Kahaf Fashion",
    template: "%s | Kahaf Fashion",
  },
  description: "Discover refined embroidery, zari work, handwork and bespoke fashion from Kahaf Fashion.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <main className="site-main">{children}</main>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
