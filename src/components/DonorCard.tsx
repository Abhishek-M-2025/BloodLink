import { CalendarClock, CheckCircle2, Lock, MapPin } from 'lucide-react';
import type { DonorPublicRecord } from '../types/bloodlink';
import { formatBloodGroup } from '../utils/bloodGroups';
import { formatMonthLabel } from '../utils/formatting';

interface DonorCardProps {
  donor: DonorPublicRecord;
  matchType?: 'exact-area' | 'same-city';
}

export function DonorCard({ donor, matchType }: DonorCardProps) {
  return (
    <article className="card-surface flex h-full flex-col p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-elevated">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-14 shrink-0 items-center justify-center rounded-2xl bg-crimson-soft font-extrabold text-crimson ring-1 ring-crimson/15">
            <span className="text-lg tracking-tight">{formatBloodGroup(donor.bloodGroup)}</span>
          </div>
          <div>
            <h3 className="text-base font-bold text-navy">{donor.displayName}</h3>
            <p className="mt-0.5 flex items-center gap-1 text-xs font-medium text-navy-muted">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
              <span>
                {donor.area}, {donor.city}
              </span>
            </p>
          </div>
        </div>

        <span
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
            donor.isAvailable
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
              : 'border-slate-200 bg-slate-100 text-slate-600'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              donor.isAvailable ? 'bg-emerald-500' : 'bg-slate-400'
            }`}
          />
          {donor.isAvailable ? 'Available' : 'Paused'}
        </span>
      </div>

      <div className="mt-4 space-y-2 border-t border-slate-100 pt-3.5 text-xs text-navy-muted">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5">
            <CalendarClock className="h-3.5 w-3.5 text-slate-400" />
            Last Donation
          </span>
          <span className="font-semibold text-navy">
            {formatMonthLabel(donor.lastDonationMonth)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span>Donation Window</span>
          <span className="font-semibold text-navy">{donor.eligibilityStatus}</span>
        </div>
        {matchType && (
          <div className="flex items-center justify-between gap-2">
            <span>Location Match</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                matchType === 'exact-area'
                  ? 'bg-crimson-soft text-crimson'
                  : 'bg-surface-muted text-navy-muted'
              }`}
            >
              {matchType === 'exact-area' ? 'Exact Area' : 'Same City'}
            </span>
          </div>
        )}
      </div>

      <div className="mt-auto pt-4">
        <div className="flex items-center gap-2 rounded-xl bg-surface-subtle px-3 py-2 text-[11px] font-medium text-navy-muted ring-1 ring-slate-200/70">
          <Lock className="h-3.5 w-3.5 shrink-0 text-navy/60" />
          <span>Contact stored privately; not displayed publicly.</span>
        </div>
        {donor.consentToReceiveRequests && (
          <p className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700">
            <CheckCircle2 className="h-3 w-3" />
            Consented to receive blood requests (unverified self-report)
          </p>
        )}
      </div>
    </article>
  );
}
