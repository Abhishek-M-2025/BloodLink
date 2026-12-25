import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQ_ITEMS = [
  {
    q: 'Do I need to create an account or log in to use BloodLink?',
    a: 'No. This MVP intentionally has no mandatory login wall. Visitors can search matching donors by city and area, browse open blood requests, register voluntarily as a donor, and submit emergency blood requests immediately.',
  },
  {
    q: 'Are donor phone numbers and email addresses shown publicly?',
    a: 'Never. BloodLink separates public directory details from private contact records at the backend schema level. DonorPrivateContact and BloodRequestPrivateContact allow write-only `create` operations for public API keys—nobody can query or list private numbers or emails from the browser.',
  },
  {
    q: 'How does nearby search work without GPS tracking?',
    a: 'BloodLink uses simple, fast City + Area matching. For example, searching for B+ in Shastri Nagar, Meerut shows exact area matches first and can optionally display matching donors from other areas of Meerut.',
  },
  {
    q: 'Are blood groups shown on BloodLink medically verified?',
    a: 'No. Blood groups entered in this MVP are self-reported for coordination purposes only. Actual blood typing, donor eligibility screening, infectious disease testing, and cross-matching must always be completed by authorized medical professionals at licensed hospitals or blood banks.',
  },
  {
    q: 'Which AWS services power BloodLink?',
    a: 'BloodLink uses strictly two AWS services: AWS Amplify (Gen 2 Hosting & Data API) and Amazon DynamoDB (tables for donor profiles, private contacts, blood requests, and status timeline history). No Cognito, Lambda, SNS, or S3 services are used.',
  },
  {
    q: 'Why do metrics and maps show zero or empty states right now?',
    a: 'BloodLink never displays fabricated donors, fake requests, dummy hospitals, or sample chart numbers. Metrics, maps, charts, and smart suggestions populate strictly from real Amazon DynamoDB records once the Amplify Gen 2 backend is deployed and records are submitted.',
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
              <span className="font-serif font-medium italic text-crimson">safety &amp; privacy</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-navy-muted sm:text-base">
              Everything you need to know about how BloodLink handles donor privacy, medical
              responsibility, and AWS DynamoDB coordination.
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
