import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ClipboardList,
  Coffee,
  Droplet,
  FlaskConical,
  Stethoscope,
} from 'lucide-react';

const JOURNEY_STAGES = [
  {
    step: '01',
    title: 'Arrival & Consent',
    detail: 'Check in at a licensed hospital or blood bank with valid identification and informed consent.',
    icon: ClipboardList,
  },
  {
    step: '02',
    title: 'Quick Health Screening',
    detail: 'Trained clinicians check hemoglobin, blood pressure, pulse, and general medical eligibility.',
    icon: Stethoscope,
  },
  {
    step: '03',
    title: 'Comfortable Donation',
    detail: 'Voluntary whole-blood donation takes place in a sterile chair supervised by qualified staff.',
    icon: Droplet,
  },
  {
    step: '04',
    title: 'Rest & Refreshment',
    detail: 'Take a short break, hydrate well, and follow post-donation guidance before heading home.',
    icon: Coffee,
  },
  {
    step: '05',
    title: 'Lab Testing & Matching',
    detail: 'The licensed facility conducts blood typing, screening, and patient cross-matching.',
    icon: FlaskConical,
  },
  {
    step: '06',
    title: 'Lifesaving Care',
    detail: 'Medically cleared units reach patients, and the request tracker updates to Fulfilled.',
    icon: CheckCircle2,
  },
];

export function DonationJourneyTimeline() {
  return (
    <section className="bg-cream py-16 sm:py-24">
      <div className="container-app">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="eyebrow">Blood Donation Journey</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              What happens from{' '}
              <span className="font-serif font-medium italic text-crimson">check-in</span> to impact
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-navy-muted sm:text-base">
              Understanding every stage helps first-time voluntary donors feel calm, prepared, and
              supported at licensed donation centers.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3.5">
              <div className="overflow-hidden rounded-2xl border border-white bg-white p-1 shadow-soft">
                <img
                  src="/images/hero-donation.jpg"
                  alt="Prepared sterile blood donation suite"
                  className="aspect-[4/3] w-full rounded-xl object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-white bg-white p-1 shadow-soft">
                <img
                  src="/images/care-lab.jpg"
                  alt="Licensed blood bank laboratory tubes"
                  className="aspect-[4/3] w-full rounded-xl object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {JOURNEY_STAGES.map((stage, index) => {
              const Icon = stage.icon;
              return (
                <motion.article
                  key={stage.step}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.42, delay: index * 0.06 }}
                  className="group relative rounded-3xl border border-slate-200/80 bg-white p-5 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:border-crimson/30 hover:shadow-elevated"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rosewash text-crimson transition-colors group-hover:bg-crimson group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-2xl font-extrabold text-slate-200 transition-colors group-hover:text-crimson/25">
                      {stage.step}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-extrabold text-navy">{stage.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-navy-muted sm:text-sm">
                    {stage.detail}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
