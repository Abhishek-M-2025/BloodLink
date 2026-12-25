import {
  createBloodRequestLocal,
  deleteBloodRequestLocal,
  deleteDonorLocal,
  getRequestByTrackingCodeLocal,
  getSnapshot,
  listBloodRequestsLocal,
  registerDonorLocal,
  resetDemoData,
  searchDonorsLocal,
  toggleDonorAvailabilityLocal,
  updateRequestStatusLocal,
} from './localStore';
import type {
  BloodRequestInput,
  BloodRequestRecord,
  BloodRequestSubmissionResult,
  DonorMatchResult,
  DonorPublicRecord,
  DonorRegistrationInput,
  DonorSearchFilters,
  ImpactStatistics,
  LivePlatformSnapshot,
  RequestSearchFilters,
  RequestStatus,
  RequestStatusEventRecord,
  ServiceResult,
} from '../types/bloodlink';

export async function fetchLivePlatformSnapshot(): Promise<ServiceResult<LivePlatformSnapshot>> {
  return getSnapshot();
}

export async function fetchImpactStatistics(): Promise<ServiceResult<ImpactStatistics>> {
  const res = getSnapshot();
  if (res.error || !res.data) {
    return { data: null, error: res.error ?? 'Failed to load statistics.' };
  }
  return { data: res.data.stats, error: null };
}

export async function registerDonor(
  input: DonorRegistrationInput,
): Promise<ServiceResult<DonorPublicRecord>> {
  return registerDonorLocal(input);
}

export async function toggleDonorAvailability(
  id: string,
): Promise<ServiceResult<DonorPublicRecord>> {
  return toggleDonorAvailabilityLocal(id);
}

export async function deleteDonor(id: string): Promise<ServiceResult<boolean>> {
  return deleteDonorLocal(id);
}

export async function searchDonors(
  filters: DonorSearchFilters,
): Promise<ServiceResult<DonorMatchResult>> {
  return searchDonorsLocal(filters);
}

export async function createBloodRequest(
  input: BloodRequestInput,
): Promise<ServiceResult<BloodRequestSubmissionResult>> {
  return createBloodRequestLocal(input);
}

export async function listBloodRequests(
  filters: RequestSearchFilters,
): Promise<ServiceResult<BloodRequestRecord[]>> {
  return listBloodRequestsLocal(filters);
}

export async function getRequestByTrackingCode(trackingCode: string): Promise<
  ServiceResult<{
    request: BloodRequestRecord;
    events: RequestStatusEventRecord[];
  } | null>
> {
  return getRequestByTrackingCodeLocal(trackingCode);
}

export async function updateBloodRequestStatus(params: {
  id: string;
  nextStatus: RequestStatus;
  note?: string;
  updatedByLabel?: string;
}): Promise<ServiceResult<BloodRequestRecord>> {
  return updateRequestStatusLocal(params);
}

export async function deleteBloodRequest(id: string): Promise<ServiceResult<boolean>> {
  return deleteBloodRequestLocal(id);
}

export function resetAllDemoData(): void {
  resetDemoData();
}
