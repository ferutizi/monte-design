import type { MetadataRoute } from "next";
import { sitio } from "./_lib/sitio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${sitio}/`,
      changeFrequency: "monthly",
      priority: 1,
      images: [`${sitio}/fotos/hero-atardecer-horizonte.jpg`],
    },
  ];
}
