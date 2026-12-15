// URL pública del sitio, para las etiquetas de redes, el canonical, el sitemap
// y los datos estructurados. Con dominio propio, cargar SITE_URL en el hosting
// (ej. https://www.midominio.com); en Vercel sin dominio propio se usa su URL.
export const sitio = (
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/+$/, "");
