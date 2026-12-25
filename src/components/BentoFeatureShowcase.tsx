import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Droplet,
  HeartPulse,
  MapPin,
  Route,
  Search,
  Sparkles,
  Users,
} from 'lucide-react';

function DemoBadge({ label = 'Illustrative Demo' }: { label?: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-amber-300/80 bg-amber-50 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-900">
      {label}
    </span>
  );
}

/**
 * Premium Bento Grid Feature Showcase.
 * Every card is strictly an illustrative UI preview / sample layout and is
 * clearly labelled "Illustrative Demo" or "Sample UI". Zero mixing with live user entries,
 * zero fake hospitals, phone numbers, addresses, testimonials, or counts.
 */
export function BentoFeatureShowcase() {
  return (
    <section className="bg-cream py-16 sm:py-24">
      <div className="container-app">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-iceblue-border bg-iceblue px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-navy">
              <Sparkles className="h-3.5 w-3.5 text-iceblue-accent" />
              <span>Platform Feature Showcase</span>
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Designed to stay clear when{' '}
              <span className="font-serif font-medium italic text-crimson">time matters</span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-navy-muted sm:text-base">
              Preview how BloodLink workflows look using clearly labeled sample UI layouts—paired
              with interactive Demo Mode data stored in your browser.
            </p>
          </div>
          <DemoBadge label="Sample UI Previews Only" />
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-6">
          {/* Card 1 — Find Blood Donors (Wide) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42 }}
            whileHover={{ y: -4 }}
            className="flex flex-col justify-between rounded-3xl border border-iceblue-border bg-gradient-to-br from-white to-iceblue p-6 shadow-soft transition-shadow hover:shadow-elevated md:col-span-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-crimson text-white shadow-crimson">
                  <Search className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-extrabold text-navy">Find Blood Donors</h3>
              </div>
              <DemoBadge label="Sample UI" />
            </div>
            <p className="mt-2.5 text-sm text-navy-muted">
              Quickly filter potential voluntary donors by blood group, city, locality, and
              availability—without exposing mobile numbers or emails.
            </p>

            {/* Illustrative search mockup */}
            <div className="mt-5 rounded-2xl border border-iceblue-border bg-white p-4 shadow-soft">
              <div className="flex flex-wrap gap-2">
                {['A+', 'B+', 'O+', 'O−', 'AB+'].map((grp, i) => (
                  <span
                    key={grp}
                    className={`rounded-lg px-3 py-1.5 text-xs font-extrabold ${
                      i === 3 ? 'bg-crimson text-white' : 'bg-cream text-navy'
                    }`}
                  >
                    {grp}
                  </span>
                ))}
              </div>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                <div className="rounded-xl bg-cream px-3 py-2 text-xs text-slate-500">
                  City: Example City
                </div>
                <div className="rounded-xl bg-cream px-3 py-2 text-xs text-slate-500">
                  Area: Locality Filter
                </div>
              </div>
            </div>

            <Link
              to="/find-donors"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-crimson transition hover:translate-x-0.5"
            >
              <span>Open live Donor Search</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </motion.div>

          {/* Card 2 — Emergency Requests */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, delay: 0.06 }}
            whileHover={{ y: -4 }}
            className="flex flex-col justify-between rounded-3xl border border-crimson/15 bg-gradient-to-br from-rosewash to-white p-6 shadow-soft transition-shadow hover:shadow-elevated md:col-span-2"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-crimson text-white">
                  <HeartPulse className="h-5 w-5" />
                </span>
                <DemoBadge />
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-navy">Emergency Requests</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-navy-muted">
                Structured request layout capturing group, units, urgency, and hospital name.
              </p>

              <div className="mt-4 rounded-2xl border border-crimson/15 bg-white p-3.5 text-xs shadow-soft">
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-crimson">Group Example</span>
                  <span className="rounded-full bg-rosewash px-2 py-0.5 text-[10px] font-bold text-crimson">
                    Urgency Tag
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] text-slate-500">
                  Units · Date · Licensed Facility
                </p>
              </div>
            </div>

            <Link
              to="/blood-requests?action=new"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-crimson"
            >
              <span>Submit a request</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </motion.div>

          {/* Card 3 — Smart Matching */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, delay: 0.1 }}
            whileHover={{ y: -4 }}
            className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-soft transition-shadow hover:shadow-elevated md:col-span-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-iceblue text-iceblue-accent">
                <MapPin className="h-5 w-5" />
              </span>
              <DemoBadge label="Sample UI" />
            </div>
            <h3 className="mt-4 text-lg font-extrabold text-navy">Smart Matching</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-navy-muted">
              Rule-based filters narrow down potential matches cleanly:
            </p>
            <div className="mt-4 space-y-2 text-xs font-bold text-navy">
              {['1. Blood Group Filter', '2. City + Area Narrowing', '3. Availability Check'].map(
                (label) => (
                  <div
                    key={label}
                    className="rounded-xl border border-iceblue-border bg-iceblue-soft px-3 py-2"
                  >
                    {label}
                  </div>
                ),
              )}
            </div>
          </motion.div>

          {/* Card 4 — Request Tracking (Wide) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, delay: 0.14 }}
            whileHover={{ y: -4 }}
            className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-soft transition-shadow hover:shadow-elevated md:col-span-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-white">
                  <Route className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-extrabold text-navy">Request Tracking</h3>
              </div>
              <DemoBadge />
            </div>
            <p className="mt-2 text-sm text-navy-muted">
              Illustrative progress timeline shown for every real request tracking code:
            </p>
            <ol className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {['Pending', 'Accepted', 'Fulfilled', 'Cancelled'].map((step, i) => (
                <li
                  key={step}
                  className={`rounded-2xl border p-3 text-center ${
                    i === 0
                      ? 'border-emerald-200 bg-emerald-50/70'
                      : i === 1
                        ? 'border-crimson/35 bg-rosewash'
                        : 'border-slate-200 bg-cream'
                  }`}
                >
                  <span
                    className={`mx-auto flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-extrabold ${
                      i === 0
                        ? 'bg-emerald-600 text-white'
                        : i === 1
                          ? 'bg-crimson text-white'
                          : 'bg-white text-slate-400 ring-1 ring-slate-200'
                    }`}
                  >
                    {i === 0 ? <Check className="h-3.5 w-3.5" /> : i + 1}
                  </span>
                  <p className="mt-2 text-[11px] font-bold leading-snug text-navy">{step}</p>
                </li>
              ))}
            </ol>
          </motion.div>

          {/* Card 5 — Blood Group Guide */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, delay: 0.18 }}
            whileHover={{ y: -4 }}
            className="flex flex-col justify-between rounded-3xl border border-iceblue-border bg-iceblue p-6 shadow-soft transition-shadow hover:shadow-elevated md:col-span-3"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-crimson shadow-soft">
                  <Droplet className="h-5 w-5 fill-crimson/20" />
                </span>
                <DemoBadge label="Educational Guide" />
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-navy">Blood Group Guide</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-navy-muted">
                Quick educational ABO/Rh compatibility matrix. Always confirm final compatibility
                with qualified medical professionals and licensed blood banks.
              </p>
            </div>
            <a
              href="#compatibility"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-navy hover:text-crimson"
            >
              <span>Open Compatibility Guide</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </motion.div>

          {/* Card 6 — Community (Image-led) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, delay: 0.22 }}
            whileHover={{ y: -4 }}
            className="group relative overflow-hidden rounded-3xl border border-slate-200 shadow-soft transition-shadow hover:shadow-elevated md:col-span-3"
          >
            <img
              src="/images/community-drive.jpg"
              alt="Volunteers checking in peacefully at a community blood donation awareness camp"
              className="h-full min-h-[220px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-rose-200" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-rose-200">
                  Community Participation
                </span>
              </div>
              <h3 className="mt-1.5 text-lg font-extrabold">Voluntary Donor Culture</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-200">
                Built around calm, respectful coordination that directs every actual donation to
                licensed medical facilities.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
