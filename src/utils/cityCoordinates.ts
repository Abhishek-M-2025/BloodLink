import { normalizeLocation } from './formatting';

/**
 * Geographic city-level centroid reference table (public city centers only).
 *
 * IMPORTANT: These coordinates are NOT map markers or fake records.
 * They are used SOLELY to plot aggregated, anonymized city-level counts when
 * REAL records from Amazon DynamoDB match a city name. Unlisted cities are
 * shown safely in the city-level summary list without inventing coordinates.
 */
const CITY_CENTROIDS: Record<string, { lat: number; lng: number }> = {
  meerut: { lat: 28.9845, lng: 77.7064 },
  delhi: { lat: 28.6139, lng: 77.209 },
  'new delhi': { lat: 28.6139, lng: 77.209 },
  noida: { lat: 28.5355, lng: 77.391 },
  'greater noida': { lat: 28.4744, lng: 77.504 },
  ghaziabad: { lat: 28.6692, lng: 77.4538 },
  gurugram: { lat: 28.4595, lng: 77.0266 },
  gurgaon: { lat: 28.4595, lng: 77.0266 },
  faridabad: { lat: 28.4089, lng: 77.3178 },
  lucknow: { lat: 26.8467, lng: 80.9462 },
  kanpur: { lat: 26.4499, lng: 80.3319 },
  agra: { lat: 27.1767, lng: 78.0081 },
  varanasi: { lat: 25.3176, lng: 82.9739 },
  prayagraj: { lat: 25.4358, lng: 81.8463 },
  dehradun: { lat: 30.3165, lng: 78.0322 },
  haridwar: { lat: 29.9457, lng: 78.1642 },
  chandigarh: { lat: 30.7333, lng: 76.7794 },
  jaipur: { lat: 26.9124, lng: 75.7873 },
  mumbai: { lat: 19.076, lng: 72.8777 },
  pune: { lat: 18.5204, lng: 73.8567 },
  bengaluru: { lat: 12.9716, lng: 77.5946 },
  bangalore: { lat: 12.9716, lng: 77.5946 },
  hyderabad: { lat: 17.385, lng: 78.4867 },
  chennai: { lat: 13.0827, lng: 80.2707 },
  kolkata: { lat: 22.5726, lng: 88.3639 },
  ahmedabad: { lat: 23.0225, lng: 72.5714 },
  bhopal: { lat: 23.2599, lng: 77.4126 },
  indore: { lat: 22.7196, lng: 75.8577 },
  patna: { lat: 25.5941, lng: 85.1376 },
  surat: { lat: 21.1702, lng: 72.8311 },
  nagpur: { lat: 21.1458, lng: 79.0882 },
};

export function resolveCityCentroid(city: string): { lat: number; lng: number } | null {
  const key = normalizeLocation(city);
  return CITY_CENTROIDS[key] ?? null;
}
