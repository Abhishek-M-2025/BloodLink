import {
  Building2,
  Calendar,
  Clock,
  Droplets,
  MapPin,
  RefreshCw,
  Route,
  Trash2,
} from 'lucide-react';
import type { BloodRequestRecord } from '../types/bloodlink';
import {
  formatBloodGroup,
  REQUEST_STATUS_META,
  URGENCY_META,
} from '../utils/bloodGroups';
import { formatDate, formatDateTime, isRecentlyUpdated } from '../utils/formatting';
import { ShareableBriefButton } from './ShareableBriefButton';

interface BloodRequestCardProps {
  request: BloodRequestRecord;
  onTrack: (trackingCode: string) => void;
  onUpdateStatus: (request: BloodRequestRecord) => void;
  onDelete?: (id: string) => void;
}

export function BloodRequestCard({
  request,
  onTrack,
  onUpdateStatus,
  onDelete,
}: BloodRequestCardProps) {
  const urgency = URGENCY_META[request.urgency];
  const status = REQUEST_STATUS_META[request.status];
  const recent = isRecentlyUpdated(request.statusUpdatedAt, 24);

  return (
    <article className="card-surface flex h-full flex-col p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-elevated">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-14 shrink-0 items-center justify-center rounded-2xl bg-crimson text-white shadow-crimson">
            <span className="text-lg font-extrabold tracking-tight">
              {formatBloodGroup(request.bloodGroup)}
            </span>
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-1.5">
              <p className="font-mono text-[11px] font-bold tracking-wide text-navy-muted">
                {request.trackingCode}
              </p>
              <span className="rounded-full bg-iceblue px-2 py-0.5 text-[10px] font-bold uppercase text-navy">
                {request.isDemo ? 'Sample' : 'Local'}
              </span>
              {recent && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 ring-1 ring-emerald-200">
                  <Clock className="h-2.5 w-2.5" />
                  Updated
                </span>
              )}
            </div>
            <h3 className="mt-0.5 text-sm font-bold text-navy sm:text-base">
              {request.hospitalName}
            </h3>
          </div>
        </div>

        <span
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${urgency.badgeClass}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${urgency.dotClass}`} />
          {urgency.label}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl bg-cream p-3 text-xs">
        <div className="flex items-center gap-1.5 text-navy-muted">
          <Droplets className="h-3.5 w-3.5 text-crimson" />
          <span>
            <strong className="font-bold text-navy tabular-nums">{request.unitsRequired}</strong>{' '}
            {request.unitsRequired === 1 ? 'Unit' : 'Units'}
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-navy-muted">
          <Calendar className="h-3.5 w-3.5 text-navy/60" />
          <span>Due {formatDate(request.requiredDate)}</span>
        </div>
        <div className="col-span-2 flex items-center gap-1.5 text-navy-muted">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-navy/60" />
          <span>
            {request.area}, {request.city}
          </span>
        </div>
        <div className="col-span-2 flex items-center gap-1.5 text-navy-muted">
          <Building2 className="h-3.5 w-3.5 shrink-0 text-navy/60" />
          <span>Requested by {request.requesterDisplayName}</span>
        </div>
      </div>

      {request.notes && (
        <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-navy-muted">
          {request.notes}
        </p>
      )}

      <p className="mt-2.5 text-[11px] text-slate-500">
        Updated {formatDateTime(request.statusUpdatedAt)}
      </p>

      <div className="mt-auto pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold ${status.badgeClass}`}
          >
            {status.label}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onTrack(request.trackingCode)}
              className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy transition hover:border-crimson/35 hover:text-crimson"
            >
              <Route className="h-3.5 w-3.5" />
              <span>Track</span>
            </button>
            <button
              type="button"
              onClick={() => onUpdateStatus(request)}
              className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-crimson px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-crimson-deep"
            >
              <RefreshCw className="h-3 w-3" />
              <span>Update</span>
            </button>
            {onDelete && (
              <button
                type="button"
                aria-label={`Delete ${request.trackingCode}`}
                onClick={() => onDelete(request.id)}
                className="inline-flex min-h-[34px] items-center justify-center rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-slate-500 transition hover:border-crimson/35 hover:bg-rosewash hover:text-crimson"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
        <div className="mt-2.5 flex justify-end">
          <ShareableBriefButton request={request} compact />
        </div>
      </div>
    </article>
  );
}
