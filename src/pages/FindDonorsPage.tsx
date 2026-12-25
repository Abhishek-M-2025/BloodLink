import { Link, useSearchParams } from 'react-router-dom';
import { HeartHandshake, MapPin, Search, ShieldCheck } from 'lucide-react';
import { DonorCard } from '../components/DonorCard';
import { BackendStatusBanner, EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { LoadingState } from '../components/LoadingState';
import { DonorSearchFiltersBar } from '../components/SearchFilters';
import { useDonorSearch } from '../hooks/useBloodLinkData';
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
  availableOnly: true,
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
    availableOnly: true,
    includeOtherAreasInCity: true,
  };

  const { filters, setFilters, results, loading, error, isBackendConfigured, refetch } =
    useDonorSearch(initialFromUrl);

  const hasExact = results.exactAreaMatches.length > 0;
  const hasOtherCity = results.otherCityMatches.length > 0;
  const hasAreaFilter = Boolean(filters.area.trim());

  return (
    <div className="bg-surface-subtle py-10 sm:py-14">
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
            Search voluntary donors by blood group, city, and locality. For example, searching{' '}
            <strong className="text-navy">B+</strong> in{' '}
            <strong className="text-navy">Shastri Nagar, Meerut</strong> prioritizes matching donors
            in that area and optionally surfaces available matches elsewhere in Meerut.
          </p>
        </div>

        <BackendStatusBanner isConnected={isBackendConfigured} />

        <DonorSearchFiltersBar
          filters={filters}
          onChange={setFilters}
          onReset={() => setFilters(INITIAL_FILTERS)}
        />

        {/* Privacy reminder */}
        <div className="flex items-start gap-2.5 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 text-xs text-navy-muted shadow-soft">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
          <p>
            To protect donor privacy, BloodLink never publishes mobile numbers, email addresses, or
            exact donation dates. Displayed blood groups are self-reported and must be verified by
            licensed medical staff.
          </p>
        </div>

        {loading ? (
          <LoadingState label="Searching donor records in DynamoDB…" />
        ) : error ? (
          <ErrorState title="Could not search donors" message={error} onRetry={refetch} />
        ) : !hasExact && !hasOtherCity ? (
          <EmptyState
            icon={<Search className="h-5 w-5" />}
            title={
              isBackendConfigured
                ? 'No donors match these filters'
                : 'No donor records available yet'
            }
            description={
              isBackendConfigured
                ? 'Try widening your city or area search, turning off "Available donors only", or registering as a voluntary donor.'
                : 'No sample or fake donors are shown. Deploy AWS Amplify Gen 2 & Amazon DynamoDB to load live donor records.'
            }
            action={
              <div className="flex flex-wrap justify-center gap-3">
                <Link to="/donate" className="btn-primary">
                  <HeartHandshake className="h-4 w-4" />
                  <span>Register as a Donor</span>
                </Link>
                <Link to="/blood-requests?action=new" className="btn-secondary">
                  Submit Blood Request
                </Link>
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
                  <span className="rounded-full bg-crimson-soft px-3 py-1 text-xs font-bold text-crimson tabular-nums">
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
                  <span className="rounded-full bg-surface-muted px-3 py-1 text-xs font-bold text-navy-muted tabular-nums">
                    {results.otherCityMatches.length}{' '}
                    {results.otherCityMatches.length === 1 ? 'Match' : 'Matches'}
                  </span>
                </div>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {results.otherCityMatches.map((donor) => (
                    <DonorCard key={donor.id} donor={donor} matchType="same-city" />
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
