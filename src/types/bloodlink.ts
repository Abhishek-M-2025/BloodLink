export type BloodGroupCode =
  | 'A_POS'
  | 'A_NEG'
  | 'B_POS'
  | 'B_NEG'
  | 'AB_POS'
  | 'AB_NEG'
  | 'O_POS'
  | 'O_NEG';

export type RequestUrgency = 'STANDARD' | 'URGENT' | 'CRITICAL';

export type RequestStatus = 'PENDING' | 'ACCEPTED' | 'FULFILLED' | 'CANCELLED';

export interface DonorPublicRecord {
  id: string;
  displayName: string;
  fullName?: string;
  bloodGroup: BloodGroupCode;
  city: string;
  cityNormalized: string;
  area: string;
  areaNormalized: string;
  isAvailable: boolean;
  lastDonationDate?: string;
  lastDonationMonth?: string | null;
  eligibilityStatus: string;
  consentToReceiveRequests: boolean;
  /** Stored only locally in Demo Mode for form/CRUD persistence; never exposed as real PII. */
  demoContact?: {
    mobileNumber: string;
    email?: string;
  };
  registeredAt: string;
  isDemo?: boolean;
}

export interface DonorRegistrationInput {
  fullName: string;
  bloodGroup: BloodGroupCode | '';
  city: string;
  area: string;
  mobileNumber: string;
  email: string;
  lastDonationDate: string;
  isAvailable: boolean;
  consentToReceiveRequests: boolean;
}

export interface BloodRequestRecord {
  id: string;
  trackingCode: string;
  requesterDisplayName: string;
  requesterFullName?: string;
  bloodGroup: BloodGroupCode;
  unitsRequired: number;
  city: string;
  cityNormalized: string;
  area: string;
  areaNormalized: string;
  hospitalName: string;
  urgency: RequestUrgency;
  requiredDate: string;
  status: RequestStatus;
  statusNote?: string | null;
  notes?: string | null;
  /** Stored only locally in Demo Mode; fictional in seeded data. */
  demoContactInfo?: string;
  createdAtIso: string;
  statusUpdatedAt: string;
  isDemo?: boolean;
}

export interface BloodRequestInput {
  requesterName: string;
  bloodGroup: BloodGroupCode | '';
  unitsRequired: number;
  city: string;
  area: string;
  hospitalName: string;
  urgency: RequestUrgency;
  requiredDate: string;
  contactInfo: string;
  notes: string;
}

export interface RequestStatusEventRecord {
  id: string;
  bloodRequestId: string;
  trackingCode: string;
  status: RequestStatus;
  note?: string | null;
  updatedByLabel: string;
  occurredAt: string;
}

export interface DonorSearchFilters {
  bloodGroup: BloodGroupCode | '';
  city: string;
  area: string;
  availableOnly: boolean;
  includeOtherAreasInCity: boolean;
}

export interface RequestSearchFilters {
  bloodGroup: BloodGroupCode | '';
  city: string;
  area: string;
  urgency: RequestUrgency | '';
  status: RequestStatus | '';
}

export interface ImpactStatistics {
  registeredDonors: number;
  availableDonors: number;
  activeRequests: number;
  totalRequests: number;
  fulfilledRequests: number;
  availableBloodGroups: number;
  citiesCovered: number;
}

export interface BloodGroupCountItem {
  code: BloodGroupCode;
  label: string;
  donors: number;
}

export interface RequestStatusCountItem {
  status: RequestStatus;
  label: string;
  count: number;
  color: string;
}

export interface CityDonorAggregate {
  city: string;
  cityNormalized: string;
  donorCount: number;
  availableCount: number;
  bloodGroups: BloodGroupCode[];
  lat: number | null;
  lng: number | null;
}

export interface RequestLocationAggregate {
  key: string;
  city: string;
  cityNormalized: string;
  area: string;
  lat: number | null;
  lng: number | null;
  requests: BloodRequestRecord[];
}

export interface LivePlatformSnapshot {
  donors: DonorPublicRecord[];
  requests: BloodRequestRecord[];
  stats: ImpactStatistics;
  bloodGroupCounts: BloodGroupCountItem[];
  requestStatusCounts: RequestStatusCountItem[];
  donorCityAggregates: CityDonorAggregate[];
  requestLocationAggregates: RequestLocationAggregate[];
}

export interface ServiceResult<T> {
  data: T | null;
  error: string | null;
}

export interface DonorMatchResult {
  exactAreaMatches: DonorPublicRecord[];
  otherCityMatches: DonorPublicRecord[];
}

export interface BloodRequestSubmissionResult {
  request: BloodRequestRecord;
  trackingCode: string;
}

export interface BloodLinkStoreState {
  version: number;
  donors: DonorPublicRecord[];
  requests: BloodRequestRecord[];
  events: RequestStatusEventRecord[];
}

export type ValidationErrors<T extends string> = Partial<Record<T, string>>;
