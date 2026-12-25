import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Check, Clock, Lock, RefreshCw, Route, Search } from 'lucide-react';
import { getRequestByTrackingCode } from '../services/bloodlinkService';
import type {
  BloodRequestRecord,
  RequestStatusEventRecord,
} from '../types/bloodlink';
import {
  formatBloodGroup,
  REQUEST_STATUS_META,
  REQUEST_STATUS_STEPS,
  URGENCY_META,
} from '../utils/bloodGroups';
import { formatDate, formatDateTime } from '../utils/formatting';
import { EmptyState } from './EmptyState';

interface RequestTrackerProps {
  initialCode?: string;
  onViewStatusPolicy?: (request: BloodRequestRecord) => void;
  embedded?: boolean;
}

export function RequestTracker({
  initialCode = '',
  onViewStatusPolicy,
  embedded = false,
}: RequestTrackerProps) {
  const [codeInput, setCodeInput] = useState(initialCode);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);
  const [tracked, setTracked] = useState<{
    request: BloodRequestRecord;
    events: RequestStatusEventRecord[];
  } | null>(null);

  async function lookup(code: string) {
    const cleaned = code.trim().toUpperCase();
    if (!cleaned) {
      setError('Enter a tracking code (for example: BL-2026-XXXXX).');
      return;
    }

    setLoading(true);
    setError(null);
    setSearched(true);

    const res = await getRequestByTrackingCode(cleaned);
    setLoading(false);

    if (res.error) {
      setError(res.error);
      setTracked(null);
      return;
    }

    setTracked(res.data);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void lookup(codeInput);
  }

  const currentStepIndex = tracked ? REQUEST_STATUS_META[tracked.request.status].stepIndex : -1;

  const content = (
    <div className="card-surface p-6 sm:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="eyebrow">
            <Route className="h-3.5 w-3.5" />
            <span>Emergency Request Tracker</span>
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
            Follow live coordination progress
          </h2>
          <p className="mt-1.5 max-w-xl text-sm text-navy-muted">
            Enter a BloodLink tracking code to view real status milestones from Amazon DynamoDB:
            Pending → Donor Found → Appointment Scheduled → Completed.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-cream px-3 py-1.5 text-[11px] font-semibold text-navy-muted sm:self-auto">
          <Lock className="h-3.5 w-3.5 text-crimson" />
          Status updates protected by backend auth
        </span>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            aria-label="Request tracking code"
            value={codeInput}
            onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
            placeholder="Enter tracking code (e.g. BL-2026-XXXXX)"
            className="input-field pl-10 font-mono uppercase tracking-wider"
          />
        </div>
        <button type="submit" disabled={loading} className="btn-primary shrink-0 px-6">
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          <span>{loading ? 'Checking…' : 'Track Request'}</span>
        </button>
      </form>

      {error && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-950"
        >
          {error}
        </div>
      )}

      {tracked ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-7 space-y-6 border-t border-slate-100 pt-6"
        >
          <div className="flex flex-col gap-4 rounded-2xl bg-cream p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-16 shrink-0 items-center justify-center rounded-2xl bg-crimson text-xl font-extrabold text-white shadow-crimson">
                {formatBloodGroup(tracked.request.bloodGroup)}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-navy-muted">
                    {tracked.request.trackingCode}
                  </span>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                      URGENCY_META[tracked.request.urgency].badgeClass
                    }`}
                  >
                    {URGENCY_META[tracked.request.urgency].label}
                  </span>
                </div>
                <h3 className="mt-1 text-lg font-bold text-navy">
                  {tracked.request.hospitalName}
                </h3>
                <p className="text-xs text-navy-muted">
                  {tracked.request.unitsRequired}{' '}
                  {tracked.request.unitsRequired === 1 ? 'unit' : 'units'} · {tracked.request.area},{' '}
                  {tracked.request.city} · Needed {formatDate(tracked.request.requiredDate)}
                </p>
                <p className="mt-1 text-[11px] text-slate-500">
                  Created {formatDateTime(tracked.request.createdAtIso)} · Last updated{' '}
                  {formatDateTime(tracked.request.statusUpdatedAt)}
                </p>
              </div>
            </div>

            {onViewStatusPolicy && (
              <button
                type="button"
                onClick={() => onViewStatusPolicy(tracked.request)}
                className="btn-secondary self-start px-4 py-2 text-xs sm:self-auto"
              >
                <Lock className="h-3.5 w-3.5" />
                <span>Status Policy</span>
              </button>
            )}
          </div>

          {/* 4-Stage Timeline */}
          <ol className="grid gap-4 md:grid-cols-4">
            {REQUEST_STATUS_STEPS.map((step, index) => {
              const isCompleted = index < currentStepIndex;
              const isCurrent = index === currentStepIndex;
              return (
                <li
                  key={step.status}
                  className={`relative rounded-2xl border p-4 transition ${
                    isCurrent
                      ? 'border-crimson/35 bg-rosewash/70 shadow-soft'
                      : isCompleted
                        ? 'border-emerald-200 bg-emerald-50/60'
                        : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                        isCompleted
                          ? 'bg-emerald-600 text-white'
                          : isCurrent
                            ? 'bg-crimson text-white shadow-crimson'
                            : 'bg-surface-muted text-slate-500'
                      }`}
                    >
                      {isCompleted ? <Check className="h-4 w-4" /> : index + 1}
                    </span>
                    <span className="text-xs font-bold text-navy">{step.label}</span>
                  </div>
                  <p className="mt-2.5 text-[11px] leading-relaxed text-navy-muted">
                    {step.description}
                  </p>
                </li>
              );
            })}
          </ol>

          {/* Timeline Events */}
          {tracked.events.length > 0 && (
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-navy-muted">
                Recorded Timeline Events
              </h4>
              <ul className="mt-3 space-y-3">
                {tracked.events.map((evt) => (
                  <li
                    key={evt.id}
                    className="flex flex-col gap-1 border-l-2 border-crimson/35 pl-3.5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <span className="text-xs font-bold text-navy">
                        {REQUEST_STATUS_META[evt.status].label}
                      </span>
                      {evt.note && <p className="text-xs text-navy-muted">{evt.note}</p>}
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 text-[11px] text-slate-500">
                      <Clock className="h-3 w-3" />
                      {formatDateTime(evt.occurredAt)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>
      ) : (
        <div className="mt-6">
          {searched && !loading && !error ? (
            <EmptyState
              compact
              title="No matching request found"
              description="No record with that tracking code exists in Amazon DynamoDB."
            />
          ) : (
            <div className="grid gap-3 pt-1 sm:grid-cols-4">
              {REQUEST_STATUS_STEPS.map((step, i) => (
                <div
                  key={step.status}
                  className="rounded-xl border border-slate-200/80 bg-cream p-3.5"
                >
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-crimson">
                    Stage {i + 1}
                  </span>
                  <p className="mt-1 text-xs font-bold text-navy">{step.label}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );

  if (embedded) return content;

  return (
    <section id="tracker" className="bg-white py-16 sm:py-24">
      <div className="container-app">{content}</div>
    </section>
  );
}
