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

export type RequestStatus =
  | 'PENDING'
  | 'DONOR_FOUND'
  | 'APPOINTMENT_SCHEDULED'
  | 'COMPLETED';

export interface DonorPublicRecord {
  id: string;
  displayName: string;
  bloodGroup: BloodGroupCode;
  city: string;
  cityNormalized: string;
  area: string;
  areaNormalized: string;
  isAvailable: boolean;
  lastDonationMonth?: string | null;
  eligibilityStatus: string;
  consentToReceiveRequests: boolean;
  registeredAt: string;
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
  createdAtIso: string;
  statusUpdatedAt: string;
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
  completedRequests: number;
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
  isBackendConfigured: boolean;
}

export interface DonorMatchResult {
  exactAreaMatches: DonorPublicRecord[];
  otherCityMatches: DonorPublicRecord[];
}

export interface BloodRequestSubmissionResult {
  request: BloodRequestRecord;
  trackingCode: string;
}

export type ValidationErrors<T extends string> = Partial<Record<T, string>>;
