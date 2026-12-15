import type { MetadataRoute } from "next";
import { sitio } from "./_lib/sitio";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${sitio}/sitemap.xml`,
    host: sitio,
  };
}
