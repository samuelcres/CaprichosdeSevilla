// Cifra el wifi de los apartamentos con la clave de huésped.
// Uso: node scripts/huespedes/sellar-wifi.mjs <wifi.json>
// wifi.json (FUERA del repositorio, que es público): { "acceso": "<32 hex>", "ibarra": {"ssid","password"}, "quevedo": {…} }
import { readFileSync, writeFileSync } from 'node:fs';
import { createCipheriv, createHash, randomBytes } from 'node:crypto';

const src = JSON.parse(readFileSync(process.argv[2], 'utf8'));
if (!/^[a-f0-9]{32}$/.test(src.acceso)) throw new Error('acceso: 32 caracteres hexadecimales en minúsculas');
const key = createHash('sha256').update(src.acceso).digest();
const out = {};
for (const apt of ['ibarra', 'quevedo']) {
  const { ssid, password } = src[apt];
  if (!ssid || !password) throw new Error(`Falta el wifi de ${apt}`);
  const iv = randomBytes(12);
  const c = createCipheriv('aes-256-gcm', key, iv);
  const data = Buffer.concat([c.update(JSON.stringify({ ssid, password }), 'utf8'), c.final(), c.getAuthTag()]);
  out[apt] = { iv: iv.toString('base64'), data: data.toString('base64') };
}
writeFileSync(new URL('../../client/src/lib/wifi.sealed.json', import.meta.url), JSON.stringify(out, null, 2) + '\n');
console.log('wifi.sealed.json escrito');
