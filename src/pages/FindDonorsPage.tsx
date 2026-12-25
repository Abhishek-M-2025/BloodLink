import { Link, useSearchParams } from 'react-router-dom';
import { HeartHandshake, MapPin, Search } from 'lucide-react';
import { DemoModeBanner } from '../components/DemoModeBanner';
import { DonorCard } from '../components/DonorCard';
import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { LoadingState } from '../components/LoadingState';
import { DonorSearchFiltersBar } from '../components/SearchFilters';
import { useDonorSearch } from '../hooks/useBloodLinkData';
import { deleteDonor, toggleDonorAvailability } from '../services/bloodlinkService';
import type { BloodGroupCode, DonorSearchFilters } from '../types/bloodlink';

const VALID_GROUPS = new Set<BloodGroupCode>([
  'A_POS',
  'A_NEG',
  'B_POS',
  'B_NEG',
  'AB_POS',
  'AB_NEG',
  'O_POS',
  'O_NEG',
]);

const INITIAL_FILTERS: DonorSearchFilters = {
  bloodGroup: '',
  city: '',
  area: '',
  availableOnly: false,
  includeOtherAreasInCity: true,
};

export function FindDonorsPage() {
  const [searchParams] = useSearchParams();
  const groupParam = searchParams.get('group') as BloodGroupCode | null;
  const cityParam = searchParams.get('city') ?? '';
  const areaParam = searchParams.get('area') ?? '';

  const initialFromUrl: DonorSearchFilters = {
    bloodGroup: groupParam && VALID_GROUPS.has(groupParam) ? groupParam : '',
    city: cityParam,
    area: areaParam,
    availableOnly: false,
    includeOtherAreasInCity: true,
  };

  const { filters, setFilters, results, loading, error, refetch } = useDonorSearch(initialFromUrl);

  const hasExact = results.exactAreaMatches.length > 0;
  const hasOtherCity = results.otherCityMatches.length > 0;
  const hasAreaFilter = Boolean(filters.area.trim());

  async function handleToggle(id: string) {
    await toggleDonorAvailability(id);
    refetch();
  }

  async function handleDelete(id: string) {
    if (!window.confirm('Delete this donor from local storage?')) return;
    await deleteDonor(id);
    refetch();
  }

  return (
    <div className="bg-cream py-10 sm:py-14">
      <div className="container-app space-y-8">
        <div className="max-w-3xl">
          <span className="eyebrow">
            <MapPin className="h-3.5 w-3.5" />
            <span>City + Area Matching</span>
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Find Blood Donors
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-navy-muted sm:text-base">
            Search clearly labeled sample and user-added donors stored locally in this browser. You
            can toggle availability, remove entries, or register new demo donors.
          </p>
        </div>

        <DemoModeBanner />

        <DonorSearchFiltersBar
          filters={filters}
          onChange={setFilters}
          onReset={() => setFilters(INITIAL_FILTERS)}
        />

        {loading ? (
          <LoadingState label="Searching local donor records…" />
        ) : error ? (
          <ErrorState title="Could not search donors" message={error} onRetry={refetch} />
        ) : !hasExact && !hasOtherCity ? (
          <EmptyState
            icon={<Search className="h-5 w-5" />}
            title="No donors match these filters"
            description="Try widening your city or area search, turning off 'Available donors only', or registering a new demo donor."
            action={
              <div className="flex flex-wrap justify-center gap-3">
                <Link to="/donate" className="btn-primary">
                  <HeartHandshake className="h-4 w-4" />
                  <span>Register a Donor</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setFilters(INITIAL_FILTERS)}
                  className="btn-secondary"
                >
                  Clear Filters
                </button>
              </div>
            }
          />
        ) : (
          <div className="space-y-10">
            {hasExact && (
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-lg font-extrabold text-navy">
                    {hasAreaFilter ? `Matching Donors in "${filters.area.trim()}"` : 'Matching Donors'}
                  </h2>
                  <span className="rounded-full bg-rosewash px-3 py-1 text-xs font-bold text-crimson tabular-nums">
                    {results.exactAreaMatches.length}{' '}
                    {results.exactAreaMatches.length === 1 ? 'Match' : 'Matches'}
                  </span>
                </div>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {results.exactAreaMatches.map((donor) => (
                    <DonorCard
                      key={donor.id}
                      donor={donor}
                      matchType={hasAreaFilter ? 'exact-area' : undefined}
                      onToggleAvailability={handleToggle}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              </div>
            )}

            {hasOtherCity && (
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-lg font-extrabold text-navy">
                    Other Areas in {filters.city.trim()}
                  </h2>
                  <span className="rounded-full bg-iceblue px-3 py-1 text-xs font-bold text-navy tabular-nums">
                    {results.otherCityMatches.length}{' '}
                    {results.otherCityMatches.length === 1 ? 'Match' : 'Matches'}
                  </span>
                </div>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {results.otherCityMatches.map((donor) => (
                    <DonorCard
                      key={donor.id}
                      donor={donor}
                      matchType="same-city"
                      onToggleAvailability={handleToggle}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
