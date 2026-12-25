import { CalendarClock, CheckCircle2, MapPin, Phone, Power, Trash2 } from 'lucide-react';
import type { DonorPublicRecord } from '../types/bloodlink';
import { formatBloodGroup } from '../utils/bloodGroups';
import { formatMonthLabel } from '../utils/formatting';

interface DonorCardProps {
  donor: DonorPublicRecord;
  matchType?: 'exact-area' | 'same-city';
  onToggleAvailability?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export function DonorCard({
  donor,
  matchType,
  onToggleAvailability,
  onDelete,
}: DonorCardProps) {
  return (
    <article className="card-surface flex h-full flex-col p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-elevated">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-14 shrink-0 items-center justify-center rounded-2xl bg-rosewash font-extrabold text-crimson ring-1 ring-crimson/15">
            <span className="text-lg tracking-tight">{formatBloodGroup(donor.bloodGroup)}</span>
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-1.5">
              <h3 className="text-base font-bold text-navy">{donor.displayName}</h3>
              <span className="rounded-full bg-iceblue px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-navy">
                {donor.isDemo ? 'Sample' : 'Local'}
              </span>
            </div>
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
                  ? 'bg-rosewash text-crimson'
                  : 'bg-iceblue-soft text-navy-muted'
              }`}
            >
              {matchType === 'exact-area' ? 'Exact Area' : 'Same City'}
            </span>
          </div>
        )}
      </div>

      <div className="mt-auto pt-4">
        <div className="flex items-center justify-between gap-2 rounded-xl bg-cream px-3 py-2 text-[11px] font-medium text-navy-muted ring-1 ring-slate-200/70">
          <span className="inline-flex items-center gap-1.5 truncate">
            <Phone className="h-3.5 w-3.5 shrink-0 text-crimson" />
            <span className="truncate font-mono">
              {donor.demoContact?.mobileNumber ?? 'Demo contact'}
            </span>
          </span>
          <span className="shrink-0 text-[9px] font-bold uppercase tracking-wider text-slate-500">
            Fictional
          </span>
        </div>

        {(onToggleAvailability || onDelete) && (
          <div className="mt-2.5 flex items-center justify-between gap-2">
            {onToggleAvailability && (
              <button
                type="button"
                onClick={() => onToggleAvailability(donor.id)}
                className="inline-flex min-h-[34px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy transition hover:border-crimson/35 hover:bg-rosewash hover:text-crimson"
              >
                <Power className="h-3.5 w-3.5" />
                <span>{donor.isAvailable ? 'Mark Paused' : 'Mark Available'}</span>
              </button>
            )}
            {onDelete && (
              <button
                type="button"
                aria-label={`Delete ${donor.displayName}`}
                onClick={() => onDelete(donor.id)}
                className="inline-flex min-h-[34px] items-center justify-center rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-500 transition hover:border-crimson/35 hover:bg-rosewash hover:text-crimson"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}

        {donor.consentToReceiveRequests && (
          <p className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700">
            <CheckCircle2 className="h-3 w-3" />
            Stored locally in Demo Mode
          </p>
        )}
      </div>
    </article>
  );
}
