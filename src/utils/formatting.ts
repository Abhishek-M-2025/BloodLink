/**
 * Normalize city or area strings for consistent City + Area matching in DynamoDB.
 */
export function normalizeLocation(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

/**
 * Convert a full name into a privacy-respecting display label
 * (e.g., "Aarav Sharma" -> "Aarav S.") so full personal identity is not exposed publicly.
 */
export function toPublicDisplayName(fullName: string): string {
  const cleaned = fullName.trim().replace(/\s+/g, ' ');
  if (!cleaned) return 'Donor';
  const parts = cleaned.split(' ');
  if (parts.length === 1) {
    return parts[0];
  }
  const firstName = parts[0];
  const lastInitial = parts[parts.length - 1].charAt(0).toUpperCase();
  return `${firstName} ${lastInitial}.`;
}

/**
 * Derive a non-sensitive month string (YYYY-MM) from a full date input.
 */
export function toYearMonth(dateStr: string): string {
  if (!dateStr) return 'FIRST_TIME';
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return 'UNSPECIFIED';
  const year = parsed.getFullYear();
  const month = String(parsed.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

/**
 * Compute an informational (non-clinical) donation interval status.
 * Medical eligibility is ALWAYS decided by licensed professionals.
 */
export function deriveEligibilityWindow(lastDonationDate: string): string {
  if (!lastDonationDate) {
    return 'No prior donation reported';
  }
  const last = new Date(lastDonationDate);
  if (Number.isNaN(last.getTime())) {
    return 'Pending medical screening';
  }
  const now = new Date();
  const diffDays = Math.floor((now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays < 0) {
    return 'Pending medical screening';
  }
  if (diffDays >= 90) {
    return '90+ days since last donation';
  }
  return 'Within 90-day recovery window';
}

export function formatMonthLabel(yearMonth: string | null | undefined): string {
  if (!yearMonth || yearMonth === 'FIRST_TIME') return 'Not reported';
  if (yearMonth === 'UNSPECIFIED') return 'Unspecified';
  const [y, m] = yearMonth.split('-').map(Number);
  if (!y || !m) return yearMonth;
  const date = new Date(y, m - 1, 1);
  return date.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' });
}

export function formatDate(isoOrDate: string | null | undefined): string {
  if (!isoOrDate) return '—';
  const date = new Date(isoOrDate);
  if (Number.isNaN(date.getTime())) return isoOrDate;
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDateTime(iso: string | null | undefined): string {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Returns true if an ISO timestamp occurred within the last `hours` hours.
 */
export function isRecentlyUpdated(iso: string | null | undefined, hours = 24): boolean {
  if (!iso) return false;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return false;
  const diffMs = Date.now() - date.getTime();
  return diffMs >= 0 && diffMs <= hours * 60 * 60 * 1000;
}

export function generateTrackingCode(): string {
  const year = new Date().getFullYear();
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const randomBytes = new Uint8Array(5);
  crypto.getRandomValues(randomBytes);
  let suffix = '';
  for (let i = 0; i < randomBytes.length; i += 1) {
    suffix += alphabet[randomBytes[i] % alphabet.length];
  }
  return `BL-${year}-${suffix}`;
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
