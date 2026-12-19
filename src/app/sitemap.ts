import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://kahaf-fashion.vercel.app";
  return ["","/shop","/collections","/about","/custom-design","/contact","/privacy-policy","/terms"].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date("2026-12-19"),
  }));
}
