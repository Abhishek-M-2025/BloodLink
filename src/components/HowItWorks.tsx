import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  Building2,
  ClipboardCheck,
  MessageSquareHeart,
  Search,
  ShieldAlert,
} from 'lucide-react';

const STEPS = [
  {
    number: '01',
    title: 'Register as a Donor',
    description:
      'Share your blood group, city, area, and voluntary consent—private mobile numbers and emails stay in write-only storage.',
    icon: ClipboardCheck,
  },
  {
    number: '02',
    title: 'Search for a Suitable Blood Group',
    description:
      'Filter consented listings or active requests by blood group, city, area, and availability.',
    icon: Search,
  },
  {
    number: '03',
    title: 'Connect with the Requester',
    description:
      'Coordinate responsibly through authorized pathways without exposing private contact details publicly.',
    icon: MessageSquareHeart,
  },
  {
    number: '04',
    title: 'Coordinate Through an Authorized Hospital or Blood Bank',
    description:
      'Complete official medical eligibility screening, blood typing, testing, and donation solely at licensed facilities.',
    icon: Building2,
  },
];

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();
  const active = prefersReducedMotion || inView;

  return (
    <section ref={ref} className="bg-white py-16 sm:py-24">
      <div className="container-app">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Interactive How It Works</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Four steps to{' '}
            <span className="font-serif font-medium italic text-crimson">responsible</span>{' '}
            coordination
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-navy-muted sm:text-base">
            BloodLink does not collect, test, store, or transfuse blood. It coordinates potential
            voluntary matches before licensed medical teams take over.
          </p>
        </div>

        <div className="relative mt-12">
          {/* Animated Horizontal Connecting Line (Desktop) */}
          <div
            aria-hidden="true"
            className="absolute left-12 right-12 top-9 hidden h-1 overflow-hidden rounded-full bg-iceblue lg:block"
          >
            <motion.div
              className="h-full origin-left rounded-full bg-gradient-to-r from-crimson via-crimson-light to-iceblue-accent"
              initial={{ scaleX: 0 }}
              animate={active ? { scaleX: 1 } : {}}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.li
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  animate={active ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.12 + index * 0.14 }}
                  className="relative flex flex-col rounded-3xl border border-slate-200/85 bg-cream p-6 shadow-soft transition hover:-translate-y-1 hover:border-crimson/35 hover:shadow-elevated"
                >
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-crimson text-white shadow-crimson ring-4 ring-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-2xl font-extrabold text-crimson/25">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-extrabold text-navy">{step.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-navy-muted sm:text-sm">
                    {step.description}
                  </p>
                </motion.li>
              );
            })}
          </ol>
        </div>

        <div className="mx-auto mt-8 flex max-w-3xl items-start gap-3 rounded-2xl border border-iceblue-border bg-iceblue-soft p-4 text-xs leading-relaxed text-navy">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
          <p>
            <strong>Medical Safety Boundary:</strong> Actual blood collection, testing,
            cross-matching, eligibility approval, and transfusion are performed exclusively by
            authorized medical professionals at licensed hospitals or blood banks.
          </p>
        </div>
      </div>
    </section>
  );
}
