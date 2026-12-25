import { useMemo, useState } from 'react';
import { HeartHandshake, HeartPulse, ShieldAlert, Sparkles } from 'lucide-react';
import type {
  BloodGroupCode,
  BloodRequestRecord,
  DonorPublicRecord,
} from '../types/bloodlink';
import {
  BLOOD_GROUPS,
  formatBloodGroup,
  REQUEST_STATUS_META,
  URGENCY_META,
} from '../utils/bloodGroups';
import { normalizeLocation } from '../utils/formatting';
import { EmptyState } from './EmptyState';

interface SmartSuggestionsProps {
  donors: DonorPublicRecord[];
  requests: BloodRequestRecord[];
  isBackendConfigured: boolean;
}

/**
 * Rule-based Smart Suggestions / Recommended Matches (zero AI APIs, zero fake data).
 * Ranks strictly actual DynamoDB records by blood group, city, area, availability,
 * and informational donation interval. Always labelled as potential matches.
 */
export function SmartSuggestions({
  donors,
  requests,
  isBackendConfigured,
}: SmartSuggestionsProps) {
  const [role, setRole] = useState<'requester' | 'donor'>('requester');
  const [bloodGroup, setBloodGroup] = useState<BloodGroupCode | ''>('');
  const [city, setCity] = useState('');
  const [area, setArea] = useState('');

  const cityNorm = normalizeLocation(city);
  const areaNorm = normalizeLocation(area);

  const donorMatches = useMemo(() => {
    return donors
      .filter((d) => {
        if (!d.consentToReceiveRequests) return false;
        if (bloodGroup && d.bloodGroup !== bloodGroup) return false;
        if (cityNorm && !d.cityNormalized.includes(cityNorm)) return false;
        return true;
      })
      .map((donor) => {
        let score = 0;
        if (donor.isAvailable) score += 3;
        if (bloodGroup && donor.bloodGroup === bloodGroup) score += 4;
        if (cityNorm && donor.cityNormalized === cityNorm) score += 2;
        if (areaNorm && donor.areaNormalized.includes(areaNorm)) score += 3;
        if (donor.eligibilityStatus.includes('90+')) score += 1;
        return { donor, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);
  }, [areaNorm, bloodGroup, cityNorm, donors]);

  const requestMatches = useMemo(() => {
    return requests
      .filter((r) => {
        if (r.status === 'COMPLETED') return false;
        if (bloodGroup && r.bloodGroup !== bloodGroup) return false;
        if (cityNorm && !r.cityNormalized.includes(cityNorm)) return false;
        return true;
      })
      .map((request) => {
        let score = 0;
        if (request.urgency === 'CRITICAL') score += 4;
        if (request.urgency === 'URGENT') score += 2;
        if (bloodGroup && request.bloodGroup === bloodGroup) score += 4;
        if (cityNorm && request.cityNormalized === cityNorm) score += 2;
        if (areaNorm && request.areaNormalized.includes(areaNorm)) score += 3;
        return { request, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);
  }, [areaNorm, bloodGroup, cityNorm, requests]);

  return (
    <section className="bg-cream py-16 sm:py-24">
      <div className="container-app">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Smart Suggestions</span>
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Recommended{' '}
              <span className="font-serif font-medium italic text-crimson">potential matches</span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-navy-muted sm:text-base">
              Rule-based matching powered solely by real records from DynamoDB—filtering by blood
              group, city, area, availability, and urgency.
            </p>
          </div>

          <div className="inline-flex self-start rounded-2xl border border-slate-200 bg-white p-1 shadow-soft lg:self-auto">
            <button
              type="button"
              onClick={() => setRole('requester')}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                role === 'requester'
                  ? 'bg-crimson text-white shadow-crimson'
                  : 'text-navy-muted hover:text-navy'
              }`}
            >
              <HeartPulse className="h-3.5 w-3.5" />
              <span>For Requesters</span>
            </button>
            <button
              type="button"
              onClick={() => setRole('donor')}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                role === 'donor'
                  ? 'bg-crimson text-white shadow-crimson'
                  : 'text-navy-muted hover:text-navy'
              }`}
            >
              <HeartHandshake className="h-3.5 w-3.5" />
              <span>For Donors</span>
            </button>
          </div>
        </div>

        {/* Filter bar */}
        <div className="mt-7 grid gap-4 rounded-3xl border border-slate-200/85 bg-white p-5 shadow-soft sm:grid-cols-3">
          <div>
            <label htmlFor="smart-group" className="label-field">
              Blood Group
            </label>
            <select
              id="smart-group"
              value={bloodGroup}
              onChange={(e) => setBloodGroup(e.target.value as BloodGroupCode | '')}
              className="input-field"
            >
              <option value="">All Blood Groups</option>
              {BLOOD_GROUPS.map((g) => (
                <option key={g.code} value={g.code}>
                  {g.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="smart-city" className="label-field">
              City
            </label>
            <input
              id="smart-city"
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g. Meerut"
              className="input-field"
            />
          </div>

          <div>
            <label htmlFor="smart-area" className="label-field">
              Area (Optional)
            </label>
            <input
              id="smart-area"
              type="text"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder="e.g. Shastri Nagar"
              className="input-field"
            />
          </div>
        </div>

        {/* Results */}
        <div className="mt-6">
          {role === 'requester' ? (
            donorMatches.length === 0 ? (
              <EmptyState
                compact
                icon={<Sparkles className="h-5 w-5" />}
                title="No potential donor matches found"
                description={
                  isBackendConfigured
                    ? 'No registered donor profiles currently match your filter criteria.'
                    : 'No fabricated recommendations are shown. Connect AWS Amplify Gen 2 & DynamoDB to surface real potential matches.'
                }
              />
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {donorMatches.map(({ donor }) => (
                  <article
                    key={donor.id}
                    className="rounded-2xl border border-slate-200/85 bg-white p-5 shadow-soft"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="rounded-xl bg-rosewash px-3 py-1.5 text-base font-extrabold text-crimson">
                        {formatBloodGroup(donor.bloodGroup)}
                      </span>
                      <span className="rounded-full bg-cream px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-navy-muted">
                        Potential Match
                      </span>
                    </div>
                    <h3 className="mt-3 text-sm font-extrabold text-navy">
                      {donor.area}, {donor.city}
                    </h3>
                    <p className="mt-1 text-xs text-navy-muted">
                      Availability:{' '}
                      <strong className={donor.isAvailable ? 'text-emerald-700' : 'text-slate-600'}>
                        {donor.isAvailable ? 'Available' : 'Paused'}
                      </strong>
                    </p>
                    <p className="mt-1 text-[11px] text-navy-muted">{donor.eligibilityStatus}</p>
                  </article>
                ))}
              </div>
            )
          ) : requestMatches.length === 0 ? (
            <EmptyState
              compact
              icon={<Sparkles className="h-5 w-5" />}
              title="No matching active blood requests"
              description={
                isBackendConfigured
                  ? 'There are currently no active blood requests matching your selected blood group or location.'
                  : 'No fabricated recommendations are shown. Connect AWS Amplify Gen 2 & DynamoDB to surface live active requests.'
              }
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {requestMatches.map(({ request }) => (
                <article
                  key={request.id}
                  className="rounded-2xl border border-slate-200/85 bg-white p-5 shadow-soft"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded-xl bg-crimson px-3 py-1.5 text-base font-extrabold text-white">
                      {formatBloodGroup(request.bloodGroup)}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase ${
                        URGENCY_META[request.urgency].badgeClass
                      }`}
                    >
                      {URGENCY_META[request.urgency].label}
                    </span>
                  </div>
                  <h3 className="mt-3 text-sm font-extrabold text-navy">
                    {request.area}, {request.city}
                  </h3>
                  <p className="mt-1 text-xs text-navy-muted">
                    Status: <strong className="text-navy">{REQUEST_STATUS_META[request.status].label}</strong>
                  </p>
                  <p className="mt-1 text-[11px] font-semibold text-crimson">
                    Potential Match · Private contact hidden
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-crimson/15 bg-white p-4 text-xs leading-relaxed text-navy-muted shadow-soft">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
          <p>
            <strong className="font-semibold text-navy">Matching Disclaimer:</strong> Rule-based
            suggestions indicate <strong>potential matches only</strong>. BloodLink does not verify
            medical compatibility or donor eligibility. Final screening, typing, and cross-matching
            must be confirmed by qualified medical professionals or licensed blood banks.
          </p>
        </div>
      </div>
    </section>
  );
}
