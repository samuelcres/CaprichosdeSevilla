// Cloudflare Pages Function: GET /audio/audioguias/XXX.mp3
// Cloudflare Pages no admite peticiones por tramos (Range) en los archivos estáticos: siempre
// devuelve el MP3 entero, y el móvil no puede avanzar ni retroceder. Aquí servimos solo el tramo
// pedido (206). Los guiones (/audio/audioguias/guiones/…) no pasan por esta función.

interface Env {
  ASSETS: { fetch: (r: Request) => Promise<Response> };
}

type Range = { start: number; end: number } | 'invalid' | null;

// Un único tramo: «bytes=a-b», «bytes=a-» o «bytes=-n». Cualquier otra cosa se ignora (archivo entero).
function parseRange(header: string, size: number): Range {
  const m = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!m || (!m[1] && !m[2])) return null;
  if (!m[1]) {
    const n = Number(m[2]);
    return n > 0 ? { start: Math.max(0, size - n), end: size - 1 } : 'invalid';
  }
  const start = Number(m[1]);
  const end = m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
  if (m[2] && Number(m[2]) < start) return null;
  return start < size ? { start, end } : 'invalid';
}

export async function onRequestGet(context: { request: Request; env: Env; waitUntil: (p: Promise<any>) => void }) {
  const { request, env, waitUntil } = context;
  const range = request.headers.get('range');

  if (!range) {
    const full = await env.ASSETS.fetch(request);
    const res = new Response(full.body, full);
    res.headers.set('accept-ranges', 'bytes');
    return res;
  }

  const url = new URL(request.url);
  const asset = await env.ASSETS.fetch(new Request(url.origin + url.pathname));
  if (asset.status !== 200 || !(asset.headers.get('content-type') || '').startsWith('audio/')) return asset;

  const headers = new Headers(asset.headers);
  headers.delete('content-length');
  headers.set('accept-ranges', 'bytes');

  // Si el archivo cambió desde el último tramo que tiene el navegador, se envía entero.
  const etag = asset.headers.get('etag') || '';
  const ifRange = request.headers.get('if-range');
  if (ifRange && ifRange !== etag) return new Response(asset.body, { headers });

  // Con el MP3 ya en la caché de Cloudflare, ella misma recorta el tramo sin cargarlo en memoria.
  const cache = (caches as any).default as Cache;
  const cacheUrl = `${url.origin}${url.pathname}?v=${encodeURIComponent(etag)}`;
  const hit = etag ? await cache.match(new Request(cacheUrl, { headers: { range } })) : undefined;
  if (hit && (hit.status === 206 || hit.status === 416)) {
    await asset.body?.cancel();
    const h = new Headers(headers);
    for (const k of ['content-range', 'content-length']) {
      const v = hit.headers.get(k);
      if (v) h.set(k, v);
    }
    return new Response(hit.body, { status: hit.status, headers: h });
  }

  const data = await asset.arrayBuffer();
  if (etag && !hit) {
    waitUntil(cache.put(new Request(cacheUrl), new Response(data, {
      headers: { 'content-type': 'audio/mpeg', 'content-length': String(data.byteLength), 'cache-control': 'public, max-age=2592000' },
    })).catch(() => {}));
  }

  const r = parseRange(range, data.byteLength);
  if (r === null) return new Response(data, { headers });
  if (r === 'invalid') {
    headers.set('content-range', `bytes */${data.byteLength}`);
    return new Response(null, { status: 416, headers });
  }
  headers.set('content-range', `bytes ${r.start}-${r.end}/${data.byteLength}`);
  return new Response(new Uint8Array(data, r.start, r.end - r.start + 1), { status: 206, headers });
}
