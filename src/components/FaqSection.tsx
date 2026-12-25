import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQ_ITEMS = [
  {
    q: 'Where is BloodLink data stored right now?',
    a: 'Demo Mode is active: all donor profiles, blood requests, status updates, and timeline events are stored locally inside your browser using localStorage. There is no external database or cloud sync in this build.',
  },
  {
    q: 'Will my newly added donors and requests stay after refreshing the page?',
    a: 'Yes. Any donor you register, request you submit, availability toggle, or status change persists in localStorage across page reloads inside the same browser.',
  },
  {
    q: 'How do I restore the original sample dataset?',
    a: 'Click the Reset Demo Data button inside the Demo Mode banner to restore the original 14 fictional donors and 9 fictional blood requests.',
  },
  {
    q: 'Are the seeded donor names, phone numbers, and hospitals real?',
    a: 'No. Every seeded profile, contact number, email address, and sample hospital entry is strictly fictional and labeled as Demo/Sample data.',
  },
  {
    q: 'Are blood groups medically verified?',
    a: 'No. Blood groups entered in BloodLink are self-reported. Actual blood typing, donor eligibility screening, infectious disease testing, and cross-matching must always be completed by authorized medical professionals at licensed hospitals or blood banks.',
  },
  {
    q: 'Which AWS service is used to deploy this project?',
    a: 'Only AWS Amplify Hosting is required to build and serve the static React + Vite frontend (`dist/`) directly from GitHub.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-rosewash py-16 sm:py-24">
      <div className="container-app">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-crimson/20 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-crimson shadow-soft">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>Frequently Asked</span>
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Clear answers about{' '}
              <span className="font-serif font-medium italic text-crimson">Demo Mode &amp; safety</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-navy-muted sm:text-base">
              Quick overview of localStorage persistence, sample records, medical safety, and AWS
              Amplify Hosting deployment.
            </p>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-white/90 bg-white shadow-soft"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-cream/60 sm:px-6"
                  >
                    <span className="text-sm font-bold text-navy sm:text-base">{item.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-crimson transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-slate-100 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-navy-muted sm:px-6">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
