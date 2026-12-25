import type { BloodGroupCode, RequestStatus, RequestUrgency } from '../types/bloodlink';

export interface BloodGroupMeta {
  code: BloodGroupCode;
  label: string;
  shortLabel: string;
  canDonateTo: BloodGroupCode[];
  canReceiveFrom: BloodGroupCode[];
  note: string;
}

export const BLOOD_GROUPS: BloodGroupMeta[] = [
  {
    code: 'O_NEG',
    label: 'O-',
    shortLabel: 'O−',
    canDonateTo: ['O_NEG', 'O_POS', 'A_NEG', 'A_POS', 'B_NEG', 'B_POS', 'AB_NEG', 'AB_POS'],
    canReceiveFrom: ['O_NEG'],
    note: 'Universal red cell donor (subject to clinical cross-matching).',
  },
  {
    code: 'O_POS',
    label: 'O+',
    shortLabel: 'O+',
    canDonateTo: ['O_POS', 'A_POS', 'B_POS', 'AB_POS'],
    canReceiveFrom: ['O_NEG', 'O_POS'],
    note: 'Most common red cell type across many populations.',
  },
  {
    code: 'A_NEG',
    label: 'A-',
    shortLabel: 'A−',
    canDonateTo: ['A_NEG', 'A_POS', 'AB_NEG', 'AB_POS'],
    canReceiveFrom: ['O_NEG', 'A_NEG'],
    note: 'Compatible with A and AB Rh-negative/positive recipients.',
  },
  {
    code: 'A_POS',
    label: 'A+',
    shortLabel: 'A+',
    canDonateTo: ['A_POS', 'AB_POS'],
    canReceiveFrom: ['O_NEG', 'O_POS', 'A_NEG', 'A_POS'],
    note: 'Compatible with A+ and AB+ red cell recipients.',
  },
  {
    code: 'B_NEG',
    label: 'B-',
    shortLabel: 'B−',
    canDonateTo: ['B_NEG', 'B_POS', 'AB_NEG', 'AB_POS'],
    canReceiveFrom: ['O_NEG', 'B_NEG'],
    note: 'Rare Rh-negative group important for B and AB recipients.',
  },
  {
    code: 'B_POS',
    label: 'B+',
    shortLabel: 'B+',
    canDonateTo: ['B_POS', 'AB_POS'],
    canReceiveFrom: ['O_NEG', 'O_POS', 'B_NEG', 'B_POS'],
    note: 'Compatible with B+ and AB+ red cell recipients.',
  },
  {
    code: 'AB_NEG',
    label: 'AB-',
    shortLabel: 'AB−',
    canDonateTo: ['AB_NEG', 'AB_POS'],
    canReceiveFrom: ['O_NEG', 'A_NEG', 'B_NEG', 'AB_NEG'],
    note: 'Receives Rh-negative red cells from all ABO groups.',
  },
  {
    code: 'AB_POS',
    label: 'AB+',
    shortLabel: 'AB+',
    canDonateTo: ['AB_POS'],
    canReceiveFrom: ['O_NEG', 'O_POS', 'A_NEG', 'A_POS', 'B_NEG', 'B_POS', 'AB_NEG', 'AB_POS'],
    note: 'Universal red cell recipient (subject to clinical cross-matching).',
  },
];

export const BLOOD_GROUP_MAP: Record<BloodGroupCode, BloodGroupMeta> = BLOOD_GROUPS.reduce(
  (acc, item) => {
    acc[item.code] = item;
    return acc;
  },
  {} as Record<BloodGroupCode, BloodGroupMeta>,
);

export function formatBloodGroup(code: BloodGroupCode | null | undefined): string {
  if (!code) return '—';
  return BLOOD_GROUP_MAP[code]?.label ?? code;
}

export const URGENCY_META: Record<
  RequestUrgency,
  { label: string; description: string; badgeClass: string; dotClass: string }
> = {
  STANDARD: {
    label: 'Standard',
    description: 'Planned procedure or scheduled need',
    badgeClass: 'bg-slate-100 text-navy-muted border-slate-200',
    dotClass: 'bg-slate-500',
  },
  URGENT: {
    label: 'Urgent',
    description: 'Needed within 24–48 hours',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    dotClass: 'bg-amber-500',
  },
  CRITICAL: {
    label: 'Critical',
    description: 'Immediate emergency requirement',
    badgeClass: 'bg-rosewash text-crimson border-crimson/25',
    dotClass: 'bg-crimson',
  },
};

export const REQUEST_STATUS_STEPS: Array<{
  status: RequestStatus;
  label: string;
  shortLabel: string;
  description: string;
}> = [
  {
    status: 'PENDING',
    label: 'Pending',
    shortLabel: 'Pending',
    description: 'Request logged and awaiting a matching voluntary donor.',
  },
  {
    status: 'ACCEPTED',
    label: 'Accepted',
    shortLabel: 'Accepted',
    description: 'A potential donor accepted coordination through a licensed facility.',
  },
  {
    status: 'FULFILLED',
    label: 'Fulfilled',
    shortLabel: 'Fulfilled',
    description: 'Donation completed and request fulfilled under medical supervision.',
  },
  {
    status: 'CANCELLED',
    label: 'Cancelled',
    shortLabel: 'Cancelled',
    description: 'Request was closed or withdrawn by the coordinator.',
  },
];

export const REQUEST_STATUS_META: Record<
  RequestStatus,
  { label: string; badgeClass: string; color: string; stepIndex: number }
> = {
  PENDING: {
    label: 'Pending',
    badgeClass: 'bg-slate-100 text-navy-muted border-slate-200',
    color: '#64748B',
    stepIndex: 0,
  },
  ACCEPTED: {
    label: 'Accepted',
    badgeClass: 'bg-iceblue text-iceblue-accent border-iceblue-border',
    color: '#1D5E9C',
    stepIndex: 1,
  },
  FULFILLED: {
    label: 'Fulfilled',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    color: '#059669',
    stepIndex: 2,
  },
  CANCELLED: {
    label: 'Cancelled',
    badgeClass: 'bg-rosewash text-crimson border-crimson/25',
    color: '#B5122A',
    stepIndex: -1,
  },
};
