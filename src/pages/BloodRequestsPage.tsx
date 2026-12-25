import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { HeartPulse, ListChecks, Route } from 'lucide-react';
import { BloodRequestCard } from '../components/BloodRequestCard';
import { BloodRequestForm } from '../components/BloodRequestForm';
import { BackendStatusBanner, EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { LoadingState } from '../components/LoadingState';
import { RequestTracker } from '../components/RequestTracker';
import { RequestSearchFiltersBar } from '../components/SearchFilters';
import { StatusUpdateModal } from '../components/StatusUpdateModal';
import { useBloodRequests } from '../hooks/useBloodLinkData';
import type { BloodGroupCode, BloodRequestRecord, RequestSearchFilters } from '../types/bloodlink';

type ActiveTab = 'list' | 'new' | 'track';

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

const INITIAL_FILTERS: RequestSearchFilters = {
  bloodGroup: '',
  city: '',
  area: '',
  urgency: '',
  status: '',
};

export function BloodRequestsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const actionParam = searchParams.get('action');
  const codeParam = searchParams.get('code') ?? '';
  const groupParam = searchParams.get('group') as BloodGroupCode | null;
  const urgencyParam = searchParams.get('urgency');
  const cityParam = searchParams.get('city') ?? '';
  const areaParam = searchParams.get('area') ?? '';

  const [tab, setTab] = useState<ActiveTab>(
    actionParam === 'new' ? 'new' : codeParam ? 'track' : 'list',
  );
  const [trackingCode, setTrackingCode] = useState(codeParam);
  const [policyRequest, setPolicyRequest] = useState<BloodRequestRecord | null>(null);

  const initialFromUrl: RequestSearchFilters = {
    bloodGroup: groupParam && VALID_GROUPS.has(groupParam) ? groupParam : '',
    city: cityParam,
    area: areaParam,
    urgency:
      urgencyParam === 'CRITICAL' || urgencyParam === 'URGENT' || urgencyParam === 'STANDARD'
        ? urgencyParam
        : '',
    status: '',
  };

  const { filters, setFilters, requests, loading, error, isBackendConfigured, refetch } =
    useBloodRequests(initialFromUrl);

  useEffect(() => {
    if (actionParam === 'new') {
      setTab('new');
    } else if (codeParam) {
      setTrackingCode(codeParam);
      setTab('track');
    }
  }, [actionParam, codeParam]);

  function switchTab(next: ActiveTab) {
    setTab(next);
    if (next === 'new') {
      setSearchParams({ action: 'new' });
    } else if (next === 'track' && trackingCode) {
      setSearchParams({ code: trackingCode });
    } else {
      setSearchParams({});
    }
  }

  function handleTrackFromCard(code: string) {
    setTrackingCode(code);
    setTab('track');
    setSearchParams({ code });
  }

  return (
    <div className="bg-cream py-10 sm:py-14">
      <div className="container-app space-y-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">
              <HeartPulse className="h-3.5 w-3.5" />
              <span>Emergency Coordination Board</span>
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Blood Requests
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-navy-muted sm:text-base">
              Real blood requests sorted by urgency from Amazon DynamoDB. Submit a new request or
              track an existing tracking code.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Blood requests view"
            className="inline-flex rounded-2xl border border-slate-200 bg-white p-1 shadow-soft"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'list'}
              onClick={() => switchTab('list')}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                tab === 'list' ? 'bg-navy text-white' : 'text-navy-muted hover:text-navy'
              }`}
            >
              <ListChecks className="h-3.5 w-3.5" />
              <span>Active Board</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'new'}
              onClick={() => switchTab('new')}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                tab === 'new'
                  ? 'bg-crimson text-white shadow-crimson'
                  : 'text-navy-muted hover:text-navy'
              }`}
            >
              <HeartPulse className="h-3.5 w-3.5" />
              <span>Request Blood</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'track'}
              onClick={() => switchTab('track')}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                tab === 'track' ? 'bg-navy text-white' : 'text-navy-muted hover:text-navy'
              }`}
            >
              <Route className="h-3.5 w-3.5" />
              <span>Tracker</span>
            </button>
          </div>
        </div>

        <BackendStatusBanner isConnected={isBackendConfigured} />

        {tab === 'list' && (
          <div className="space-y-6">
            <RequestSearchFiltersBar
              filters={filters}
              onChange={setFilters}
              onReset={() => setFilters(INITIAL_FILTERS)}
            />

            {loading ? (
              <LoadingState label="Loading blood requests from DynamoDB…" />
            ) : error ? (
              <ErrorState
                title="Could not load blood requests"
                message={error}
                onRetry={refetch}
              />
            ) : requests.length === 0 ? (
              <EmptyState
                icon={<HeartPulse className="h-5 w-5" />}
                title={
                  isBackendConfigured
                    ? 'No blood requests match your filters'
                    : 'No blood requests available yet'
                }
                description={
                  isBackendConfigured
                    ? 'No live records match your selected filters. Try resetting filters or submitting a new request.'
                    : 'No fabricated or sample requests are displayed. Connect AWS Amplify Gen 2 & Amazon DynamoDB to load real records.'
                }
                action={
                  <button type="button" onClick={() => switchTab('new')} className="btn-primary">
                    <HeartPulse className="h-4 w-4" />
                    <span>Submit Emergency Request</span>
                  </button>
                }
              />
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {requests.map((req) => (
                  <BloodRequestCard
                    key={req.id}
                    request={req}
                    onTrack={handleTrackFromCard}
                    onViewStatusPolicy={(target) => setPolicyRequest(target)}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'new' && (
          <div className="mx-auto max-w-3xl">
            <BloodRequestForm
              isBackendConfigured={isBackendConfigured}
              onSuccess={() => {
                void refetch();
              }}
            />
          </div>
        )}

        {tab === 'track' && (
          <RequestTracker
            embedded
            key={trackingCode}
            initialCode={trackingCode}
            onViewStatusPolicy={(target) => setPolicyRequest(target)}
          />
        )}
      </div>

      <StatusUpdateModal request={policyRequest} onClose={() => setPolicyRequest(null)} />
    </div>
  );
}
