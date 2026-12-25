import { getDataClient, isAmplifyConfigured } from '../config/amplify';
import type {
  BloodGroupCode,
  BloodGroupCountItem,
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
import { BLOOD_GROUPS } from '../utils/bloodGroups';
import { resolveCityCentroid } from '../utils/cityCoordinates';
import {
  deriveEligibilityWindow,
  generateTrackingCode,
  normalizeLocation,
  toPublicDisplayName,
  toYearMonth,
} from '../utils/formatting';

export const NOT_CONNECTED_MESSAGE =
  'Backend not connected. Deploy AWS Amplify Gen 2 and generate amplify_outputs.json to connect Amazon DynamoDB.';

function extractErrorMessage(err: unknown, fallback: string): string {
  if (err instanceof Error && err.message) {
    return err.message;
  }
  if (typeof err === 'object' && err !== null && 'errors' in err) {
    const errors = (err as { errors?: Array<{ message?: string }> }).errors;
    if (Array.isArray(errors) && errors[0]?.message) {
      return errors[0].message;
    }
  }
  return fallback;
}

function mapDonor(item: {
  id: string;
  displayName: string;
  bloodGroup?: string | null;
  city: string;
  cityNormalized: string;
  area: string;
  areaNormalized: string;
  isAvailable: boolean;
  lastDonationMonth?: string | null;
  eligibilityStatus: string;
  consentToReceiveRequests: boolean;
  registeredAt: string;
}): DonorPublicRecord {
  return {
    id: item.id,
    displayName: item.displayName,
    bloodGroup: (item.bloodGroup ?? 'O_POS') as BloodGroupCode,
    city: item.city,
    cityNormalized: item.cityNormalized,
    area: item.area,
    areaNormalized: item.areaNormalized,
    isAvailable: item.isAvailable,
    lastDonationMonth: item.lastDonationMonth,
    eligibilityStatus: item.eligibilityStatus,
    consentToReceiveRequests: item.consentToReceiveRequests,
    registeredAt: item.registeredAt,
  };
}

function mapRequest(item: {
  id: string;
  trackingCode: string;
  requesterDisplayName: string;
  bloodGroup?: string | null;
  unitsRequired: number;
  city: string;
  cityNormalized: string;
  area: string;
  areaNormalized: string;
  hospitalName: string;
  urgency?: string | null;
  requiredDate: string;
  status?: string | null;
  statusNote?: string | null;
  notes?: string | null;
  createdAtIso: string;
  statusUpdatedAt: string;
}): BloodRequestRecord {
  return {
    id: item.id,
    trackingCode: item.trackingCode,
    requesterDisplayName: item.requesterDisplayName,
    bloodGroup: (item.bloodGroup ?? 'O_POS') as BloodGroupCode,
    unitsRequired: item.unitsRequired,
    city: item.city,
    cityNormalized: item.cityNormalized,
    area: item.area,
    areaNormalized: item.areaNormalized,
    hospitalName: item.hospitalName,
    urgency: (item.urgency ?? 'STANDARD') as RequestUrgency,
    requiredDate: item.requiredDate,
    status: (item.status ?? 'PENDING') as RequestStatus,
    statusNote: item.statusNote,
    notes: item.notes,
    createdAtIso: item.createdAtIso,
    statusUpdatedAt: item.statusUpdatedAt,
  };
}

const URGENCY_RANK: Record<RequestUrgency, number> = {
  CRITICAL: 0,
  URGENT: 1,
  STANDARD: 2,
};

function sortRequestsByUrgency(list: BloodRequestRecord[]): BloodRequestRecord[] {
  return [...list].sort((a, b) => {
    if (a.status === 'COMPLETED' && b.status !== 'COMPLETED') return 1;
    if (a.status !== 'COMPLETED' && b.status === 'COMPLETED') return -1;
    if (URGENCY_RANK[a.urgency] !== URGENCY_RANK[b.urgency]) {
      return URGENCY_RANK[a.urgency] - URGENCY_RANK[b.urgency];
    }
    return b.statusUpdatedAt.localeCompare(a.statusUpdatedAt);
  });
}

export function buildEmptySnapshot(): LivePlatformSnapshot {
  return {
    donors: [],
    requests: [],
    stats: {
      registeredDonors: 0,
      availableDonors: 0,
      activeRequests: 0,
      totalRequests: 0,
      completedRequests: 0,
      availableBloodGroups: 0,
      citiesCovered: 0,
    },
    bloodGroupCounts: BLOOD_GROUPS.map((g) => ({
      code: g.code,
      label: g.shortLabel,
      donors: 0,
    })),
    requestStatusCounts: [
      { status: 'PENDING', label: 'Pending', count: 0, color: '#64748B' },
      { status: 'DONOR_FOUND', label: 'Donor Found', count: 0, color: '#C51F36' },
      { status: 'APPOINTMENT_SCHEDULED', label: 'Appointment Scheduled', count: 0, color: '#D97706' },
      { status: 'COMPLETED', label: 'Completed', count: 0, color: '#059669' },
    ],
    donorCityAggregates: [],
    requestLocationAggregates: [],
  };
}

function buildSnapshotFromRecords(
  donors: DonorPublicRecord[],
  requests: BloodRequestRecord[],
): LivePlatformSnapshot {
  const consentedDonors = donors.filter((d) => d.consentToReceiveRequests);
  const availableDonors = consentedDonors.filter((d) => d.isAvailable);
  const completedRequests = requests.filter((r) => r.status === 'COMPLETED');
  const activeRequests = requests.filter((r) => r.status !== 'COMPLETED');

  // Unique blood groups among available consented donors (no double counting)
  const uniqueBloodGroups = new Set<BloodGroupCode>(availableDonors.map((d) => d.bloodGroup));

  // Unique normalized cities across real donor + request records (no double counting)
  const uniqueCities = new Set<string>();
  for (const d of consentedDonors) {
    if (d.cityNormalized) uniqueCities.add(d.cityNormalized);
  }
  for (const r of requests) {
    if (r.cityNormalized) uniqueCities.add(r.cityNormalized);
  }

  const stats: ImpactStatistics = {
    registeredDonors: consentedDonors.length,
    availableDonors: availableDonors.length,
    activeRequests: activeRequests.length,
    totalRequests: requests.length,
    completedRequests: completedRequests.length,
    availableBloodGroups: uniqueBloodGroups.size,
    citiesCovered: uniqueCities.size,
  };

  // Blood group bar chart data (all 8 groups, real counts only)
  const groupCountMap = new Map<BloodGroupCode, number>();
  for (const g of BLOOD_GROUPS) groupCountMap.set(g.code, 0);
  for (const d of consentedDonors) {
    groupCountMap.set(d.bloodGroup, (groupCountMap.get(d.bloodGroup) ?? 0) + 1);
  }
  const bloodGroupCounts: BloodGroupCountItem[] = BLOOD_GROUPS.map((g) => ({
    code: g.code,
    label: g.shortLabel,
    donors: groupCountMap.get(g.code) ?? 0,
  }));

  // Request status donut chart data (4 statuses, real counts only)
  const statusCountMap = new Map<RequestStatus, number>([
    ['PENDING', 0],
    ['DONOR_FOUND', 0],
    ['APPOINTMENT_SCHEDULED', 0],
    ['COMPLETED', 0],
  ]);
  for (const r of requests) {
    statusCountMap.set(r.status, (statusCountMap.get(r.status) ?? 0) + 1);
  }
  const requestStatusCounts: RequestStatusCountItem[] = [
    { status: 'PENDING', label: 'Pending', count: statusCountMap.get('PENDING') ?? 0, color: '#64748B' },
    { status: 'DONOR_FOUND', label: 'Donor Found', count: statusCountMap.get('DONOR_FOUND') ?? 0, color: '#C51F36' },
    {
      status: 'APPOINTMENT_SCHEDULED',
      label: 'Appointment Scheduled',
      count: statusCountMap.get('APPOINTMENT_SCHEDULED') ?? 0,
      color: '#D97706',
    },
    { status: 'COMPLETED', label: 'Completed', count: statusCountMap.get('COMPLETED') ?? 0, color: '#059669' },
  ];

  // Donor city-level aggregation (zero PII, zero individual coordinates)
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
    .map(({ groupSet, ...rest }) => ({
      ...rest,
      bloodGroups: Array.from(groupSet),
    }))
    .sort((a, b) => b.donorCount - a.donorCount);

  // Active request city/area safe aggregation (city-level centroid only, no home addresses)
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
    requests: sortRequestsByUrgency(requests),
    stats,
    bloodGroupCounts,
    requestStatusCounts,
    donorCityAggregates,
    requestLocationAggregates,
  };
}

export async function fetchLivePlatformSnapshot(): Promise<ServiceResult<LivePlatformSnapshot>> {
  const client = getDataClient();
  if (!client || !isAmplifyConfigured) {
    return {
      data: buildEmptySnapshot(),
      error: null,
      isBackendConfigured: false,
    };
  }

  try {
    const [donorsRes, requestsRes] = await Promise.all([
      client.models.DonorProfile.list({ limit: 1000 }),
      client.models.BloodRequest.list({ limit: 1000 }),
    ]);

    if (donorsRes.errors?.length || requestsRes.errors?.length) {
      const msg = donorsRes.errors?.[0]?.message ?? requestsRes.errors?.[0]?.message;
      return {
        data: null,
        error: msg ?? 'Failed to fetch live records from DynamoDB.',
        isBackendConfigured: true,
      };
    }

    const donors = (donorsRes.data ?? []).map(mapDonor);
    const requests = (requestsRes.data ?? []).map(mapRequest);

    return {
      data: buildSnapshotFromRecords(donors, requests),
      error: null,
      isBackendConfigured: true,
    };
  } catch (err) {
    return {
      data: null,
      error: extractErrorMessage(err, 'Unable to reach AWS Amplify Data API.'),
      isBackendConfigured: true,
    };
  }
}

export async function registerDonor(
  input: DonorRegistrationInput,
): Promise<ServiceResult<DonorPublicRecord>> {
  const client = getDataClient();
  if (!client || !isAmplifyConfigured) {
    return { data: null, error: NOT_CONNECTED_MESSAGE, isBackendConfigured: false };
  }

  try {
    if (!input.bloodGroup) {
      return { data: null, error: 'Blood group is required.', isBackendConfigured: true };
    }

    const nowIso = new Date().toISOString();
    const cityTrimmed = input.city.trim();
    const areaTrimmed = input.area.trim();
    const displayName = toPublicDisplayName(input.fullName);

    const profileRes = await client.models.DonorProfile.create({
      displayName,
      bloodGroup: input.bloodGroup,
      city: cityTrimmed,
      cityNormalized: normalizeLocation(cityTrimmed),
      area: areaTrimmed,
      areaNormalized: normalizeLocation(areaTrimmed),
      isAvailable: input.isAvailable,
      lastDonationMonth: toYearMonth(input.lastDonationDate),
      eligibilityStatus: deriveEligibilityWindow(input.lastDonationDate),
      consentToReceiveRequests: input.consentToReceiveRequests,
      registeredAt: nowIso,
    });

    if (profileRes.errors?.length || !profileRes.data) {
      return {
        data: null,
        error: profileRes.errors?.[0]?.message ?? 'Unable to save donor profile.',
        isBackendConfigured: true,
      };
    }

    const contactRes = await client.models.DonorPrivateContact.create({
      donorProfileId: profileRes.data.id,
      fullName: input.fullName.trim(),
      mobileNumber: input.mobileNumber.trim(),
      email: input.email.trim() || undefined,
      bloodGroup: input.bloodGroup,
      city: cityTrimmed,
      area: areaTrimmed,
      lastDonationDate: input.lastDonationDate || undefined,
      consentToReceiveRequests: input.consentToReceiveRequests,
      consentTimestamp: nowIso,
    });

    if (contactRes.errors?.length) {
      return {
        data: mapDonor(profileRes.data),
        error:
          'Public profile saved, but private contact storage returned an error. Please try again.',
        isBackendConfigured: true,
      };
    }

    return {
      data: mapDonor(profileRes.data),
      error: null,
      isBackendConfigured: true,
    };
  } catch (err) {
    return {
      data: null,
      error: extractErrorMessage(err, 'Failed to register donor in DynamoDB.'),
      isBackendConfigured: true,
    };
  }
}

export async function searchDonors(
  filters: DonorSearchFilters,
): Promise<ServiceResult<DonorMatchResult>> {
  const client = getDataClient();
  if (!client || !isAmplifyConfigured) {
    return {
      data: { exactAreaMatches: [], otherCityMatches: [] },
      error: null,
      isBackendConfigured: false,
    };
  }

  try {
    const cityNorm = normalizeLocation(filters.city);
    const areaNorm = normalizeLocation(filters.area);

    const listRes = await client.models.DonorProfile.list({ limit: 500 });
    if (listRes.errors?.length) {
      return {
        data: null,
        error: listRes.errors[0]?.message ?? 'Failed to fetch donors.',
        isBackendConfigured: true,
      };
    }

    const allDonors = (listRes.data ?? []).map(mapDonor);
    const baseFiltered = allDonors.filter((donor) => {
      if (!donor.consentToReceiveRequests) return false;
      if (filters.bloodGroup && donor.bloodGroup !== filters.bloodGroup) return false;
      if (filters.availableOnly && !donor.isAvailable) return false;
      if (cityNorm && !donor.cityNormalized.includes(cityNorm)) return false;
      return true;
    });

    if (!areaNorm) {
      const sorted = [...baseFiltered].sort((a, b) => {
        if (a.isAvailable !== b.isAvailable) return a.isAvailable ? -1 : 1;
        return b.registeredAt.localeCompare(a.registeredAt);
      });
      return {
        data: { exactAreaMatches: sorted, otherCityMatches: [] },
        error: null,
        isBackendConfigured: true,
      };
    }

    const exactAreaMatches: DonorPublicRecord[] = [];
    const otherCityMatches: DonorPublicRecord[] = [];

    for (const donor of baseFiltered) {
      if (donor.areaNormalized.includes(areaNorm)) {
        exactAreaMatches.push(donor);
      } else if (filters.includeOtherAreasInCity && cityNorm) {
        otherCityMatches.push(donor);
      }
    }

    return {
      data: { exactAreaMatches, otherCityMatches },
      error: null,
      isBackendConfigured: true,
    };
  } catch (err) {
    return {
      data: null,
      error: extractErrorMessage(err, 'Failed to query donor records.'),
      isBackendConfigured: true,
    };
  }
}

export async function createBloodRequest(
  input: BloodRequestInput,
): Promise<ServiceResult<BloodRequestSubmissionResult>> {
  const client = getDataClient();
  if (!client || !isAmplifyConfigured) {
    return { data: null, error: NOT_CONNECTED_MESSAGE, isBackendConfigured: false };
  }

  try {
    if (!input.bloodGroup) {
      return { data: null, error: 'Blood group is required.', isBackendConfigured: true };
    }

    const nowIso = new Date().toISOString();
    const trackingCode = generateTrackingCode();
    const cityTrimmed = input.city.trim();
    const areaTrimmed = input.area.trim();
    const requesterDisplayName = toPublicDisplayName(input.requesterName);

    const requestRes = await client.models.BloodRequest.create({
      trackingCode,
      requesterDisplayName,
      bloodGroup: input.bloodGroup,
      unitsRequired: input.unitsRequired,
      city: cityTrimmed,
      cityNormalized: normalizeLocation(cityTrimmed),
      area: areaTrimmed,
      areaNormalized: normalizeLocation(areaTrimmed),
      hospitalName: input.hospitalName.trim(),
      urgency: input.urgency,
      requiredDate: input.requiredDate,
      status: 'PENDING',
      statusNote: 'Request submitted and awaiting potential donor coordination.',
      notes: input.notes.trim() || undefined,
      createdAtIso: nowIso,
      statusUpdatedAt: nowIso,
    });

    if (requestRes.errors?.length || !requestRes.data) {
      return {
        data: null,
        error: requestRes.errors?.[0]?.message ?? 'Unable to create blood request.',
        isBackendConfigured: true,
      };
    }

    const privateRes = await client.models.BloodRequestPrivateContact.create({
      bloodRequestId: requestRes.data.id,
      trackingCode,
      requesterFullName: input.requesterName.trim(),
      contactInfo: input.contactInfo.trim(),
      hospitalName: input.hospitalName.trim(),
      consentTimestamp: nowIso,
    });

    if (privateRes.errors?.length) {
      return {
        data: { request: mapRequest(requestRes.data), trackingCode },
        error: 'Request published, but private contact record could not be saved.',
        isBackendConfigured: true,
      };
    }

    return {
      data: { request: mapRequest(requestRes.data), trackingCode },
      error: null,
      isBackendConfigured: true,
    };
  } catch (err) {
    return {
      data: null,
      error: extractErrorMessage(err, 'Failed to submit emergency blood request.'),
      isBackendConfigured: true,
    };
  }
}

export async function listBloodRequests(
  filters: RequestSearchFilters,
): Promise<ServiceResult<BloodRequestRecord[]>> {
  const client = getDataClient();
  if (!client || !isAmplifyConfigured) {
    return { data: [], error: null, isBackendConfigured: false };
  }

  try {
    const res = await client.models.BloodRequest.list({ limit: 500 });
    if (res.errors?.length) {
      return {
        data: null,
        error: res.errors[0]?.message ?? 'Failed to load blood requests.',
        isBackendConfigured: true,
      };
    }

    const cityNorm = normalizeLocation(filters.city);
    const areaNorm = normalizeLocation(filters.area);

    const filtered = sortRequestsByUrgency(
      (res.data ?? []).map(mapRequest).filter((req) => {
        if (filters.bloodGroup && req.bloodGroup !== filters.bloodGroup) return false;
        if (filters.urgency && req.urgency !== filters.urgency) return false;
        if (filters.status && req.status !== filters.status) return false;
        if (cityNorm && !req.cityNormalized.includes(cityNorm)) return false;
        if (areaNorm && !req.areaNormalized.includes(areaNorm)) return false;
        return true;
      }),
    );

    return { data: filtered, error: null, isBackendConfigured: true };
  } catch (err) {
    return {
      data: null,
      error: extractErrorMessage(err, 'Failed to query blood requests.'),
      isBackendConfigured: true,
    };
  }
}

export async function getRequestByTrackingCode(trackingCode: string): Promise<
  ServiceResult<{
    request: BloodRequestRecord;
    events: RequestStatusEventRecord[];
  } | null>
> {
  const client = getDataClient();
  if (!client || !isAmplifyConfigured) {
    return { data: null, error: NOT_CONNECTED_MESSAGE, isBackendConfigured: false };
  }

  try {
    const code = trackingCode.trim().toUpperCase();
    const res = await client.models.BloodRequest.list({
      filter: { trackingCode: { eq: code } },
      limit: 5,
    });

    if (res.errors?.length) {
      return {
        data: null,
        error: res.errors[0]?.message ?? 'Failed to look up tracking code.',
        isBackendConfigured: true,
      };
    }

    const match = res.data?.[0];
    if (!match) {
      return { data: null, error: null, isBackendConfigured: true };
    }

    const mappedReq = mapRequest(match);

    const eventsRes = await client.models.RequestStatusEvent.list({
      filter: { trackingCode: { eq: code } },
      limit: 50,
    });

    const backendEvents: RequestStatusEventRecord[] = (eventsRes.data ?? [])
      .map((evt) => ({
        id: evt.id,
        bloodRequestId: evt.bloodRequestId,
        trackingCode: evt.trackingCode,
        status: (evt.status ?? 'PENDING') as RequestStatus,
        note: evt.note,
        updatedByLabel: evt.updatedByLabel,
        occurredAt: evt.occurredAt,
      }))
      .sort((a, b) => a.occurredAt.localeCompare(b.occurredAt));

    // Synthesize the initial creation milestone from BloodRequest.createdAtIso
    // because public callers cannot write to RequestStatusEvent.
    const events: RequestStatusEventRecord[] =
      backendEvents.length > 0
        ? backendEvents
        : [
            {
              id: `${mappedReq.id}-created`,
              bloodRequestId: mappedReq.id,
              trackingCode: mappedReq.trackingCode,
              status: 'PENDING',
              note: 'Request submitted and recorded in Amazon DynamoDB.',
              updatedByLabel: mappedReq.requesterDisplayName,
              occurredAt: mappedReq.createdAtIso,
            },
          ];

    return {
      data: { request: mappedReq, events },
      error: null,
      isBackendConfigured: true,
    };
  } catch (err) {
    return {
      data: null,
      error: extractErrorMessage(err, 'Failed to fetch tracking record.'),
      isBackendConfigured: true,
    };
  }
}

export async function fetchImpactStatistics(): Promise<ServiceResult<ImpactStatistics>> {
  const snapshotRes = await fetchLivePlatformSnapshot();
  if (snapshotRes.error || !snapshotRes.data) {
    return {
      data: null,
      error: snapshotRes.error ?? 'Failed to calculate statistics.',
      isBackendConfigured: snapshotRes.isBackendConfigured,
    };
  }
  return {
    data: snapshotRes.data.stats,
    error: null,
    isBackendConfigured: snapshotRes.isBackendConfigured,
  };
}
