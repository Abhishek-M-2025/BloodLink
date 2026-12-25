import { useCallback, useEffect, useState } from 'react';
import {
  buildEmptySnapshot,
  fetchLivePlatformSnapshot,
  listBloodRequests,
  searchDonors,
} from '../services/bloodlinkService';
import type {
  BloodRequestRecord,
  DonorMatchResult,
  DonorSearchFilters,
  LivePlatformSnapshot,
  RequestSearchFilters,
} from '../types/bloodlink';

export function useLivePlatformSnapshot() {
  const [snapshot, setSnapshot] = useState<LivePlatformSnapshot>(() => buildEmptySnapshot());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isBackendConfigured, setIsBackendConfigured] = useState(false);
  const [lastCheckedAt, setLastCheckedAt] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await fetchLivePlatformSnapshot();
    setIsBackendConfigured(result.isBackendConfigured);
    setLastCheckedAt(
      new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }),
    );
    if (result.error) {
      setError(result.error);
      setSnapshot(buildEmptySnapshot());
    } else if (result.data) {
      setSnapshot(result.data);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return { snapshot, loading, error, isBackendConfigured, lastCheckedAt, refetch: load };
}

export function useImpactStats() {
  const { snapshot, loading, error, isBackendConfigured, refetch } = useLivePlatformSnapshot();
  return { stats: snapshot.stats, loading, error, isBackendConfigured, refetch };
}

export function useDonorSearch(initialFilters: DonorSearchFilters) {
  const [filters, setFilters] = useState<DonorSearchFilters>(initialFilters);
  const [results, setResults] = useState<DonorMatchResult>({
    exactAreaMatches: [],
    otherCityMatches: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isBackendConfigured, setIsBackendConfigured] = useState(false);

  const executeSearch = useCallback(async (activeFilters: DonorSearchFilters) => {
    setLoading(true);
    setError(null);
    const result = await searchDonors(activeFilters);
    setIsBackendConfigured(result.isBackendConfigured);
    if (result.error) {
      setError(result.error);
      setResults({ exactAreaMatches: [], otherCityMatches: [] });
    } else if (result.data) {
      setResults(result.data);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void executeSearch(filters);
  }, [executeSearch, filters]);

  return {
    filters,
    setFilters,
    results,
    loading,
    error,
    isBackendConfigured,
    refetch: () => executeSearch(filters),
  };
}

export function useBloodRequests(initialFilters: RequestSearchFilters) {
  const [filters, setFilters] = useState<RequestSearchFilters>(initialFilters);
  const [requests, setRequests] = useState<BloodRequestRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isBackendConfigured, setIsBackendConfigured] = useState(false);

  const executeLoad = useCallback(async (activeFilters: RequestSearchFilters) => {
    setLoading(true);
    setError(null);
    const result = await listBloodRequests(activeFilters);
    setIsBackendConfigured(result.isBackendConfigured);
    if (result.error) {
      setError(result.error);
      setRequests([]);
    } else if (result.data) {
      setRequests(result.data);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void executeLoad(filters);
  }, [executeLoad, filters]);

  return {
    filters,
    setFilters,
    requests,
    loading,
    error,
    isBackendConfigured,
    refetch: () => executeLoad(filters),
  };
}
