import { useState, type FormEvent } from 'react';
import { CheckCircle2, Lock, ShieldCheck, UserPlus } from 'lucide-react';
import { registerDonor } from '../services/bloodlinkService';
import type {
  DonorPublicRecord,
  DonorRegistrationInput,
  ValidationErrors,
} from '../types/bloodlink';
import { formatBloodGroup } from '../utils/bloodGroups';
import { getTodayIsoDate } from '../utils/formatting';
import { hasErrors, validateDonorForm } from '../utils/validation';
import { BloodGroupSelector } from './BloodGroupSelector';

interface DonorRegistrationFormProps {
  onSuccess?: (donor: DonorPublicRecord) => void;
  isBackendConfigured: boolean;
}

const INITIAL_STATE: DonorRegistrationInput = {
  fullName: '',
  bloodGroup: '',
  city: '',
  area: '',
  mobileNumber: '',
  email: '',
  lastDonationDate: '',
  isAvailable: true,
  consentToReceiveRequests: false,
};

export function DonorRegistrationForm({
  onSuccess,
  isBackendConfigured,
}: DonorRegistrationFormProps) {
  const [form, setForm] = useState<DonorRegistrationInput>(INITIAL_STATE);
  const [errors, setErrors] = useState<ValidationErrors<keyof DonorRegistrationInput>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [savedDonor, setSavedDonor] = useState<DonorPublicRecord | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setServerError(null);

    const validation = validateDonorForm(form);
    setErrors(validation);
    if (hasErrors(validation)) return;

    setSubmitting(true);
    const result = await registerDonor(form);
    setSubmitting(false);

    if (result.error || !result.data) {
      setServerError(result.error ?? 'Could not complete donor registration.');
      return;
    }

    setSavedDonor(result.data);
    setForm(INITIAL_STATE);
    setErrors({});
    onSuccess?.(result.data);
  }

  if (savedDonor) {
    return (
      <div className="card-surface p-6 text-center sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-4 text-2xl font-extrabold text-navy">Thank you for registering!</h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-navy-muted">
          Your public donor listing (<strong className="text-navy">{savedDonor.displayName}</strong>
          , <strong className="text-crimson">{formatBloodGroup(savedDonor.bloodGroup)}</strong> in{' '}
          {savedDonor.area}, {savedDonor.city}) has been saved to Amazon DynamoDB. Your phone number
          and email were stored separately in a write-only private table.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setSavedDonor(null)}
            className="btn-secondary"
          >
            Register Another Donor
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card-surface p-6 sm:p-8">
      <div className="flex flex-col gap-2 border-b border-slate-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-navy">Donor Registration Form</h2>
          <p className="mt-1 text-sm text-navy-muted">
            Voluntary registration with no account or login required.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-surface-muted px-3 py-1 text-[11px] font-semibold text-navy-muted sm:self-auto">
          <Lock className="h-3.5 w-3.5 text-crimson" />
          Private Contact Protection
        </span>
      </div>

      {!isBackendConfigured && (
        <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-950">
          <strong className="font-semibold">Backend not connected:</strong> Form validation works
          now, and records will save to Amazon DynamoDB once AWS Amplify Gen 2 is deployed and{' '}
          <code className="rounded bg-amber-100 px-1 py-0.5 font-mono">amplify_outputs.json</code>{' '}
          is generated.
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-crimson/25 bg-crimson-soft px-4 py-3 text-sm font-medium text-crimson"
        >
          {serverError}
        </div>
      )}

      <div className="mt-6 space-y-5">
        <BloodGroupSelector
          label="Blood Group *"
          value={form.bloodGroup}
          error={errors.bloodGroup}
          idPrefix="reg-donor"
          onChange={(bloodGroup) => {
            setForm((prev) => ({ ...prev, bloodGroup }));
            setErrors((prev) => ({ ...prev, bloodGroup: undefined }));
          }}
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="donor-full-name" className="label-field">
              Full Name *
            </label>
            <input
              id="donor-full-name"
              type="text"
              autoComplete="name"
              value={form.fullName}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, fullName: e.target.value }));
                setErrors((prev) => ({ ...prev, fullName: undefined }));
              }}
              placeholder="Your full name"
              className="input-field"
            />
            <p className="mt-1 text-[11px] text-slate-500">
              Displayed publicly only as first name &amp; last initial.
            </p>
            {errors.fullName && (
              <p role="alert" className="mt-1 text-xs font-medium text-crimson">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="donor-last-donation" className="label-field">
              Last Donation Date (Optional)
            </label>
            <input
              id="donor-last-donation"
              type="date"
              max={getTodayIsoDate()}
              value={form.lastDonationDate}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, lastDonationDate: e.target.value }));
                setErrors((prev) => ({ ...prev, lastDonationDate: undefined }));
              }}
              className="input-field"
            />
            <p className="mt-1 text-[11px] text-slate-500">
              Leave blank if this is your first voluntary donation.
            </p>
            {errors.lastDonationDate && (
              <p role="alert" className="mt-1 text-xs font-medium text-crimson">
                {errors.lastDonationDate}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="donor-city" className="label-field">
              City *
            </label>
            <input
              id="donor-city"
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
            <label htmlFor="donor-area" className="label-field">
              Area / Locality *
            </label>
            <input
              id="donor-area"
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

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="donor-mobile" className="label-field">
              Mobile Number * (Stored Privately)
            </label>
            <input
              id="donor-mobile"
              type="tel"
              autoComplete="tel"
              value={form.mobileNumber}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, mobileNumber: e.target.value }));
                setErrors((prev) => ({ ...prev, mobileNumber: undefined }));
              }}
              placeholder="+91 98XXXXXXXX"
              className="input-field"
            />
            {errors.mobileNumber && (
              <p role="alert" className="mt-1 text-xs font-medium text-crimson">
                {errors.mobileNumber}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="donor-email" className="label-field">
              Email (Optional, Stored Privately)
            </label>
            <input
              id="donor-email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, email: e.target.value }));
                setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              placeholder="you@example.com"
              className="input-field"
            />
            {errors.email && (
              <p role="alert" className="mt-1 text-xs font-medium text-crimson">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-3 rounded-2xl bg-surface-subtle p-4 ring-1 ring-slate-200/70">
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={form.isAvailable}
              onChange={(e) => setForm((prev) => ({ ...prev, isAvailable: e.target.checked }))}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-crimson focus:ring-crimson"
            />
            <span className="text-sm text-navy">
              <strong className="font-semibold">Currently available to donate</strong>
              <span className="block text-xs text-navy-muted">
                Uncheck if you need to pause visibility in available-only searches.
              </span>
            </span>
          </label>

          <label className="flex cursor-pointer items-start gap-3 border-t border-slate-200/70 pt-3">
            <input
              type="checkbox"
              checked={form.consentToReceiveRequests}
              onChange={(e) => {
                setForm((prev) => ({
                  ...prev,
                  consentToReceiveRequests: e.target.checked,
                }));
                setErrors((prev) => ({ ...prev, consentToReceiveRequests: undefined }));
              }}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-crimson focus:ring-crimson"
            />
            <span className="text-sm text-navy">
              <strong className="font-semibold">Consent to receive blood requests *</strong>
              <span className="block text-xs text-navy-muted">
                I voluntarily consent to my non-sensitive profile (display initial, blood group,
                city, area, availability) being listed for matching coordination. My phone and email
                will remain hidden from public visitors.
              </span>
            </span>
          </label>
          {errors.consentToReceiveRequests && (
            <p role="alert" className="text-xs font-medium text-crimson">
              {errors.consentToReceiveRequests}
            </p>
          )}
        </div>

        <div className="flex items-start gap-2.5 text-xs leading-relaxed text-navy-muted">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
          <span>
            BloodLink records self-reported blood groups for coordination only. Medical eligibility,
            hemoglobin checks, and blood typing are verified by licensed medical facilities before
            donation.
          </span>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="btn-primary w-full py-3.5 text-[15px]"
        >
          <UserPlus className="h-4 w-4" />
          <span>{submitting ? 'Saving to DynamoDB…' : 'Complete Donor Registration'}</span>
        </button>
      </div>
    </form>
  );
}
