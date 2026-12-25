import { useState, type FormEvent } from 'react';
import { CheckCircle2, Copy, HardDrive, HeartPulse, ShieldCheck } from 'lucide-react';
import { createBloodRequest } from '../services/bloodlinkService';
import type {
  BloodRequestInput,
  BloodRequestSubmissionResult,
  RequestUrgency,
  ValidationErrors,
} from '../types/bloodlink';
import { URGENCY_META } from '../utils/bloodGroups';
import { getTodayIsoDate } from '../utils/formatting';
import { hasErrors, validateBloodRequestForm } from '../utils/validation';
import { BloodGroupSelector } from './BloodGroupSelector';

interface BloodRequestFormProps {
  onSuccess?: (result: BloodRequestSubmissionResult) => void;
}

const createInitialState = (): BloodRequestInput => ({
  requesterName: '',
  bloodGroup: '',
  unitsRequired: 1,
  city: '',
  area: '',
  hospitalName: '',
  urgency: 'URGENT',
  requiredDate: getTodayIsoDate(),
  contactInfo: '',
  notes: '',
});

export function BloodRequestForm({ onSuccess }: BloodRequestFormProps) {
  const [form, setForm] = useState<BloodRequestInput>(createInitialState);
  const [errors, setErrors] = useState<ValidationErrors<keyof BloodRequestInput>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<BloodRequestSubmissionResult | null>(null);
  const [copied, setCopied] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setServerError(null);

    const validation = validateBloodRequestForm(form);
    setErrors(validation);
    if (hasErrors(validation)) return;

    setSubmitting(true);
    const result = await createBloodRequest(form);
    setSubmitting(false);

    if (result.error || !result.data) {
      setServerError(result.error ?? 'Failed to save blood request.');
      return;
    }

    setSubmitted(result.data);
    onSuccess?.(result.data);
  }

  async function copyTrackingCode() {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.trackingCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  if (submitted) {
    return (
      <div className="card-surface p-6 text-center sm:p-8">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-4 text-2xl font-extrabold text-navy">Request Saved Locally!</h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-navy-muted">
          Your request is stored in this browser&apos;s{' '}
          <code className="font-mono text-xs">localStorage</code> and immediately visible in the
          Request Board, Tracker, Maps, and Charts.
        </p>

        <div className="mx-auto mt-5 flex max-w-sm items-center justify-between rounded-2xl border border-crimson/25 bg-rosewash px-5 py-4">
          <div className="text-left">
            <span className="block text-[10px] font-bold uppercase tracking-widest text-crimson">
              Tracking Code
            </span>
            <span className="font-mono text-xl font-extrabold tracking-wide text-navy">
              {submitted.trackingCode}
            </span>
          </div>
          <button
            type="button"
            onClick={copyTrackingCode}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-navy shadow-soft transition hover:bg-cream"
          >
            <Copy className="h-3.5 w-3.5" />
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmitted(null);
            setForm(createInitialState());
          }}
          className="btn-secondary mt-6"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card-surface p-6 sm:p-8">
      <div className="flex flex-col gap-2 border-b border-slate-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-navy">Submit Emergency Blood Request</h2>
          <p className="mt-1 text-sm text-navy-muted">
            Demo Mode Active — Requests are saved locally in this browser.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-iceblue px-3 py-1 text-[11px] font-semibold text-navy sm:self-auto">
          <HardDrive className="h-3.5 w-3.5 text-crimson" />
          localStorage Demo
        </span>
      </div>

      {serverError && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-crimson/25 bg-rosewash px-4 py-3 text-sm font-medium text-crimson"
        >
          {serverError}
        </div>
      )}

      <div className="mt-6 space-y-5">
        <BloodGroupSelector
          label="Blood Group Required *"
          value={form.bloodGroup}
          error={errors.bloodGroup}
          idPrefix="req-form"
          onChange={(bloodGroup) => {
            setForm((prev) => ({ ...prev, bloodGroup }));
            setErrors((prev) => ({ ...prev, bloodGroup: undefined }));
          }}
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="req-requester-name" className="label-field">
              Requester Name *
            </label>
            <input
              id="req-requester-name"
              type="text"
              value={form.requesterName}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, requesterName: e.target.value }));
                setErrors((prev) => ({ ...prev, requesterName: undefined }));
              }}
              placeholder="Fictional requester name"
              className="input-field"
            />
            {errors.requesterName && (
              <p role="alert" className="mt-1 text-xs font-medium text-crimson">
                {errors.requesterName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="req-hospital" className="label-field">
              Hospital / Blood Bank *
            </label>
            <input
              id="req-hospital"
              type="text"
              value={form.hospitalName}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, hospitalName: e.target.value }));
                setErrors((prev) => ({ ...prev, hospitalName: undefined }));
              }}
              placeholder="e.g. Sample Medical Centre"
              className="input-field"
            />
            {errors.hospitalName && (
              <p role="alert" className="mt-1 text-xs font-medium text-crimson">
                {errors.hospitalName}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <div>
            <label htmlFor="req-units" className="label-field">
              Units Required *
            </label>
            <input
              id="req-units"
              type="number"
              min={1}
              max={20}
              value={form.unitsRequired}
              onChange={(e) => {
                setForm((prev) => ({
                  ...prev,
                  unitsRequired: Number.parseInt(e.target.value || '1', 10),
                }));
                setErrors((prev) => ({ ...prev, unitsRequired: undefined }));
              }}
              className="input-field tabular-nums"
            />
            {errors.unitsRequired && (
              <p role="alert" className="mt-1 text-xs font-medium text-crimson">
                {errors.unitsRequired}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="req-date" className="label-field">
              Required Date *
            </label>
            <input
              id="req-date"
              type="date"
              min={getTodayIsoDate()}
              value={form.requiredDate}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, requiredDate: e.target.value }));
                setErrors((prev) => ({ ...prev, requiredDate: undefined }));
              }}
              className="input-field"
            />
            {errors.requiredDate && (
              <p role="alert" className="mt-1 text-xs font-medium text-crimson">
                {errors.requiredDate}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="req-urgency" className="label-field">
              Urgency *
            </label>
            <select
              id="req-urgency"
              value={form.urgency}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, urgency: e.target.value as RequestUrgency }))
              }
              className="input-field"
            >
              {(Object.keys(URGENCY_META) as RequestUrgency[]).map((key) => (
                <option key={key} value={key}>
                  {URGENCY_META[key].label} — {URGENCY_META[key].description}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="req-city" className="label-field">
              City *
            </label>
            <input
              id="req-city"
              type="text"
              value={form.city}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, city: e.target.value }));
                setErrors((prev) => ({ ...prev, city: undefined }));
              }}
              placeholder="e.g. Meerut"
              className="input-field"
            />
            {errors.city && (
              <p role="alert" className="mt-1 text-xs font-medium text-crimson">
                {errors.city}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="req-area" className="label-field">
              Area / Locality *
            </label>
            <input
              id="req-area"
              type="text"
              value={form.area}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, area: e.target.value }));
                setErrors((prev) => ({ ...prev, area: undefined }));
              }}
              placeholder="e.g. Shastri Nagar"
              className="input-field"
            />
            {errors.area && (
              <p role="alert" className="mt-1 text-xs font-medium text-crimson">
                {errors.area}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="req-contact" className="label-field">
            Demo Contact Info *
          </label>
          <input
            id="req-contact"
            type="text"
            value={form.contactInfo}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, contactInfo: e.target.value }));
              setErrors((prev) => ({ ...prev, contactInfo: undefined }));
            }}
            placeholder="+91 90000 00299 or demo@example.invalid"
            className="input-field"
          />
          <p className="mt-1 text-[11px] text-slate-500">
            Stored locally in this browser only — please enter fictional contact details.
          </p>
          {errors.contactInfo && (
            <p role="alert" className="mt-1 text-xs font-medium text-crimson">
              {errors.contactInfo}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="req-notes" className="label-field">
            Notes (Optional)
          </label>
          <textarea
            id="req-notes"
            rows={3}
            maxLength={400}
            value={form.notes}
            onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
            placeholder="Optional demo note"
            className="input-field resize-none"
          />
          {errors.notes && (
            <p role="alert" className="mt-1 text-xs font-medium text-crimson">
              {errors.notes}
            </p>
          )}
        </div>

        <div className="flex items-start gap-2.5 rounded-xl bg-cream p-3.5 text-xs leading-relaxed text-navy-muted">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
          <span>
            For real medical emergencies, always contact hospitals, emergency services, and
            licensed blood banks directly.
          </span>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="btn-primary w-full py-3.5 text-[15px]"
        >
          <HeartPulse className="h-4 w-4" />
          <span>{submitting ? 'Saving Locally…' : 'Submit Demo Request'}</span>
        </button>
      </div>
    </form>
  );
}
