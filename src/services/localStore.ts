import { createDefaultDemoState, DEMO_STORE_VERSION } from '../data/demoData';
import type {
  BloodGroupCode,
  BloodGroupCountItem,
  BloodLinkStoreState,
  BloodRequestInput,
  BloodRequestRecord,
  BloodRequestSubmissionResult,
  CityDonorAggregate,
  DonorMatchResult,
  DonorPublicRecord,
  DonorRegistrationInput,
  DonorSearchFilters,
  ImpactStatistics,
  LivePlatformSnapshot,
  RequestLocationAggregate,
  RequestSearchFilters,
  RequestStatus,
  RequestStatusCountItem,
  RequestStatusEventRecord,
  RequestUrgency,
  ServiceResult,
} from '../types/bloodlink';
import { BLOOD_GROUPS, REQUEST_STATUS_META } from '../utils/bloodGroups';
import { resolveCityCentroid } from '../utils/cityCoordinates';
import {
  deriveEligibilityWindow,
  generateTrackingCode,
  normalizeLocation,
  toPublicDisplayName,
  toYearMonth,
} from '../utils/formatting';

export const STORAGE_KEY = 'bloodlink_demo_state_v1';
export const STORE_UPDATED_EVENT = 'bloodlink-store-updated';

const URGENCY_RANK: Record<RequestUrgency, number> = {
  CRITICAL: 0,
  URGENT: 1,
  STANDARD: 2,
};

function generateId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function isStorageAvailable(): boolean {
  try {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  } catch {
    return false;
  }
}

function safeParseState(raw: string | null): BloodLinkStoreState | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<BloodLinkStoreState>;
    if (
      parsed &&
      typeof parsed === 'object' &&
      parsed.version === DEMO_STORE_VERSION &&
      Array.isArray(parsed.donors) &&
      Array.isArray(parsed.requests) &&
      Array.isArray(parsed.events)
    ) {
      return {
        version: DEMO_STORE_VERSION,
        donors: parsed.donors,
        requests: parsed.requests,
        events: parsed.events,
      };
    }
    return null;
  } catch {
    return null;
  }
}

let inMemoryFallback: BloodLinkStoreState | null = null;

function notifyUpdated(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(STORE_UPDATED_EVENT));
  }
}

function writeState(state: BloodLinkStoreState): void {
  inMemoryFallback = state;
  if (isStorageAvailable()) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage quota exceeded or restricted mode; keep in-memory copy alive.
    }
  }
  notifyUpdated();
}

export function readState(): BloodLinkStoreState {
  if (isStorageAvailable()) {
    try {
      const existing = safeParseState(window.localStorage.getItem(STORAGE_KEY));
      if (existing) {
        inMemoryFallback = existing;
        return existing;
      }
      const seeded = createDefaultDemoState();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
      inMemoryFallback = seeded;
      return seeded;
    } catch {
      // Fall through to in-memory seed
    }
  }

  if (!inMemoryFallback) {
    inMemoryFallback = createDefaultDemoState();
  }
  return inMemoryFallback;
}

export function resetDemoData(): BloodLinkStoreState {
  const seeded = createDefaultDemoState();
  writeState(seeded);
  return seeded;
}

function sortRequestsByUrgency(list: BloodRequestRecord[]): BloodRequestRecord[] {
  return [...list].sort((a, b) => {
    const aClosed = a.status === 'FULFILLED' || a.status === 'CANCELLED';
    const bClosed = b.status === 'FULFILLED' || b.status === 'CANCELLED';
    if (aClosed && !bClosed) return 1;
    if (!aClosed && bClosed) return -1;
    if (URGENCY_RANK[a.urgency] !== URGENCY_RANK[b.urgency]) {
      return URGENCY_RANK[a.urgency] - URGENCY_RANK[b.urgency];
    }
    return b.statusUpdatedAt.localeCompare(a.statusUpdatedAt);
  });
}

export function buildSnapshot(state: BloodLinkStoreState): LivePlatformSnapshot {
  const consentedDonors = state.donors.filter((d) => d.consentToReceiveRequests);
  const availableDonors = consentedDonors.filter((d) => d.isAvailable);
  const fulfilledRequests = state.requests.filter((r) => r.status === 'FULFILLED');
  const activeRequests = state.requests.filter(
    (r) => r.status === 'PENDING' || r.status === 'ACCEPTED',
  );

  const uniqueBloodGroups = new Set<BloodGroupCode>(availableDonors.map((d) => d.bloodGroup));
  const uniqueCities = new Set<string>();
  for (const d of consentedDonors) {
    if (d.cityNormalized) uniqueCities.add(d.cityNormalized);
  }
  for (const r of state.requests) {
    if (r.cityNormalized) uniqueCities.add(r.cityNormalized);
  }

  const stats: ImpactStatistics = {
    registeredDonors: consentedDonors.length,
    availableDonors: availableDonors.length,
    activeRequests: activeRequests.length,
    totalRequests: state.requests.length,
    fulfilledRequests: fulfilledRequests.length,
    availableBloodGroups: uniqueBloodGroups.size,
    citiesCovered: uniqueCities.size,
  };

  const groupMap = new Map<BloodGroupCode, number>();
  for (const g of BLOOD_GROUPS) groupMap.set(g.code, 0);
  for (const d of consentedDonors) {
    groupMap.set(d.bloodGroup, (groupMap.get(d.bloodGroup) ?? 0) + 1);
  }
  const bloodGroupCounts: BloodGroupCountItem[] = BLOOD_GROUPS.map((g) => ({
    code: g.code,
    label: g.shortLabel,
    donors: groupMap.get(g.code) ?? 0,
  }));

  const statusMap = new Map<RequestStatus, number>([
    ['PENDING', 0],
    ['ACCEPTED', 0],
    ['FULFILLED', 0],
    ['CANCELLED', 0],
  ]);
  for (const r of state.requests) {
    statusMap.set(r.status, (statusMap.get(r.status) ?? 0) + 1);
  }
  const requestStatusCounts: RequestStatusCountItem[] = (
    ['PENDING', 'ACCEPTED', 'FULFILLED', 'CANCELLED'] as RequestStatus[]
  ).map((status) => ({
    status,
    label: REQUEST_STATUS_META[status].label,
    count: statusMap.get(status) ?? 0,
    color: REQUEST_STATUS_META[status].color,
  }));

  const cityMap = new Map<string, CityDonorAggregate & { groupSet: Set<BloodGroupCode> }>();
  for (const d of consentedDonors) {
    const existing = cityMap.get(d.cityNormalized);
    if (existing) {
      existing.donorCount += 1;
      if (d.isAvailable) existing.availableCount += 1;
      existing.groupSet.add(d.bloodGroup);
    } else {
      const centroid = resolveCityCentroid(d.city);
      cityMap.set(d.cityNormalized, {
        city: d.city,
        cityNormalized: d.cityNormalized,
        donorCount: 1,
        availableCount: d.isAvailable ? 1 : 0,
        bloodGroups: [],
        groupSet: new Set([d.bloodGroup]),
        lat: centroid?.lat ?? null,
        lng: centroid?.lng ?? null,
      });
    }
  }
  const donorCityAggregates: CityDonorAggregate[] = Array.from(cityMap.values())
    .map(({ groupSet, ...rest }) => ({ ...rest, bloodGroups: Array.from(groupSet) }))
    .sort((a, b) => b.donorCount - a.donorCount);

  const reqLocMap = new Map<string, RequestLocationAggregate>();
  for (const r of activeRequests) {
    const key = `${r.cityNormalized}::${r.areaNormalized}`;
    const existing = reqLocMap.get(key);
    if (existing) {
      existing.requests.push(r);
    } else {
      const centroid = resolveCityCentroid(r.city);
      reqLocMap.set(key, {
        key,
        city: r.city,
        cityNormalized: r.cityNormalized,
        area: r.area,
        lat: centroid?.lat ?? null,
        lng: centroid?.lng ?? null,
        requests: [r],
      });
    }
  }
  const requestLocationAggregates: RequestLocationAggregate[] = Array.from(reqLocMap.values()).map(
    (item) => ({
      ...item,
      requests: sortRequestsByUrgency(item.requests),
    }),
  );

  return {
    donors: consentedDonors,
    requests: sortRequestsByUrgency(state.requests),
    stats,
    bloodGroupCounts,
    requestStatusCounts,
    donorCityAggregates,
    requestLocationAggregates,
  };
}

export function getSnapshot(): ServiceResult<LivePlatformSnapshot> {
  return { data: buildSnapshot(readState()), error: null };
}

export function registerDonorLocal(
  input: DonorRegistrationInput,
): ServiceResult<DonorPublicRecord> {
  if (!input.bloodGroup) {
    return { data: null, error: 'Blood group is required.' };
  }

  const state = readState();
  const normalizedPhone = input.mobileNumber.replace(/\D/g, '');
  const duplicate = state.donors.find(
    (d) =>
      d.demoContact?.mobileNumber.replace(/\D/g, '') === normalizedPhone &&
      d.bloodGroup === input.bloodGroup,
  );
  if (duplicate) {
    return {
      data: null,
      error: 'A donor with this mobile number and blood group is already registered in local storage.',
    };
  }

  const nowIso = new Date().toISOString();
  const cityTrimmed = input.city.trim();
  const areaTrimmed = input.area.trim();
  const donor: DonorPublicRecord = {
    id: generateId('donor'),
    displayName: toPublicDisplayName(input.fullName),
    fullName: input.fullName.trim(),
    bloodGroup: input.bloodGroup,
    city: cityTrimmed,
    cityNormalized: normalizeLocation(cityTrimmed),
    area: areaTrimmed,
    areaNormalized: normalizeLocation(areaTrimmed),
    isAvailable: input.isAvailable,
    lastDonationDate: input.lastDonationDate || undefined,
    lastDonationMonth: toYearMonth(input.lastDonationDate),
    eligibilityStatus: deriveEligibilityWindow(input.lastDonationDate),
    consentToReceiveRequests: input.consentToReceiveRequests,
    demoContact: {
      mobileNumber: input.mobileNumber.trim(),
      email: input.email.trim() || undefined,
    },
    registeredAt: nowIso,
    isDemo: false,
  };

  writeState({
    ...state,
    donors: [donor, ...state.donors],
  });

  return { data: donor, error: null };
}

export function toggleDonorAvailabilityLocal(id: string): ServiceResult<DonorPublicRecord> {
  const state = readState();
  const target = state.donors.find((d) => d.id === id);
  if (!target) {
    return { data: null, error: 'Donor record not found.' };
  }

  const updated: DonorPublicRecord = { ...target, isAvailable: !target.isAvailable };
  writeState({
    ...state,
    donors: state.donors.map((d) => (d.id === id ? updated : d)),
  });
  return { data: updated, error: null };
}

export function deleteDonorLocal(id: string): ServiceResult<boolean> {
  const state = readState();
  const next = state.donors.filter((d) => d.id !== id);
  if (next.length === state.donors.length) {
    return { data: false, error: 'Donor record not found.' };
  }
  writeState({ ...state, donors: next });
  return { data: true, error: null };
}

export function searchDonorsLocal(filters: DonorSearchFilters): ServiceResult<DonorMatchResult> {
  const state = readState();
  const cityNorm = normalizeLocation(filters.city);
  const areaNorm = normalizeLocation(filters.area);

  const base = state.donors.filter((donor) => {
    if (!donor.consentToReceiveRequests) return false;
    if (filters.bloodGroup && donor.bloodGroup !== filters.bloodGroup) return false;
    if (filters.availableOnly && !donor.isAvailable) return false;
    if (cityNorm && !donor.cityNormalized.includes(cityNorm)) return false;
    return true;
  });

  if (!areaNorm) {
    const sorted = [...base].sort((a, b) => {
      if (a.isAvailable !== b.isAvailable) return a.isAvailable ? -1 : 1;
      return b.registeredAt.localeCompare(a.registeredAt);
    });
    return { data: { exactAreaMatches: sorted, otherCityMatches: [] }, error: null };
  }

  const exactAreaMatches: DonorPublicRecord[] = [];
  const otherCityMatches: DonorPublicRecord[] = [];

  for (const donor of base) {
    if (donor.areaNormalized.includes(areaNorm)) {
      exactAreaMatches.push(donor);
    } else if (filters.includeOtherAreasInCity && cityNorm) {
      otherCityMatches.push(donor);
    }
  }

  return { data: { exactAreaMatches, otherCityMatches }, error: null };
}

export function createBloodRequestLocal(
  input: BloodRequestInput,
): ServiceResult<BloodRequestSubmissionResult> {
  if (!input.bloodGroup) {
    return { data: null, error: 'Blood group is required.' };
  }

  const state = readState();
  const cityTrimmed = input.city.trim();
  const areaTrimmed = input.area.trim();
  const hospitalTrimmed = input.hospitalName.trim();
  const cityNorm = normalizeLocation(cityTrimmed);
  const areaNorm = normalizeLocation(areaTrimmed);
  const hospNorm = normalizeLocation(hospitalTrimmed);

  const duplicate = state.requests.find(
    (r) =>
      r.status !== 'CANCELLED' &&
      r.status !== 'FULFILLED' &&
      r.bloodGroup === input.bloodGroup &&
      r.cityNormalized === cityNorm &&
      r.areaNormalized === areaNorm &&
      normalizeLocation(r.hospitalName) === hospNorm &&
      r.requiredDate === input.requiredDate,
  );
  if (duplicate) {
    return {
      data: null,
      error: `A matching active request already exists (${duplicate.trackingCode}).`,
    };
  }

  const nowIso = new Date().toISOString();
  const trackingCode = generateTrackingCode();
  const requestId = generateId('req');
  const displayName = toPublicDisplayName(input.requesterName);

  const request: BloodRequestRecord = {
    id: requestId,
    trackingCode,
    requesterDisplayName: displayName,
    requesterFullName: input.requesterName.trim(),
    bloodGroup: input.bloodGroup,
    unitsRequired: input.unitsRequired,
    city: cityTrimmed,
    cityNormalized: cityNorm,
    area: areaTrimmed,
    areaNormalized: areaNorm,
    hospitalName: hospitalTrimmed,
    urgency: input.urgency,
    requiredDate: input.requiredDate,
    status: 'PENDING',
    statusNote: 'Request submitted and saved locally in this browser.',
    notes: input.notes.trim() || undefined,
    demoContactInfo: input.contactInfo.trim(),
    createdAtIso: nowIso,
    statusUpdatedAt: nowIso,
    isDemo: false,
  };

  const createdEvent: RequestStatusEventRecord = {
    id: generateId('evt'),
    bloodRequestId: requestId,
    trackingCode,
    status: 'PENDING',
    note: 'Emergency request submitted and stored in localStorage.',
    updatedByLabel: displayName,
    occurredAt: nowIso,
  };

  writeState({
    ...state,
    requests: [request, ...state.requests],
    events: [...state.events, createdEvent],
  });

  return { data: { request, trackingCode }, error: null };
}

export function listBloodRequestsLocal(
  filters: RequestSearchFilters,
): ServiceResult<BloodRequestRecord[]> {
  const state = readState();
  const cityNorm = normalizeLocation(filters.city);
  const areaNorm = normalizeLocation(filters.area);

  const filtered = sortRequestsByUrgency(
    state.requests.filter((req) => {
      if (filters.bloodGroup && req.bloodGroup !== filters.bloodGroup) return false;
      if (filters.urgency && req.urgency !== filters.urgency) return false;
      if (filters.status && req.status !== filters.status) return false;
      if (cityNorm && !req.cityNormalized.includes(cityNorm)) return false;
      if (areaNorm && !req.areaNormalized.includes(areaNorm)) return false;
      return true;
    }),
  );

  return { data: filtered, error: null };
}

export function getRequestByTrackingCodeLocal(trackingCode: string): ServiceResult<{
  request: BloodRequestRecord;
  events: RequestStatusEventRecord[];
} | null> {
  const state = readState();
  const code = trackingCode.trim().toUpperCase();
  const match = state.requests.find((r) => r.trackingCode.toUpperCase() === code);
  if (!match) {
    return { data: null, error: null };
  }

  const events = state.events
    .filter((evt) => evt.trackingCode.toUpperCase() === code)
    .sort((a, b) => a.occurredAt.localeCompare(b.occurredAt));

  return { data: { request: match, events }, error: null };
}

export function updateRequestStatusLocal(params: {
  id: string;
  nextStatus: RequestStatus;
  note?: string;
  updatedByLabel?: string;
}): ServiceResult<BloodRequestRecord> {
  const state = readState();
  const target = state.requests.find((r) => r.id === params.id);
  if (!target) {
    return { data: null, error: 'Blood request not found.' };
  }

  const nowIso = new Date().toISOString();
  const statusLabel = REQUEST_STATUS_META[params.nextStatus].label;
  const cleanedNote =
    params.note?.trim() || `Status updated to ${statusLabel} in local Demo Mode.`;

  const updated: BloodRequestRecord = {
    ...target,
    status: params.nextStatus,
    statusNote: cleanedNote,
    statusUpdatedAt: nowIso,
  };

  const event: RequestStatusEventRecord = {
    id: generateId('evt'),
    bloodRequestId: target.id,
    trackingCode: target.trackingCode,
    status: params.nextStatus,
    note: cleanedNote,
    updatedByLabel: params.updatedByLabel?.trim() || 'Local Demo Coordinator',
    occurredAt: nowIso,
  };

  writeState({
    ...state,
    requests: state.requests.map((r) => (r.id === params.id ? updated : r)),
    events: [...state.events, event],
  });

  return { data: updated, error: null };
}

export function deleteBloodRequestLocal(id: string): ServiceResult<boolean> {
  const state = readState();
  const target = state.requests.find((r) => r.id === id);
  if (!target) {
    return { data: false, error: 'Blood request not found.' };
  }

  writeState({
    ...state,
    requests: state.requests.filter((r) => r.id !== id),
    events: state.events.filter((e) => e.bloodRequestId !== id),
  });

  return { data: true, error: null };
}
