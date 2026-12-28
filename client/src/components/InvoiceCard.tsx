import { useState } from 'react';
import { ChevronDown, Mail, ReceiptText } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import { Input } from '@/components/ui/input';
import type { Apartment, Language } from '@/lib/i18n';
import { FEEDBACK } from '@/lib/feedbackContent';
import { INVOICE, type InvoiceData, invoiceMailLink, invoiceMessage, invoiceWhatsAppLink } from '@/lib/invoiceContent';
import { stayDates } from '@/components/Extras';

const btn = 'inline-flex items-center justify-center gap-2 rounded-xl text-sm font-semibold leading-tight py-2.5 px-2';

/** «Pedir factura»: plegada; al abrirla, los datos fiscales salen en un mensaje con la estancia. */
export default function InvoiceCard({ apartment, lang }: { apartment: Apartment; lang: Language }) {
  const F = INVOICE[lang] || INVOICE.en;
  const B = FEEDBACK[lang] || FEEDBACK.en;
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<InvoiceData>({ name: '', taxId: '', address: '', email: '' });
  const ready = [data.name, data.taxId, data.address].every((v) => v.trim());
  const message = invoiceMessage(apartment, lang, data, stayDates());
  const field = (key: keyof InvoiceData, autoComplete: string, type = 'text') => (
    <label className="block text-xs font-medium">
      {F[key]}
      <Input
        type={type}
        value={data[key]}
        onChange={(e) => setData({ ...data, [key]: e.target.value })}
        autoComplete={autoComplete}
        maxLength={200}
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
      {open && (
        <div className="px-3 pb-3 space-y-2">
          {field('name', 'name')}
          {field('taxId', 'off')}
          {field('address', 'street-address')}
          {field('email', 'email', 'email')}
          {ready && (
            <>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <a href={invoiceWhatsAppLink(message)} target="_blank" rel="noopener noreferrer" className={`${btn} bg-green-600 text-white`} data-testid="invoice-whatsapp">
                  <SiWhatsapp className="w-4 h-4 shrink-0" />{B.whatsapp}
                </a>
                <a href={invoiceMailLink(apartment, message)} className={`${btn} bg-muted`} data-testid="invoice-mail">
                  <Mail className="w-4 h-4 shrink-0" />{B.email}
                </a>
              </div>
              <p className="text-xs text-muted-foreground text-center">{F.hint}</p>
            </>
          )}
        </div>
      )}
    </section>
  );
}
