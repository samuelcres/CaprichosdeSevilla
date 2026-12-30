// Plan de la estancia con las fechas del enlace; vacío si no hay fechas o la estancia ya ha terminado.
import { useMemo } from 'react';
import type { Apartment, Language } from '@/lib/i18n';
import { knownArrival } from '@/lib/arrivalTime';
import { madridNow } from '@/lib/digitalKey';
import { stayDate } from '@/lib/flightInfo';
import { resolveStay, type StayDay } from '@/lib/itineraryPlanner';

export function useStayPlan(apartment: Apartment): StayDay[] {
  const from = stayDate('arrival'), to = stayDate('departure');
  const time = knownArrival(apartment)?.time;
  return useMemo(() => (from && to && to >= madridNow().slice(0, 10) ? resolveStay(apartment, from, to, time) : []), [apartment, from, to, time]);
}

/** «vie 8» o, largo, «viernes, 8 de enero». */
export function shortDay(date: string, lang: Language, long = false): string {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString(lang === 'zh' ? 'zh-CN' : lang, long
    ? { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }
    : { weekday: 'short', day: 'numeric', timeZone: 'UTC' });
}
