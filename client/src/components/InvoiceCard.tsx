import { useState } from 'react';
import { CheckCircle2, ChevronDown, Mail, ReceiptText } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import { Input } from '@/components/ui/input';
import type { Apartment, Language } from '@/lib/i18n';
import { FEEDBACK } from '@/lib/feedbackContent';
import { INVOICE, type InvoiceData, invoiceMailLink, invoiceMessage, invoiceWhatsAppLink } from '@/lib/invoiceContent';
import { stayDates } from '@/components/Extras';

const btn = 'inline-flex items-center justify-center gap-2 rounded-xl text-sm font-semibold leading-tight py-2.5 px-2';

/** «Pedir factura»: plegada; el huésped da sus datos y dónde recibirla, y el aviso le llega al anfitrión. */
export default function InvoiceCard({ apartment, lang }: { apartment: Apartment; lang: Language }) {
  const F = INVOICE[lang] || INVOICE.en;
  const B = FEEDBACK[lang] || FEEDBACK.en;
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<InvoiceData>({ name: '', taxId: '', address: '', contact: '', channel: 'email' });
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'failed'>('idle');
  const byMail = data.channel === 'email';
  const message = invoiceMessage(apartment, lang, data, stayDates());

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    try {
      const res = await fetch('/api/factura', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...data, apartment, lang, stay: stayDates(), website }),
      });
      setStatus(res.ok && (await res.json())?.ok ? 'done' : 'failed');
    } catch { setStatus('failed'); }
  };

  const set = (patch: Partial<InvoiceData>) => { setData({ ...data, ...patch }); if (status === 'failed') setStatus('idle'); };
  const field = (key: 'name' | 'taxId' | 'address' | 'contact', label: string, props: React.ComponentProps<typeof Input>) => (
    <label className="block text-xs font-medium">
      {label}
      <Input
        {...props}
        required
        pattern={props.pattern ?? '.*\\S.*'}
        value={data[key]}
        onChange={(e) => set({ [key]: e.target.value })}
        className="mt-1 h-11 rounded-xl text-base"
        data-testid={`invoice-${key}`}
      />
    </label>
  );

  return (
    <section id="invoice" className="scroll-mt-24 rounded-2xl bg-white dark:bg-card border border-border shadow-sm" data-testid="card-invoice">
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="w-full flex items-center gap-2 p-3 text-left" data-testid="button-invoice">
        <ReceiptText className="w-5 h-5 shrink-0 text-primary" />
        <span className="flex-1 min-w-0">
          <span className="block font-semibold leading-tight">{F.title}</span>
          <span className="block text-xs text-muted-foreground leading-snug">{F.intro}</span>
        </span>
        <ChevronDown className={`w-5 h-5 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && status === 'done' && (
        <p role="status" className="mx-3 mb-3 flex items-start gap-2 rounded-xl bg-green-50 dark:bg-green-950 text-green-900 dark:text-green-100 p-3 text-sm font-medium" data-testid="invoice-done">
          <CheckCircle2 className="w-5 h-5 shrink-0" /><span className="min-w-0 break-words">{F.done(data.contact.trim())}</span>
        </p>
      )}
      {open && status !== 'done' && (
        <form onSubmit={submit} className="px-3 pb-3 space-y-2">
          {field('name', F.name, { autoComplete: 'name', maxLength: 120 })}
          {field('taxId', F.taxId, { autoComplete: 'off', maxLength: 40 })}
          {field('address', F.address, { autoComplete: 'street-address', maxLength: 200 })}
          <p className="text-xs font-medium pt-1">{F.where}</p>
          <div className="grid grid-cols-2 gap-2" role="group" aria-label={F.where}>
            {(['email', 'whatsapp'] as const).map((c) => (
              <button key={c} type="button" aria-pressed={data.channel === c} onClick={() => data.channel !== c && set({ channel: c, contact: '' })} className={`${btn} border-2 ${data.channel === c ? 'border-primary bg-primary/10' : 'border-transparent bg-muted'}`} data-testid={`invoice-channel-${c}`}>
                {c === 'email' ? <Mail className="w-4 h-4 text-primary" /> : <SiWhatsapp className="w-4 h-4 text-green-600" />}{c === 'email' ? 'Email' : 'WhatsApp'}
              </button>
            ))}
          </div>
          {byMail
            ? field('contact', F.email, { type: 'email', autoComplete: 'email', maxLength: 120, pattern: '[^\\s@]+@[^\\s@]+\\.[^\\s@]+' })
            : field('contact', F.phone, { type: 'tel', autoComplete: 'tel', maxLength: 30, placeholder: '+34 …', pattern: '[+]?[0-9 ().\\-]{7,30}' })}
          {/* Trampa para robots: los huéspedes no la ven. */}
          <input type="text" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] w-px h-px" />
          {status === 'failed' ? (
            <div role="alert" className="space-y-2 pt-1" data-testid="invoice-failed">
              <p className="text-sm font-medium">{F.failed}</p>
              <div className="grid grid-cols-2 gap-2">
                <a href={invoiceWhatsAppLink(message)} target="_blank" rel="noopener noreferrer" className={`${btn} bg-green-600 text-white`} data-testid="invoice-whatsapp">
                  <SiWhatsapp className="w-4 h-4 shrink-0" />{B.whatsapp}
                </a>
                <a href={invoiceMailLink(apartment, message)} className={`${btn} bg-muted`} data-testid="invoice-mail">
                  <Mail className="w-4 h-4 shrink-0" />{B.email}
                </a>
              </div>
              <p className="text-xs text-muted-foreground text-center">{F.hint}</p>
            </div>
          ) : (
            <button type="submit" disabled={status === 'sending'} className={`${btn} w-full bg-primary text-primary-foreground disabled:opacity-60`} data-testid="invoice-submit">
              {status === 'sending' ? F.sending : F.submit}
            </button>
          )}
          <p className="text-xs text-muted-foreground text-center">{F.privacy}</p>
        </form>
      )}
    </section>
  );
}
