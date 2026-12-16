import React from 'react';
import { MapPin, MessageCircle } from 'lucide-react';
import {
  CORDOBA_COVERAGE_GROUPS,
  WHATSAPP_LINES,
  buildWhatsAppUrl,
} from '../constants/landingData';
import { RevealOnScroll, ShinyText } from './motion/ReactBitsPrimitives';

export const LocalCoverageSection: React.FC = () => {
  const primaryLine = WHATSAPP_LINES[0].number;

  return (
    <section
      id="cobertura"
      aria-labelledby="cobertura-heading"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-charcoal/15 dark:border-charcoal"
    >
      <RevealOnScroll className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-charcoal/15 dark:border-charcoal">
        <div className="lg:col-span-7">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-champagne-gold mb-3">
            <ShinyText>Cobertura Local en Córdoba</ShinyText>
          </p>
          <h2
            id="cobertura-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-obsidian dark:text-platinum tracking-tight leading-[1.12]"
          >
            Remis ejecutivo, transfer al aeropuerto y logística en toda Córdoba.
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p className="text-sm sm:text-base text-obsidian/70 dark:text-ash leading-relaxed">
            Conectamos Córdoba Capital, el Aeropuerto Taravella y el Gran Córdoba las 24 horas con
            traslados privados, cuentas corporativas, grúa de auxilio, colectivos para eventos y
            fletes urbanos.
          </p>
        </div>
      </RevealOnScroll>

      <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-charcoal/15 dark:divide-charcoal pt-6">
        {CORDOBA_COVERAGE_GROUPS.map((group, index) => (
          <RevealOnScroll
            key={group.id}
            delayMs={index * 60}
            className="py-8 lg:py-4 lg:px-8 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between gap-6"
          >
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-champagne-gold">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                {group.tag}
              </span>
              <h3 className="font-display text-xl font-bold text-obsidian dark:text-platinum leading-snug">
                {group.title}
              </h3>
              <p className="text-sm text-obsidian/70 dark:text-ash leading-relaxed">
                {group.description}
              </p>
            </div>

            <ul className="flex flex-wrap gap-2">
              {group.places.map((place) => (
                <li
                  key={place}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-white dark:bg-obsidian-card border border-charcoal/15 dark:border-charcoal text-obsidian/80 dark:text-platinum/90"
                >
                  <span className="w-1 h-1 rounded-full bg-champagne-gold shrink-0" />
                  <span>{place}</span>
                </li>
              ))}
            </ul>
          </RevealOnScroll>
        ))}
      </div>

      <RevealOnScroll className="mt-10 pt-8 border-t border-charcoal/15 dark:border-charcoal flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs sm:text-sm text-obsidian/70 dark:text-ash">
          ¿Necesitás cotizar un traslado al Aeropuerto Taravella, un viaje corporativo o un servicio
          especial fuera de zona?
        </p>
        <a
          href={buildWhatsAppUrl(
            primaryLine,
            'Hola, quiero consultar disponibilidad y tarifa de un traslado en Córdoba.',
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full tb-btn-rhodium text-xs font-bold shrink-0 transition-all"
        >
          <MessageCircle className="w-3.5 h-3.5 text-champagne-gold" />
          <span>Consultar por WhatsApp 24/7</span>
        </a>
      </RevealOnScroll>
    </section>
  );
};
