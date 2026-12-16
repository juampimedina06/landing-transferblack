import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { LANDING_FAQS } from '../constants/landingData';
import { RevealOnScroll, ShinyText } from './motion/ReactBitsPrimitives';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(LANDING_FAQS[0].id);

  return (
    <section
      id="preguntas"
      aria-labelledby="faq-heading"
      className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto"
    >
      <RevealOnScroll className="mb-12">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-champagne-gold mb-3">
          <ShinyText>Preguntas Frecuentes</ShinyText>
        </p>
        <h2
          id="faq-heading"
          className="font-display text-3xl sm:text-4xl font-bold text-obsidian dark:text-platinum tracking-tight"
        >
          Respuestas claras antes de tu próximo viaje
        </h2>
      </RevealOnScroll>

      {/* Open Hairline Accordion (all answers stay in DOM for search crawlers and Ctrl+F) */}
      <div className="divide-y divide-charcoal/15 dark:divide-charcoal border-y border-charcoal/15 dark:border-charcoal">
        {LANDING_FAQS.map((item) => {
          const isOpen = openId === item.id;
          const panelId = `faq-panel-${item.id}`;
          const triggerId = `faq-trigger-${item.id}`;
          return (
            <div key={item.id}>
              <h3>
                <button
                  id={triggerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full flex items-center justify-between gap-6 py-6 text-left cursor-pointer group"
                >
                  <span className="text-base sm:text-lg font-bold text-obsidian dark:text-platinum group-hover:text-champagne-gold transition-colors">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-champagne-gold shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="pb-6 pr-8 text-sm sm:text-base text-obsidian/75 dark:text-ash leading-relaxed">
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
