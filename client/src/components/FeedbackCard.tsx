import { useState } from 'react';
import { Lightbulb, Mail } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import { Textarea } from '@/components/ui/textarea';
import type { Apartment, Language } from '@/lib/i18n';
import { FEEDBACK, MOODS, type Mood, feedbackMailLink, feedbackMessage, feedbackWhatsAppLink } from '@/lib/feedbackContent';

/** Opinión y sugerencias sobre la propia guía web, en el idioma del huésped. */
export default function FeedbackCard({ apartment, lang }: { apartment: Apartment; lang: Language }) {
  const F = FEEDBACK[lang] || FEEDBACK.en;
  const [mood, setMood] = useState<Mood | null>(null);
  const [text, setText] = useState('');
  const ready = mood !== null || text.trim().length > 0;
  const message = feedbackMessage(apartment, lang, mood, text);
  const btn = `w-full inline-flex items-center justify-center gap-2 rounded-xl text-sm font-semibold py-3 px-3 ${ready ? '' : 'opacity-50 pointer-events-none'}`;
  const off = { 'aria-disabled': !ready, tabIndex: ready ? undefined : -1 };

  return (
    <section id="feedback" className="scroll-mt-24 rounded-2xl bg-white dark:bg-card border border-border shadow-sm p-4 space-y-3" data-testid="card-feedback">
      <div className="space-y-1">
        <h3 className="font-semibold flex items-center gap-2"><Lightbulb className="w-5 h-5 text-primary flex-shrink-0" />{F.title}</h3>
        <p className="text-sm text-muted-foreground">{F.intro}</p>
      </div>

      <div role="group" aria-label={F.moodLabel} className="grid grid-cols-3 gap-2">
        {MOODS.map((m) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={mood === m.id}
            onClick={() => setMood(mood === m.id ? null : m.id)}
            className={`rounded-xl border-2 py-2.5 px-1 text-center transition-colors ${mood === m.id ? 'border-primary bg-primary/10' : 'border-transparent bg-muted'}`}
            data-testid={`feedback-mood-${m.id}`}
          >
            <span className="block text-2xl leading-none" aria-hidden="true">{m.emoji}</span>
            <span className="block text-xs font-medium mt-1.5 leading-tight">{F.moods[m.id]}</span>
          </button>
        ))}
      </div>

      <Textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={1000}
        rows={4}
        aria-label={F.textLabel}
        placeholder={F.placeholder}
        className="rounded-xl"
        data-testid="feedback-text"
      />

      <div className="space-y-2">
        <a href={ready ? feedbackWhatsAppLink(message) : undefined} target="_blank" rel="noopener noreferrer" {...off} className={`${btn} bg-green-600 text-white`} data-testid="feedback-whatsapp">
          <SiWhatsapp className="w-4 h-4" />{F.whatsapp}
        </a>
        <a href={ready ? feedbackMailLink(apartment, lang, message) : undefined} {...off} className={`${btn} bg-muted`} data-testid="feedback-email">
          <Mail className="w-4 h-4" />{F.email}
        </a>
        <p className="text-xs text-muted-foreground text-center">{F.hint}</p>
      </div>
    </section>
  );
}
