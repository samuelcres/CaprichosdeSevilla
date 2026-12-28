// Página del anfitrión: se abre desde el correo «Factura pedida», con los datos del huésped tras «#».
// Pone número, importe y datos fiscales, y crea el PDF en el propio móvil. Los datos del emisor se recuerdan aquí.
import { useEffect, useMemo, useState } from 'react';
import { Download, Mail, Share2 } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import { Input } from '@/components/ui/input';
import BrandLogo from '@/components/BrandLogo';
import { INVOICE } from '@/lib/invoiceContent';
import type { Language } from '@/lib/i18n';
import { buildInvoicePdf, conceptOf, decodeRequest } from '@shared/invoice';
import regularUrl from '@assets/fonts/DejaVuSans.ttf?url';
import boldUrl from '@assets/fonts/DejaVuSans-Bold.ttf?url';

const ISSUER_KEY = 'cs_factura_emisor';
const NUMBER_KEY = 'cs_factura_numero';
const read = (k: string) => { try { return localStorage.getItem(k) || ''; } catch { return ''; } };
const save = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* */ } };

/** «895/2026» → «896/2026»; al cambiar de año no propone nada. */
function nextNumber(last: string): string {
  const m = last.match(/^(\D*)(\d+)(\D+(\d{4}))?$/);
  if (!m || (m[4] && m[4] !== String(new Date().getFullYear()))) return '';
  return `${m[1]}${String(Number(m[2]) + 1).padStart(m[2].length, '0')}${m[3] ?? ''}`;
}
/** Acepta 199,66 · 199.66 · 1.199,66 */
function parseAmount(s: string): number | null {
  const v = s.replace(/[€\s]/g, '');
  const n = Number(v.includes(',') ? v.replace(/\./g, '').replace(',', '.') : v);
  return v && Number.isFinite(n) && n > 0 ? n : null;
}
const euros = (n: number) => `${new Intl.NumberFormat('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: 'always' } as Intl.NumberFormatOptions).format(n)} €`;
const btn = 'w-full inline-flex items-center justify-center gap-2 rounded-xl text-sm font-semibold py-3 px-3';

export default function InvoicePage() {
  const req = useMemo(() => decodeRequest(window.location.hash.slice(1)), []);
  const issuer = useMemo(() => { try { return JSON.parse(read(ISSUER_KEY)) || {}; } catch { return {}; } }, []);
  const [f, setF] = useState({
    number: nextNumber(read(NUMBER_KEY)),
    date: new Date().toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' }),
    amount: '', concept: req ? conceptOf(req) : '',
    name: req?.name ?? '', taxId: req?.taxId ?? '', address: req?.address ?? '',
    holder: issuer.holder ?? '', holderId: issuer.holderId ?? '', holderAddress: issuer.holderAddress ?? '',
  });
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const url = useMemo(() => (file ? URL.createObjectURL(file) : ''), [file]);
  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);

  const field = (key: keyof typeof f, label: string, props: React.ComponentProps<typeof Input> = {}) => (
    <label className="block text-xs font-medium">
      {label}
      <Input {...props} required value={f[key]} onChange={(e) => { setF({ ...f, [key]: e.target.value }); setFile(null); }} className="mt-1 h-11 rounded-xl text-base" data-testid={`factura-${key}`} />
    </label>
  );

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseAmount(f.amount);
    if (!amount) { setError('Revisa el importe. Por ejemplo: 199,66'); return; }
    setError(''); setBusy(true);
    try {
      const get = async (u: string) => { const r = await fetch(u); if (!r.ok) throw new Error(u); return r.arrayBuffer(); };
      const [{ default: fontkit }, logo, regular, bold] = await Promise.all([import('@pdf-lib/fontkit'), get('/factura-logo.jpg'), get(regularUrl), get(boldUrl)]);
      const bytes = await buildInvoicePdf({
        number: f.number.trim(), date: f.date, total: euros(amount), concept: f.concept,
        issuer: ['Apartamentos Caprichos de Sevilla', f.holder, `NIF ${f.holderId}`, f.holderAddress],
        client: [f.name, f.taxId, f.address],
      }, logo, { fontkit, regular, bold });
      save(ISSUER_KEY, JSON.stringify({ holder: f.holder, holderId: f.holderId, holderAddress: f.holderAddress }));
      save(NUMBER_KEY, f.number.trim());
      setFile(new File([bytes as BlobPart], `Factura_${f.number.trim().replace(/[^\w-]+/g, '-')}.pdf`, { type: 'application/pdf' }));
    } catch { setError('No se ha podido crear el PDF. Comprueba la conexión y vuelve a intentarlo.'); }
    setBusy(false);
  };

  const text = (INVOICE[(req?.lang ?? 'es') as Language] || INVOICE.en).ready;
  const canShare = !!file && !!navigator.canShare?.({ files: [file] });
  const cjk = /[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/.test(f.name + f.address + f.taxId);

  return (
    <div className="min-h-[100dvh] bg-background">
      <div className="max-w-lg mx-auto p-4 space-y-4">
        <BrandLogo variant="horizontal" className="h-14 mx-auto" />
        <h1 className="text-xl font-bold text-center">Preparar factura</h1>
        {!req && <p className="rounded-xl bg-muted p-3 text-sm" data-testid="factura-sin-datos">Este enlace no trae los datos del huésped. Ábrelo desde el correo «Factura pedida» o escríbelos aquí.</p>}
        <form onSubmit={create} className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {field('number', 'Número de factura', { placeholder: '896/2026' })}
            {field('amount', 'Importe cobrado (€)', { inputMode: 'decimal', placeholder: '199,66' })}
          </div>
          {field('date', 'Fecha de factura')}
          {field('concept', 'Concepto')}
          <fieldset className="rounded-xl border border-border p-3 space-y-2">
            <legend className="px-1 text-sm font-semibold">Cliente</legend>
            {field('name', 'Nombre o empresa')}{field('taxId', 'NIF, CIF o pasaporte')}{field('address', 'Dirección')}
            {cjk && <p className="text-xs text-red-700 dark:text-red-300">El PDF no puede mostrar estos caracteres. Escribe el nombre y la dirección con letras latinas.</p>}
          </fieldset>
          <fieldset className="rounded-xl border border-border p-3 space-y-2">
            <legend className="px-1 text-sm font-semibold">Tus datos (se recuerdan en este dispositivo)</legend>
            {field('holder', 'Titular: nombre o razón social')}{field('holderId', 'NIF')}{field('holderAddress', 'Domicilio fiscal')}
          </fieldset>
          {error && <p role="alert" className="text-sm text-red-700 dark:text-red-300">{error}</p>}
          <button type="submit" disabled={busy} className={`${btn} bg-primary text-primary-foreground disabled:opacity-60`} data-testid="factura-crear">{busy ? 'Creando…' : 'Crear la factura'}</button>
        </form>

        {file && (
          <section className="rounded-2xl border border-border bg-white dark:bg-card p-3 space-y-2" data-testid="factura-lista">
            <p className="text-sm font-semibold">Factura {f.number} lista. Revísala antes de enviarla.</p>
            <a href={url} download={file.name} className={`${btn} bg-muted`} data-testid="factura-descargar"><Download className="w-4 h-4" />Descargar el PDF</a>
            {canShare && <button type="button" onClick={() => { navigator.share({ files: [file], text }).catch(() => { /* cancelado */ }); }} className={`${btn} bg-primary text-primary-foreground`} data-testid="factura-compartir"><Share2 className="w-4 h-4" />Enviar con el PDF adjunto</button>}
            {req && (
              <p className="text-sm">El huésped la quiere por {req.channel === 'email' ? 'correo' : 'WhatsApp'}: <b className="[overflow-wrap:anywhere]">{req.contact}</b></p>
            )}
            {req && (req.channel === 'email'
              ? <a href={`mailto:${encodeURIComponent(req.contact)}?subject=${encodeURIComponent(`Factura ${f.number}`)}&body=${encodeURIComponent(text)}`} className={`${btn} bg-muted`}><Mail className="w-4 h-4" />Abrir un correo para el huésped</a>
              : <a href={`https://wa.me/${req.contact.replace(/\D/g, '').replace(/^00/, '')}?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer" className={`${btn} bg-green-600 text-white`}><SiWhatsapp className="w-4 h-4" />Abrir su chat de WhatsApp</a>)}
            <p className="text-xs text-muted-foreground">Al abrir el correo o el chat tendrás que adjuntar tú el PDF.</p>
          </section>
        )}
      </div>
    </div>
  );
}
