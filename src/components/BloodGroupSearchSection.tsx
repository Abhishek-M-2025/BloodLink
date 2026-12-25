import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Droplet, Search } from 'lucide-react';
import type { BloodGroupCode } from '../types/bloodlink';
import { BLOOD_GROUP_MAP, BLOOD_GROUPS } from '../utils/bloodGroups';

export function BloodGroupSearchSection() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<BloodGroupCode>('O_POS');
  const activeMeta = BLOOD_GROUP_MAP[selected];

  return (
    <section className="relative bg-rosewash py-16 sm:py-24">
      <div className="container-app">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-crimson/20 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-crimson shadow-soft">
              <Droplet className="h-3.5 w-3.5" />
              <span>Animated Blood Group Cards</span>
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Explore donors by{' '}
              <span className="font-serif font-medium italic text-crimson">blood group</span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-navy-muted sm:text-base">
              Hover or select any blood group card (`A+` to `O−`) to inspect quick compatibility
              tags and jump straight to matching donors.
            </p>
          </div>
          <Link to="/find-donors" className="btn-secondary self-start lg:self-auto">
            <Search className="h-4 w-4 text-crimson" />
            <span>Open Full Donor Directory</span>
          </Link>
        </div>

        {/* Creative Blood Group Cards Grid with hover compatibility tag */}
        <div className="mt-9 grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-8">
          {BLOOD_GROUPS.map((group, idx) => {
            const isSelected = group.code === selected;
            return (
              <motion.button
                key={group.code}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelected(group.code)}
                className={`group relative flex flex-col items-center rounded-2xl border p-4 text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2 sm:p-5 ${
                  isSelected
                    ? 'border-crimson bg-crimson text-white shadow-crimson'
                    : 'border-white bg-white text-navy shadow-soft hover:border-crimson/40 hover:shadow-elevated'
                }`}
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-rosewash text-crimson group-hover:bg-crimson group-hover:text-white'
                  }`}
                >
                  <Droplet className="h-5 w-5 fill-current" />
                </span>
                <span className="mt-3 text-2xl font-extrabold tracking-tight">
                  {group.shortLabel}
                </span>
                <span
                  className={`mt-1 text-[10px] font-semibold uppercase tracking-wider ${
                    isSelected ? 'text-rose-100' : 'text-navy-muted'
                  }`}
                >
                  → {group.canDonateTo.length} Groups
                </span>
                <span
                  className={`mt-2 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide transition-opacity ${
                    isSelected
                      ? 'bg-white/20 text-white opacity-100'
                      : 'bg-rosewash text-crimson opacity-0 group-hover:opacity-100'
                  }`}
                >
                  {group.code === 'O_NEG'
                    ? 'Universal Donor'
                    : group.code === 'AB_POS'
                      ? 'Universal Recip.'
                      : `From ${group.canReceiveFrom.length}`}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Selected Blood Group Action Panel */}
        <motion.div
          key={selected}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.26 }}
          className="mt-6 flex flex-col gap-5 rounded-3xl border border-crimson/15 bg-white p-6 shadow-elevated sm:p-7 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-navy text-2xl font-extrabold text-white shadow-soft">
              {activeMeta.shortLabel}
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-navy">
                Blood Group {activeMeta.label} Quick Overview
              </h3>
              <p className="mt-1 max-w-xl text-sm text-navy-muted">{activeMeta.note}</p>
              <div className="mt-2.5 flex flex-wrap gap-2 text-[11px] font-semibold">
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-800 ring-1 ring-emerald-200">
                  Donate to:{' '}
                  {activeMeta.canDonateTo.map((c) => BLOOD_GROUP_MAP[c].shortLabel).join(', ')}
                </span>
                <span className="rounded-full bg-rosewash px-2.5 py-1 text-crimson ring-1 ring-crimson/15">
                  Receive from:{' '}
                  {activeMeta.canReceiveFrom.map((c) => BLOOD_GROUP_MAP[c].shortLabel).join(', ')}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row lg:shrink-0">
            <button
              type="button"
              onClick={() => navigate(`/find-donors?group=${selected}`)}
              className="btn-primary px-5 py-3"
            >
              <Search className="h-4 w-4" />
              <span>Find {activeMeta.shortLabel} Donors</span>
            </button>
            <button
              type="button"
              onClick={() => navigate(`/blood-requests?group=${selected}`)}
              className="btn-secondary px-5 py-3"
            >
              <span>View {activeMeta.shortLabel} Requests</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
