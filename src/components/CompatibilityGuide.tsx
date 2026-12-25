import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Info, ShieldAlert } from 'lucide-react';
import type { BloodGroupCode } from '../types/bloodlink';
import { BLOOD_GROUP_MAP, BLOOD_GROUPS } from '../utils/bloodGroups';

export function CompatibilityGuide() {
  const [selected, setSelected] = useState<BloodGroupCode>('O_NEG');
  const active = BLOOD_GROUP_MAP[selected];

  return (
    <section id="compatibility" className="bg-white py-16 sm:py-24">
      <div className="container-app">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Blood Group Compatibility Guide</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Interactive ABO &amp; Rh{' '}
            <span className="font-serif font-medium italic text-crimson">reference</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-navy-muted sm:text-base">
            Select any blood group below to inspect general red blood cell compatibility patterns
            at a glance.
          </p>
        </div>

        {/* Selector pills */}
        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          {BLOOD_GROUPS.map((group) => {
            const isActive = group.code === selected;
            return (
              <button
                key={group.code}
                type="button"
                onClick={() => setSelected(group.code)}
                className={`min-w-[68px] rounded-xl border px-4 py-2.5 text-sm font-extrabold transition-all ${
                  isActive
                    ? 'border-crimson bg-crimson text-white shadow-crimson -translate-y-0.5'
                    : 'border-slate-200 bg-white text-navy hover:border-crimson/40 hover:text-crimson'
                }`}
              >
                {group.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Interactive detail card */}
        <motion.div
          key={selected}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
          className="card-surface mt-7 p-6 sm:p-8"
        >
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="flex flex-col justify-between rounded-2xl bg-navy p-6 text-white">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-rose-200">
                  Selected Group
                </p>
                <p className="mt-2 text-5xl font-extrabold tracking-tight">{active.shortLabel}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{active.note}</p>
              </div>
              <p className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-300">
                <Info className="h-3.5 w-3.5 text-rose-300" />
                Red cell (RBC) reference only
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-navy-muted">
                Can Typically Donate To
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {active.canDonateTo.map((code) => (
                  <span
                    key={code}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-sm font-bold text-emerald-800"
                  >
                    <Check className="h-3.5 w-3.5" />
                    {BLOOD_GROUP_MAP[code].shortLabel}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-navy-muted">
                Can Typically Receive From
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {active.canReceiveFrom.map((code) => (
                  <span
                    key={code}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-crimson/20 bg-crimson-soft px-3.5 py-2 text-sm font-bold text-crimson"
                  >
                    {BLOOD_GROUP_MAP[code].shortLabel}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Full Matrix Table */}
          <div className="mt-8 overflow-x-auto border-t border-slate-100 pt-6">
            <table className="w-full min-w-[640px] border-collapse text-center text-xs">
              <thead>
                <tr>
                  <th className="py-2.5 pr-3 text-left font-bold uppercase tracking-wider text-navy-muted">
                    Donor \ Recipient
                  </th>
                  {BLOOD_GROUPS.map((rec) => (
                    <th
                      key={rec.code}
                      className={`px-2 py-2.5 font-bold ${
                        rec.code === selected ? 'text-crimson' : 'text-navy'
                      }`}
                    >
                      {rec.shortLabel}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {BLOOD_GROUPS.map((donor) => {
                  const isRowSelected = donor.code === selected;
                  return (
                    <tr
                      key={donor.code}
                      onClick={() => setSelected(donor.code)}
                      className={`cursor-pointer border-t border-slate-100 transition ${
                        isRowSelected ? 'bg-crimson-soft/70' : 'hover:bg-surface-subtle'
                      }`}
                    >
                      <td className="py-2.5 pr-3 text-left font-bold text-navy">
                        {donor.shortLabel}
                      </td>
                      {BLOOD_GROUPS.map((rec) => {
                        const compatible = donor.canDonateTo.includes(rec.code);
                        return (
                          <td key={rec.code} className="px-2 py-2.5">
                            {compatible ? (
                              <span
                                aria-label={`${donor.shortLabel} compatible with ${rec.shortLabel}`}
                                className={`inline-flex h-6 w-6 items-center justify-center rounded-full ${
                                  isRowSelected
                                    ? 'bg-crimson text-white'
                                    : 'bg-emerald-100 text-emerald-700'
                                }`}
                              >
                                <Check className="h-3.5 w-3.5" />
                              </span>
                            ) : (
                              <span className="text-slate-300">—</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Medical Disclaimer */}
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-crimson/15 bg-white p-4 text-xs leading-relaxed text-navy-muted shadow-soft">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
          <p>
            <strong className="font-semibold text-navy">Medical Disclaimer:</strong> This chart is
            for general educational reference only (whole red blood cell compatibility). Plasma,
            platelet, Rh antibody, and clinical transfusion compatibility differ. Final compatibility
            is <strong>always decided by qualified medical professionals</strong> through licensed
            laboratory typing and cross-matching.
          </p>
        </div>
      </div>
    </section>
  );
}
