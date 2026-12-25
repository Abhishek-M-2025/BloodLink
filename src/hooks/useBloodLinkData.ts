import { useCallback, useEffect, useState } from 'react';
import {
  getSnapshot,
  listBloodRequestsLocal,
  searchDonorsLocal,
  STORAGE_KEY,
  STORE_UPDATED_EVENT,
} from '../services/localStore';
import type {
  BloodRequestRecord,
  DonorMatchResult,
  DonorSearchFilters,
  LivePlatformSnapshot,
  RequestSearchFilters,
} from '../types/bloodlink';

function subscribeToStoreChanges(callback: () => void): () => void {
  const handleLocal = () => callback();
  const handleStorage = (e: StorageEvent) => {
    if (!e.key || e.key === STORAGE_KEY) callback();
  };

  window.addEventListener(STORE_UPDATED_EVENT, handleLocal);
  window.addEventListener('storage', handleStorage);
  return () => {
    window.removeEventListener(STORE_UPDATED_EVENT, handleLocal);
    window.removeEventListener('storage', handleStorage);
  };
}

export function useLivePlatformSnapshot() {
  const [snapshot, setSnapshot] = useState<LivePlatformSnapshot>(() => getSnapshot().data!);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastCheckedAt, setLastCheckedAt] = useState<string>(() =>
    new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }),
  );

  const load = useCallback(() => {
    setLoading(true);
    setError(null);
    const result = getSnapshot();
    if (result.error || !result.data) {
      setError(result.error ?? 'Failed to read local storage data.');
    } else {
      setSnapshot(result.data);
    }
    setLastCheckedAt(
      new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }),
    );
    setLoading(false);
  }, []);

  useEffect(() => {
    return subscribeToStoreChanges(load);
  }, [load]);

  return {
    snapshot,
    loading,
    error,
    lastCheckedAt,
    refetch: load,
  };
}

export function useDonorSearch(initialFilters: DonorSearchFilters) {
  const [filters, setFilters] = useState<DonorSearchFilters>(initialFilters);
  const [results, setResults] = useState<DonorMatchResult>(
    () => searchDonorsLocal(initialFilters).data!,
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const executeSearch = useCallback((activeFilters: DonorSearchFilters) => {
    setLoading(true);
    setError(null);
    const result = searchDonorsLocal(activeFilters);
    if (result.error || !result.data) {
      setError(result.error ?? 'Failed to search local donor records.');
      setResults({ exactAreaMatches: [], otherCityMatches: [] });
    } else {
      setResults(result.data);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    executeSearch(filters);
  }, [executeSearch, filters]);

  useEffect(() => {
    return subscribeToStoreChanges(() => executeSearch(filters));
  }, [executeSearch, filters]);

  return {
    filters,
    setFilters,
    results,
    loading,
    error,
    refetch: () => executeSearch(filters),
  };
}

export function useBloodRequests(initialFilters: RequestSearchFilters) {
  const [filters, setFilters] = useState<RequestSearchFilters>(initialFilters);
  const [requests, setRequests] = useState<BloodRequestRecord[]>(
    () => listBloodRequestsLocal(initialFilters).data!,
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const executeLoad = useCallback((activeFilters: RequestSearchFilters) => {
    setLoading(true);
    setError(null);
    const result = listBloodRequestsLocal(activeFilters);
    if (result.error || !result.data) {
      setError(result.error ?? 'Failed to load local blood requests.');
      setRequests([]);
    } else {
      setRequests(result.data);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    executeLoad(filters);
  }, [executeLoad, filters]);

  useEffect(() => {
    return subscribeToStoreChanges(() => executeLoad(filters));
  }, [executeLoad, filters]);

  return {
    filters,
    setFilters,
    requests,
    loading,
    error,
    refetch: () => executeLoad(filters),
  };
}
