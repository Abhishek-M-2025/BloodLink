import type {
  BloodLinkStoreState,
  BloodRequestRecord,
  DonorPublicRecord,
  RequestStatusEventRecord,
} from '../types/bloodlink';
import { deriveEligibilityWindow, normalizeLocation, toYearMonth } from '../utils/formatting';

export const DEMO_STORE_VERSION = 1;

function makeDonor(params: {
  id: string;
  fullName: string;
  displayName: string;
  bloodGroup: DonorPublicRecord['bloodGroup'];
  city: string;
  area: string;
  isAvailable: boolean;
  lastDonationDate?: string;
  mobileNumber: string;
  email?: string;
  registeredAt: string;
}): DonorPublicRecord {
  const lastDonationDate = params.lastDonationDate ?? '';
  return {
    id: params.id,
    displayName: params.displayName,
    fullName: params.fullName,
    bloodGroup: params.bloodGroup,
    city: params.city,
    cityNormalized: normalizeLocation(params.city),
    area: params.area,
    areaNormalized: normalizeLocation(params.area),
    isAvailable: params.isAvailable,
    lastDonationDate: lastDonationDate || undefined,
    lastDonationMonth: toYearMonth(lastDonationDate),
    eligibilityStatus: deriveEligibilityWindow(lastDonationDate),
    consentToReceiveRequests: true,
    demoContact: {
      mobileNumber: params.mobileNumber,
      email: params.email,
    },
    registeredAt: params.registeredAt,
    isDemo: true,
  };
}

/**
 * 14 strictly FICTIONAL demo donor profiles covering all 8 blood groups
 * across Meerut, Delhi, Noida, Ghaziabad, Gurugram, Lucknow, Jaipur, and Dehradun.
 * No real personal information is used.
 */
export function createSeedDonors(): DonorPublicRecord[] {
  return [
    makeDonor({
      id: 'demo-donor-01',
      fullName: 'Aarav Demo Sharma',
      displayName: 'Aarav S.',
      bloodGroup: 'B_POS',
      city: 'Meerut',
      area: 'Shastri Nagar',
      isAvailable: true,
      lastDonationDate: '2026-07-14',
      mobileNumber: '+91 90000 00101',
      email: 'aarav.demo@example.invalid',
      registeredAt: '2026-11-10T09:15:00.000Z',
    }),
    makeDonor({
      id: 'demo-donor-02',
      fullName: 'Priya Demo Verma',
      displayName: 'Priya V.',
      bloodGroup: 'O_NEG',
      city: 'Meerut',
      area: 'Saket',
      isAvailable: true,
      lastDonationDate: '2026-06-22',
      mobileNumber: '+91 90000 00102',
      email: 'priya.demo@example.invalid',
      registeredAt: '2026-11-12T14:30:00.000Z',
    }),
    makeDonor({
      id: 'demo-donor-03',
      fullName: 'Rohan Demo Mehta',
      displayName: 'Rohan M.',
      bloodGroup: 'A_POS',
      city: 'Noida',
      area: 'Sector 62',
      isAvailable: true,
      lastDonationDate: '2026-08-05',
      mobileNumber: '+91 90000 00103',
      email: 'rohan.demo@example.invalid',
      registeredAt: '2026-11-15T10:20:00.000Z',
    }),
    makeDonor({
      id: 'demo-donor-04',
      fullName: 'Ananya Demo Kapoor',
      displayName: 'Ananya K.',
      bloodGroup: 'O_POS',
      city: 'Delhi',
      area: 'Lajpat Nagar',
      isAvailable: true,
      mobileNumber: '+91 90000 00104',
      email: 'ananya.demo@example.invalid',
      registeredAt: '2026-11-18T16:10:00.000Z',
    }),
    makeDonor({
      id: 'demo-donor-05',
      fullName: 'Kabir Demo Gupta',
      displayName: 'Kabir G.',
      bloodGroup: 'AB_POS',
      city: 'Ghaziabad',
      area: 'Indirapuram',
      isAvailable: true,
      lastDonationDate: '2026-05-30',
      mobileNumber: '+91 90000 00105',
      email: 'kabir.demo@example.invalid',
      registeredAt: '2026-11-20T08:45:00.000Z',
    }),
    makeDonor({
      id: 'demo-donor-06',
      fullName: 'Meera Demo Rastogi',
      displayName: 'Meera R.',
      bloodGroup: 'B_NEG',
      city: 'Meerut',
      area: 'Pallavpuram',
      isAvailable: true,
      lastDonationDate: '2026-07-09',
      mobileNumber: '+91 90000 00106',
      email: 'meera.demo@example.invalid',
      registeredAt: '2026-11-22T11:25:00.000Z',
    }),
    makeDonor({
      id: 'demo-donor-07',
      fullName: 'Vikram Demo Dixit',
      displayName: 'Vikram D.',
      bloodGroup: 'A_NEG',
      city: 'Lucknow',
      area: 'Gomti Nagar',
      isAvailable: true,
      lastDonationDate: '2026-06-11',
      mobileNumber: '+91 90000 00107',
      email: 'vikram.demo@example.invalid',
      registeredAt: '2026-11-25T12:05:00.000Z',
    }),
    makeDonor({
      id: 'demo-donor-08',
      fullName: 'Neha Demo Tiwari',
      displayName: 'Neha T.',
      bloodGroup: 'AB_NEG',
      city: 'Jaipur',
      area: 'Vaishali Nagar',
      isAvailable: false,
      lastDonationDate: '2026-11-08',
      mobileNumber: '+91 90000 00108',
      email: 'neha.demo@example.invalid',
      registeredAt: '2026-11-28T15:50:00.000Z',
    }),
    makeDonor({
      id: 'demo-donor-09',
      fullName: 'Siddharth Demo Jain',
      displayName: 'Siddharth J.',
      bloodGroup: 'O_POS',
      city: 'Delhi',
      area: 'Dwarka Sector 12',
      isAvailable: true,
      lastDonationDate: '2026-08-19',
      mobileNumber: '+91 90000 00109',
      email: 'siddharth.demo@example.invalid',
      registeredAt: '2026-12-01T09:40:00.000Z',
    }),
    makeDonor({
      id: 'demo-donor-10',
      fullName: 'Ishita Demo Nair',
      displayName: 'Ishita N.',
      bloodGroup: 'A_POS',
      city: 'Noida',
      area: 'Sector 18',
      isAvailable: true,
      lastDonationDate: '2026-07-28',
      mobileNumber: '+91 90000 00110',
      email: 'ishita.demo@example.invalid',
      registeredAt: '2026-12-03T13:15:00.000Z',
    }),
    makeDonor({
      id: 'demo-donor-11',
      fullName: 'Devansh Demo Joshi',
      displayName: 'Devansh J.',
      bloodGroup: 'B_POS',
      city: 'Gurugram',
      area: 'DLF Phase 3',
      isAvailable: true,
      mobileNumber: '+91 90000 00111',
      email: 'devansh.demo@example.invalid',
      registeredAt: '2026-12-05T17:00:00.000Z',
    }),
    makeDonor({
      id: 'demo-donor-12',
      fullName: 'Kavya Demo Rawat',
      displayName: 'Kavya R.',
      bloodGroup: 'O_NEG',
      city: 'Dehradun',
      area: 'Rajpur Road',
      isAvailable: true,
      lastDonationDate: '2026-06-03',
      mobileNumber: '+91 90000 00112',
      email: 'kavya.demo@example.invalid',
      registeredAt: '2026-12-08T10:35:00.000Z',
    }),
    makeDonor({
      id: 'demo-donor-13',
      fullName: 'Arjun Demo Malik',
      displayName: 'Arjun M.',
      bloodGroup: 'AB_POS',
      city: 'Meerut',
      area: 'Ganga Nagar',
      isAvailable: false,
      lastDonationDate: '2026-10-25',
      mobileNumber: '+91 90000 00113',
      email: 'arjun.demo@example.invalid',
      registeredAt: '2026-12-11T11:55:00.000Z',
    }),
    makeDonor({
      id: 'demo-donor-14',
      fullName: 'Riya Demo Bhatia',
      displayName: 'Riya B.',
      bloodGroup: 'A_NEG',
      city: 'Delhi',
      area: 'Rohini Sector 9',
      isAvailable: true,
      lastDonationDate: '2026-08-01',
      mobileNumber: '+91 90000 00114',
      email: 'riya.demo@example.invalid',
      registeredAt: '2026-12-14T15:20:00.000Z',
    }),
  ];
}

function makeRequest(params: {
  id: string;
  trackingCode: string;
  requesterFullName: string;
  requesterDisplayName: string;
  bloodGroup: BloodRequestRecord['bloodGroup'];
  unitsRequired: number;
  city: string;
  area: string;
  hospitalName: string;
  urgency: BloodRequestRecord['urgency'];
  requiredDate: string;
  status: BloodRequestRecord['status'];
  statusNote: string;
  notes?: string;
  contactInfo: string;
  createdAtIso: string;
  statusUpdatedAt: string;
}): BloodRequestRecord {
  return {
    id: params.id,
    trackingCode: params.trackingCode,
    requesterDisplayName: params.requesterDisplayName,
    requesterFullName: params.requesterFullName,
    bloodGroup: params.bloodGroup,
    unitsRequired: params.unitsRequired,
    city: params.city,
    cityNormalized: normalizeLocation(params.city),
    area: params.area,
    areaNormalized: normalizeLocation(params.area),
    hospitalName: params.hospitalName,
    urgency: params.urgency,
    requiredDate: params.requiredDate,
    status: params.status,
    statusNote: params.statusNote,
    notes: params.notes,
    demoContactInfo: params.contactInfo,
    createdAtIso: params.createdAtIso,
    statusUpdatedAt: params.statusUpdatedAt,
    isDemo: true,
  };
}

/**
 * 9 strictly FICTIONAL demo blood requests across urgencies and all 4 statuses:
 * Pending, Accepted, Fulfilled, Cancelled.
 */
export function createSeedRequests(): BloodRequestRecord[] {
  return [
    makeRequest({
      id: 'demo-req-01',
      trackingCode: 'BL-2026-M8R4K',
      requesterFullName: 'Sanjay Demo Kulkarni',
      requesterDisplayName: 'Sanjay K.',
      bloodGroup: 'O_NEG',
      unitsRequired: 2,
      city: 'Meerut',
      area: 'Shastri Nagar',
      hospitalName: 'Sample Civic Blood Centre (Demo)',
      urgency: 'CRITICAL',
      requiredDate: '2026-12-26',
      status: 'ACCEPTED',
      statusNote: 'Sample donor accepted coordination for screening visit.',
      notes: 'Demo record only — coordinate at blood bank reception desk.',
      contactInfo: '+91 90000 00201',
      createdAtIso: '2026-12-25T07:30:00.000Z',
      statusUpdatedAt: '2026-12-25T14:20:00.000Z',
    }),
    makeRequest({
      id: 'demo-req-02',
      trackingCode: 'BL-2026-N2K7Q',
      requesterFullName: 'Aditi Demo Sen',
      requesterDisplayName: 'Aditi S.',
      bloodGroup: 'B_POS',
      unitsRequired: 1,
      city: 'Noida',
      area: 'Sector 62',
      hospitalName: 'Example General Hospital (Demo)',
      urgency: 'URGENT',
      requiredDate: '2026-12-27',
      status: 'PENDING',
      statusNote: 'Awaiting compatible voluntary donor response.',
      notes: 'Demo listing — morning check-in hours preferred.',
      contactInfo: '+91 90000 00202',
      createdAtIso: '2026-12-25T10:15:00.000Z',
      statusUpdatedAt: '2026-12-25T10:15:00.000Z',
    }),
    makeRequest({
      id: 'demo-req-03',
      trackingCode: 'BL-2026-D5V9W',
      requesterFullName: 'Karan Demo Bansal',
      requesterDisplayName: 'Karan B.',
      bloodGroup: 'A_POS',
      unitsRequired: 2,
      city: 'Delhi',
      area: 'Lajpat Nagar',
      hospitalName: 'Demo Metro Blood Unit',
      urgency: 'STANDARD',
      requiredDate: '2026-12-29',
      status: 'PENDING',
      statusNote: 'Request logged for planned care coordination.',
      notes: 'Demo record — daytime appointment preferred.',
      contactInfo: '+91 90000 00203',
      createdAtIso: '2026-12-24T12:40:00.000Z',
      statusUpdatedAt: '2026-12-24T12:40:00.000Z',
    }),
    makeRequest({
      id: 'demo-req-04',
      trackingCode: 'BL-2026-G4H2L',
      requesterFullName: 'Ritika Demo Mathur',
      requesterDisplayName: 'Ritika M.',
      bloodGroup: 'O_POS',
      unitsRequired: 1,
      city: 'Ghaziabad',
      area: 'Indirapuram',
      hospitalName: 'Sample District Blood Bank (Demo)',
      urgency: 'URGENT',
      requiredDate: '2026-12-23',
      status: 'FULFILLED',
      statusNote: 'Demo request marked fulfilled after licensed bank coordination.',
      notes: 'Fictional completed workflow sample.',
      contactInfo: '+91 90000 00204',
      createdAtIso: '2026-12-21T16:00:00.000Z',
      statusUpdatedAt: '2026-12-23T14:25:00.000Z',
    }),
    makeRequest({
      id: 'demo-req-05',
      trackingCode: 'BL-2026-L7C3P',
      requesterFullName: 'Manish Demo Verma',
      requesterDisplayName: 'Manish V.',
      bloodGroup: 'A_NEG',
      unitsRequired: 1,
      city: 'Lucknow',
      area: 'Gomti Nagar',
      hospitalName: 'Demo Regional Medical Unit',
      urgency: 'CRITICAL',
      requiredDate: '2026-12-26',
      status: 'PENDING',
      statusNote: 'Searching for Rh-negative A− or O− voluntary donors.',
      notes: 'Sample urgent request for hackathon demo.',
      contactInfo: '+91 90000 00205',
      createdAtIso: '2026-12-25T12:00:00.000Z',
      statusUpdatedAt: '2026-12-25T12:00:00.000Z',
    }),
    makeRequest({
      id: 'demo-req-06',
      trackingCode: 'BL-2026-M3B6T',
      requesterFullName: 'Pooja Demo Garg',
      requesterDisplayName: 'Pooja G.',
      bloodGroup: 'B_NEG',
      unitsRequired: 2,
      city: 'Meerut',
      area: 'Pallavpuram',
      hospitalName: 'Sample Health Centre (Demo)',
      urgency: 'URGENT',
      requiredDate: '2026-12-24',
      status: 'FULFILLED',
      statusNote: 'Fulfilled with assistance from local voluntary donor.',
      notes: 'Fictional demo record.',
      contactInfo: '+91 90000 00206',
      createdAtIso: '2026-12-20T09:10:00.000Z',
      statusUpdatedAt: '2026-12-24T11:30:00.000Z',
    }),
    makeRequest({
      id: 'demo-req-07',
      trackingCode: 'BL-2026-J9F1X',
      requesterFullName: 'Tarun Demo Saini',
      requesterDisplayName: 'Tarun S.',
      bloodGroup: 'AB_POS',
      unitsRequired: 1,
      city: 'Jaipur',
      area: 'Vaishali Nagar',
      hospitalName: 'Demo Care Hospital Blood Bank',
      urgency: 'STANDARD',
      requiredDate: '2026-12-28',
      status: 'ACCEPTED',
      statusNote: 'Potential donor accepted and confirmed schedule.',
      notes: 'Demo coordination sample.',
      contactInfo: '+91 90000 00207',
      createdAtIso: '2026-12-23T08:05:00.000Z',
      statusUpdatedAt: '2026-12-24T16:45:00.000Z',
    }),
    makeRequest({
      id: 'demo-req-08',
      trackingCode: 'BL-2026-D8N5Z',
      requesterFullName: 'Shruti Demo Pant',
      requesterDisplayName: 'Shruti P.',
      bloodGroup: 'AB_NEG',
      unitsRequired: 1,
      city: 'Dehradun',
      area: 'Rajpur Road',
      hospitalName: 'Example Valley Blood Bank (Demo)',
      urgency: 'STANDARD',
      requiredDate: '2026-12-22',
      status: 'CANCELLED',
      statusNote: 'Cancelled — requirement resolved internally by hospital inventory.',
      notes: 'Sample cancelled status demonstration.',
      contactInfo: '+91 90000 00208',
      createdAtIso: '2026-12-19T14:00:00.000Z',
      statusUpdatedAt: '2026-12-22T09:50:00.000Z',
    }),
    makeRequest({
      id: 'demo-req-09',
      trackingCode: 'BL-2026-U6R2M',
      requesterFullName: 'Nikhil Demo Chopra',
      requesterDisplayName: 'Nikhil C.',
      bloodGroup: 'O_POS',
      unitsRequired: 3,
      city: 'Gurugram',
      area: 'DLF Phase 3',
      hospitalName: 'Sample Specialty Blood Unit (Demo)',
      urgency: 'CRITICAL',
      requiredDate: '2026-12-26',
      status: 'FULFILLED',
      statusNote: 'All units coordinated and completed.',
      notes: 'Sample completed critical request.',
      contactInfo: '+91 90000 00209',
      createdAtIso: '2026-12-22T06:20:00.000Z',
      statusUpdatedAt: '2026-12-24T18:10:00.000Z',
    }),
  ];
}

export function createSeedEvents(requests: BloodRequestRecord[]): RequestStatusEventRecord[] {
  const events: RequestStatusEventRecord[] = [];
  for (const req of requests) {
    events.push({
      id: `${req.id}-evt-created`,
      bloodRequestId: req.id,
      trackingCode: req.trackingCode,
      status: 'PENDING',
      note: 'Demo request submitted to local BloodLink store.',
      updatedByLabel: req.requesterDisplayName,
      occurredAt: req.createdAtIso,
    });

    if (req.status !== 'PENDING') {
      events.push({
        id: `${req.id}-evt-latest`,
        bloodRequestId: req.id,
        trackingCode: req.trackingCode,
        status: req.status,
        note: req.statusNote ?? `Status updated to ${req.status}.`,
        updatedByLabel: 'Demo Coordinator',
        occurredAt: req.statusUpdatedAt,
      });
    }
  }
  return events;
}

export function createDefaultDemoState(): BloodLinkStoreState {
  const donors = createSeedDonors();
  const requests = createSeedRequests();
  const events = createSeedEvents(requests);
  return {
    version: DEMO_STORE_VERSION,
    donors,
    requests,
    events,
  };
}
