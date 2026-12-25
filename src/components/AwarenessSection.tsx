import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, HeartHandshake, ShieldCheck, Stethoscope } from 'lucide-react';

const AWARENESS_POINTS = [
  {
    title: 'Voluntary, Safe & Supervised',
    description:
      'Every donation must happen inside a licensed blood bank or hospital with single-use sterile equipment and trained healthcare staff.',
    icon: Stethoscope,
  },
  {
    title: 'Community Preparedness Matters',
    description:
      'Blood cannot be manufactured—keeping an accurate, consented community directory helps families coordinate faster during urgent hospital needs.',
    icon: HeartHandshake,
  },
  {
    title: 'Medical Professionals Decide Eligibility',
    description:
      'BloodLink never self-approves donors or replaces clinical cross-matching. Final safety decisions always belong to qualified clinicians.',
    icon: ShieldCheck,
  },
];

export function AwarenessSection() {
  return (
    <section className="bg-surface-muted py-16 sm:py-24">
      <div className="container-app">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">Blood Donation Awareness</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Grounded in real{' '}
              <span className="font-serif font-medium italic text-crimson">healthcare care</span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-navy-muted sm:text-base">
              No fabricated quotes or fake statistics—just honest guidance on how voluntary donors
              and licensed medical teams work together responsibly.
            </p>
          </div>
          <Link to="/about" className="btn-navy self-start lg:self-auto">
            <span>Read Medical Safety Standards</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Two realistic photography feature cards */}
          <motion.figure
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft lg:col-span-6"
          >
            <img
              src="/images/medical-team.jpg"
              alt="Doctor and healthcare colleagues reviewing care information in a sunlit modern hospital"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-crimson">
                Clinical Verification
              </p>
              <h3 className="mt-1 text-lg font-extrabold text-navy">
                Licensed teams handle testing &amp; cross-matching
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-navy-muted">
                BloodLink connects potential voluntary donors and request details; hospitals verify
                blood groups, hemoglobin levels, and transfusion safety.
              </p>
            </figcaption>
          </motion.figure>

          <motion.figure
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft lg:col-span-6"
          >
            <img
              src="/images/community-drive.jpg"
              alt="Diverse volunteers checking in peacefully at a sunlit community blood donation camp"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-crimson">
                Community Readiness
              </p>
              <h3 className="mt-1 text-lg font-extrabold text-navy">
                Local awareness turns willingness into action
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-navy-muted">
                When neighborhoods organize voluntarily around city and area matching, emergency
                requests are easier to coordinate responsibly.
              </p>
            </figcaption>
          </motion.figure>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {AWARENESS_POINTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-soft"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-extrabold text-navy">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-navy-muted sm:text-sm">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
