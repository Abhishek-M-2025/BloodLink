import { RotateCcw, Search } from 'lucide-react';
import type {
  BloodGroupCode,
  DonorSearchFilters,
  RequestSearchFilters,
  RequestStatus,
  RequestUrgency,
} from '../types/bloodlink';
import { REQUEST_STATUS_STEPS } from '../utils/bloodGroups';
import { BloodGroupSelector } from './BloodGroupSelector';

interface DonorSearchFiltersProps {
  filters: DonorSearchFilters;
  onChange: (next: DonorSearchFilters) => void;
  onReset: () => void;
}

export function DonorSearchFiltersBar({
  filters,
  onChange,
  onReset,
}: DonorSearchFiltersProps) {
  return (
    <div className="card-surface p-5 sm:p-6">
      <BloodGroupSelector
        allowAll
        size="sm"
        label="Blood Group"
        value={filters.bloodGroup}
        idPrefix="donor-filter"
        onChange={(bloodGroup: BloodGroupCode | '') => onChange({ ...filters, bloodGroup })}
      />

      <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <label htmlFor="donor-search-city" className="label-field">
            City
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="donor-search-city"
              type="text"
              value={filters.city}
              onChange={(e) => onChange({ ...filters, city: e.target.value })}
              placeholder="e.g. Meerut"
              className="input-field pl-10"
            />
          </div>
        </div>

        <div className="lg:col-span-4">
          <label htmlFor="donor-search-area" className="label-field">
            Area / Locality
          </label>
          <input
            id="donor-search-area"
            type="text"
            value={filters.area}
            onChange={(e) => onChange({ ...filters, area: e.target.value })}
            placeholder="e.g. Shastri Nagar"
            className="input-field"
          />
        </div>

        <div className="flex flex-col justify-end gap-2 lg:col-span-4">
          <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-surface-subtle px-3.5 py-2.5 text-xs font-semibold text-navy">
            <input
              type="checkbox"
              checked={filters.availableOnly}
              onChange={(e) => onChange({ ...filters, availableOnly: e.target.checked })}
              className="h-4 w-4 rounded border-slate-300 text-crimson focus:ring-crimson"
            />
            <span>Available donors only</span>
          </label>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-navy-muted">
          <input
            type="checkbox"
            checked={filters.includeOtherAreasInCity}
            onChange={(e) =>
              onChange({ ...filters, includeOtherAreasInCity: e.target.checked })
            }
            className="h-3.5 w-3.5 rounded border-slate-300 text-crimson focus:ring-crimson"
          />
          <span>Also show matching donors from other areas in the same city</span>
        </label>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-navy-muted transition hover:text-crimson sm:self-auto"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset filters</span>
        </button>
      </div>
    </div>
  );
}

interface RequestSearchFiltersProps {
  filters: RequestSearchFilters;
  onChange: (next: RequestSearchFilters) => void;
  onReset: () => void;
}

export function RequestSearchFiltersBar({
  filters,
  onChange,
  onReset,
}: RequestSearchFiltersProps) {
  return (
    <div className="card-surface p-5 sm:p-6">
      <BloodGroupSelector
        allowAll
        size="sm"
        label="Required Blood Group"
        value={filters.bloodGroup}
        idPrefix="req-filter"
        onChange={(bloodGroup: BloodGroupCode | '') => onChange({ ...filters, bloodGroup })}
      />

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label htmlFor="req-search-city" className="label-field">
            City
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="req-search-city"
              type="text"
              value={filters.city}
              onChange={(e) => onChange({ ...filters, city: e.target.value })}
              placeholder="Filter by city"
              className="input-field pl-10"
            />
          </div>
        </div>

        <div>
          <label htmlFor="req-search-area" className="label-field">
            Area
          </label>
          <input
            id="req-search-area"
            type="text"
            value={filters.area}
            onChange={(e) => onChange({ ...filters, area: e.target.value })}
            placeholder="Filter by area"
            className="input-field"
          />
        </div>

        <div>
          <label htmlFor="req-search-urgency" className="label-field">
            Urgency
          </label>
          <select
            id="req-search-urgency"
            value={filters.urgency}
            onChange={(e) =>
              onChange({ ...filters, urgency: e.target.value as RequestUrgency | '' })
            }
            className="input-field"
          >
            <option value="">All urgencies</option>
            <option value="CRITICAL">Critical</option>
            <option value="URGENT">Urgent</option>
            <option value="STANDARD">Standard</option>
          </select>
        </div>

        <div>
          <label htmlFor="req-search-status" className="label-field">
            Status
          </label>
          <select
            id="req-search-status"
            value={filters.status}
            onChange={(e) =>
              onChange({ ...filters, status: e.target.value as RequestStatus | '' })
            }
            className="input-field"
          >
            <option value="">All statuses</option>
            {REQUEST_STATUS_STEPS.map((step) => (
              <option key={step.status} value={step.status}>
                {step.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4 flex justify-end border-t border-slate-100 pt-3">
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-muted transition hover:text-crimson"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset filters</span>
        </button>
      </div>
    </div>
  );
}
