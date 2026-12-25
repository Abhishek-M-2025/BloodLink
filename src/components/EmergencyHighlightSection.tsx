import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, HeartPulse, MapPin, Search, ShieldCheck } from 'lucide-react';
import type { BloodGroupCode } from '../types/bloodlink';
import { BLOOD_GROUPS } from '../utils/bloodGroups';

export function EmergencyHighlightSection() {
  const navigate = useNavigate();
  const [group, setGroup] = useState<BloodGroupCode | ''>('');
  const [city, setCity] = useState('');
  const [area, setArea] = useState('');

  function handleNearbySearch(e: FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (group) params.set('group', group);
    if (city.trim()) params.set('city', city.trim());
    if (area.trim()) params.set('area', area.trim());
    const qs = params.toString();
    navigate(qs ? `/find-donors?${qs}` : '/find-donors');
  }

  return (
    <section
      className="relative overflow-hidden py-16 sm:py-24"
      style={{
        background: 'linear-gradient(125deg, #7E0B1D 0%, #A30F27 52%, #C51F36 100%)',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-white/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-navy/35 blur-3xl"
      />

      <div className="container-app relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Emergency Request Highlight */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="text-white lg:col-span-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm">
              <HeartPulse className="h-3.5 w-3.5 animate-heartbeat" />
              <span>Emergency Blood Request</span>
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.65rem]">
              Need blood urgently? Publish a request in{' '}
              <span className="font-serif font-medium italic text-rose-100">seconds.</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-rose-100/95 sm:text-base">
              Submit the blood group, units, hospital name, city, and area without creating an
              account. Receive a private tracking code immediately so you can follow coordination
              progress from Pending to Completed.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/blood-requests?action=new"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-crimson shadow-elevated transition hover:-translate-y-0.5 hover:bg-rosewash"
              >
                <HeartPulse className="h-4 w-4" />
                <span>Submit Emergency Request</span>
              </Link>
              <Link
                to="/blood-requests"
                className="btn-ghost-light px-6 py-3.5 text-sm"
              >
                <span>View Active Requests</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          {/* Nearby Donor Search by City & Area Card */}
          <motion.form
            onSubmit={handleNearbySearch}
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="rounded-3xl bg-white p-6 text-navy shadow-elevated sm:p-8 lg:col-span-6"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rosewash text-crimson">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-lg font-extrabold text-navy">
                  Nearby Search by City &amp; Area
                </h3>
                <p className="text-xs text-navy-muted">
                  Simple, fast locality matching — no GPS tracking required.
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="quick-group" className="label-field">
                  Blood Group
                </label>
                <select
                  id="quick-group"
                  value={group}
                  onChange={(e) => setGroup(e.target.value as BloodGroupCode | '')}
                  className="input-field"
                >
                  <option value="">Any blood group</option>
                  {BLOOD_GROUPS.map((bg) => (
                    <option key={bg.code} value={bg.code}>
                      {bg.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="quick-city" className="label-field">
                  City
                </label>
                <input
                  id="quick-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Meerut"
                  className="input-field"
                />
              </div>

              <div>
                <label htmlFor="quick-area" className="label-field">
                  Area / Locality
                </label>
                <input
                  id="quick-area"
                  type="text"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="e.g. Shastri Nagar"
                  className="input-field"
                />
              </div>
            </div>

            <button type="submit" className="btn-navy mt-5 w-full py-3.5 text-sm">
              <Search className="h-4 w-4" />
              <span>Search Matching Donors</span>
            </button>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] font-medium text-navy-muted">
              <ShieldCheck className="h-3.5 w-3.5 text-crimson" />
              <span>Donor phone numbers &amp; emails remain completely private.</span>
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
