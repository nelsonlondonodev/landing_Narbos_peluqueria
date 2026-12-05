// Prueba de humo contra producción, para pasarla después de cada deploy.
// Recorre todas las URLs del sitemap publicado y comprueba estado, H1, canonical,
// og:image, JSON-LD y que carguen sus CSS/JS; después, redirecciones, 404 y cabeceras.
// Uso: pnpm smoke  (o node scripts/smoke-produccion.js https://otra-base)
// Sale con código 1 si hay algún fallo; los avisos no cortan.

const BASE = (process.argv[2] ?? 'https://narbossalon.com').replace(/\/$/, '');
const HEADERS = { 'user-agent': 'Mozilla/5.0 (smoke-produccion)' };
const CONCURRENCIA = 6;
const LENTA_MS = 2500;

const fallos = [];
const avisos = [];

const sinBarra = (u) => u.replace(/\/$/, '');

async function estado(url, method = 'HEAD') {
  const r = await fetch(url, { method, headers: HEADERS, redirect: 'manual' });
  return { status: r.status, location: r.headers.get('location') };
}

const sitemap = await (await fetch(`${BASE}/sitemap.xml`, { headers: HEADERS })).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urls.length === 0) fallos.push('el sitemap no tiene URLs');

const imagenes = new Map(); // og:image → páginas que la usan
const assets = new Set();

let siguiente = 0;
await Promise.all(
  Array.from({ length: CONCURRENCIA }, async () => {
    while (siguiente < urls.length) {
      const url = urls[siguiente++];
      const inicio = Date.now();
      const r = await fetch(url, { headers: HEADERS, redirect: 'manual' });
      const ms = Date.now() - inicio;
      if (r.status !== 200) {
        fallos.push(`${r.status} ${url}`);
        continue;
      }
      const html = await r.text();

      const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
      if (!canonical || sinBarra(canonical) !== sinBarra(url)) avisos.push(`canonical ${canonical} ≠ ${url}`);
      if (!/<h1[\s>]/.test(html)) fallos.push(`sin H1: ${url}`);

      const og = html.match(/property="og:image" content="([^"]+)"/)?.[1];
      const tw = html.match(/name="twitter:image" content="([^"]+)"/)?.[1];
      if (!og) fallos.push(`sin og:image: ${url}`);
      else imagenes.set(og, [...(imagenes.get(og) ?? []), url]);
      if (og && tw && og !== tw) avisos.push(`og:image ≠ twitter:image: ${url}`);

      for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
        try {
          JSON.parse(m[1]);
        } catch {
          fallos.push(`JSON-LD inválido: ${url}`);
        }
      }

      for (const m of html.matchAll(/(?:src|href)="([^"]+\.(?:css|js)(?:\?[^"]*)?)"/g)) {
        const absoluta = new URL(m[1], url);
        if (absoluta.origin === new URL(BASE).origin) assets.add(absoluta.href);
      }

      if (ms > LENTA_MS) avisos.push(`lenta (${ms} ms): ${url}`);
    }
  }),
);

for (const [img, paginas] of imagenes) {
  const { status } = await estado(img);
  if (status !== 200) fallos.push(`og:image ${status} ${img} (${paginas.length} pág.)`);
}
for (const a of assets) {
  const { status } = await estado(a);
  if (status !== 200) fallos.push(`asset ${status} ${a}`);
}

const host = new URL(BASE).host;
const redirecciones = [
  ['http → https', `http://${host}/`, 301, `${BASE}/`],
  ['www → raíz', `https://www.${host}/`, 301, `${BASE}/`],
  ['barbería → peluquería', `${BASE}/servicios/barberia`, 301, `${BASE}/servicios/peluqueria/`],
  ['URL inexistente', `${BASE}/no-existe-smoke`, 404, null],
];
for (const [nombre, url, esperado, destino] of redirecciones) {
  const { status, location } = await estado(url, 'GET');
  if (status !== esperado || (destino && location !== destino)) {
    fallos.push(`${nombre}: ${status}${location ? ` → ${location}` : ''} (esperado ${esperado}${destino ? ` → ${destino}` : ''})`);
  }
}

const home = await fetch(`${BASE}/`, { headers: HEADERS });
for (const cabecera of [
  'strict-transport-security',
  'x-content-type-options',
  'x-frame-options',
  'content-security-policy',
  'referrer-policy',
]) {
  if (!home.headers.get(cabecera)) fallos.push(`falta la cabecera ${cabecera}`);
}

console.log(`${BASE}: ${urls.length} URLs, ${imagenes.size} og:image, ${assets.size} CSS/JS`);
if (avisos.length) console.log(`\nAvisos (${avisos.length}):\n  ${avisos.join('\n  ')}`);
if (fallos.length) {
  console.error(`\nFallos (${fallos.length}):\n  ${fallos.join('\n  ')}`);
  process.exit(1);
}
console.log('\nSin fallos.');
