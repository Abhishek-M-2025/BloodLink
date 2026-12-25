import { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import { MapPin, Users } from 'lucide-react';
import type { CityDonorAggregate } from '../types/bloodlink';
import { formatBloodGroup } from '../utils/bloodGroups';
import { EmptyState } from './EmptyState';

interface DonorDistributionMapProps {
  cityAggregates: CityDonorAggregate[];
  loading: boolean;
  isBackendConfigured: boolean;
}

/**
 * MAP 1: Donor Distribution Map
 * - Plots strictly city-level aggregated counts from REAL DynamoDB donor records.
 * - Zero individual addresses, exact donor coordinates, phone numbers, or emails.
 * - Zero fabricated markers. Shows clean empty state when no records exist.
 */
export function DonorDistributionMap({
  cityAggregates,
  loading,
  isBackendConfigured,
}: DonorDistributionMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const instanceRef = useRef<L.Map | null>(null);
  const layerRef = useRef<L.LayerGroup | null>(null);
  const [selectedCity, setSelectedCity] = useState<string>('ALL');
  const [tileError, setTileError] = useState(false);

  const visibleAggregates = useMemo(
    () =>
      selectedCity === 'ALL'
        ? cityAggregates
        : cityAggregates.filter((c) => c.cityNormalized === selectedCity),
    [cityAggregates, selectedCity],
  );

  const plottable = useMemo(
    () => visibleAggregates.filter((c) => c.lat !== null && c.lng !== null),
    [visibleAggregates],
  );

  useEffect(() => {
    const container = mapRef.current;
    if (!container || plottable.length === 0) return;

    if (!instanceRef.current) {
      const map = L.map(container, {
        center: [22.9734, 78.6569],
        zoom: 5,
        scrollWheelZoom: false,
      });

      const tiles = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 16,
        attribution: '&copy; OpenStreetMap contributors',
      });

      let errors = 0;
      tiles.on('tileerror', () => {
        errors += 1;
        if (errors >= 4) setTileError(true);
      });
      tiles.addTo(map);

      layerRef.current = L.layerGroup().addTo(map);
      instanceRef.current = map;
    }

    const map = instanceRef.current;
    const layer = layerRef.current;
    if (!layer) return;

    layer.clearLayers();
    const bounds: L.LatLngExpression[] = [];

    plottable.forEach((city) => {
      if (city.lat === null || city.lng === null) return;
      const point: L.LatLngExpression = [city.lat, city.lng];
      bounds.push(point);

      const marker = L.circleMarker(point, {
        radius: Math.min(24, 10 + Math.sqrt(city.donorCount) * 4),
        fillColor: '#B5122A',
        color: '#FFFFFF',
        weight: 2.5,
        fillOpacity: 0.85,
      });

      const groupsText = city.bloodGroups.map((g) => formatBloodGroup(g)).join(', ');
      marker.bindPopup(
        `<div style="min-width:160px">
          <div style="font-weight:800;color:#14243A;font-size:13px">${city.city}</div>
          <div style="font-size:11px;color:#B5122A;font-weight:700;margin-top:3px">${city.donorCount} registered (${city.availableCount} available)</div>
          <div style="font-size:11px;color:#495C73;margin-top:3px">Groups: ${groupsText}</div>
        </div>`,
      );
      marker.addTo(layer);
    });

    if (bounds.length === 1) {
      map.setView(bounds[0], 10);
    } else if (bounds.length > 1) {
      map.fitBounds(L.latLngBounds(bounds), { padding: [36, 36] });
    }

    const timer = window.setTimeout(() => map.invalidateSize(), 200);
    return () => window.clearTimeout(timer);
  }, [plottable]);

  useEffect(() => {
    return () => {
      instanceRef.current?.remove();
      instanceRef.current = null;
      layerRef.current = null;
    };
  }, []);

  return (
    <div className="rounded-3xl border border-white bg-white p-5 shadow-elevated sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-crimson">
            <MapPin className="h-3.5 w-3.5" />
            <span>Map 1 · City-Level Aggregation</span>
          </span>
          <h3 className="mt-1 text-xl font-extrabold text-navy">Donor Distribution Map</h3>
          <p className="mt-1 text-xs text-navy-muted">
            City-level counts only—individual addresses and donor contact details are never mapped.
          </p>
        </div>

        {cityAggregates.length > 0 && (
          <select
            aria-label="Filter donor distribution map by city"
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="input-field max-w-[200px] py-2 text-xs font-semibold"
          >
            <option value="ALL">All Cities ({cityAggregates.length})</option>
            {cityAggregates.map((c) => (
              <option key={c.cityNormalized} value={c.cityNormalized}>
                {c.city} ({c.donorCount})
              </option>
            ))}
          </select>
        )}
      </div>

      <div className="mt-5">
        {loading ? (
          <div className="h-[300px] w-full animate-pulse rounded-2xl bg-cream" />
        ) : cityAggregates.length === 0 ? (
          <EmptyState
            compact
            icon={<Users className="h-5 w-5" />}
            title="No city-level donor data yet"
            description={
              isBackendConfigured
                ? 'Registered donor counts will appear automatically at city level once voluntary donors sign up.'
                : 'No fabricated markers are displayed. Deploy AWS Amplify Gen 2 & DynamoDB to visualize live city-level donor counts.'
            }
          />
        ) : (
          <div className="space-y-4">
            {plottable.length > 0 && !tileError ? (
              <div
                ref={mapRef}
                aria-label="City-level donor distribution map"
                className="h-[300px] w-full rounded-2xl border border-slate-200"
              />
            ) : null}

            <div className="grid gap-2.5 sm:grid-cols-2">
              {visibleAggregates.map((city) => (
                <div
                  key={city.cityNormalized}
                  className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-cream px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <p className="font-bold text-navy">{city.city}</p>
                    <p className="text-[11px] text-navy-muted">
                      {city.bloodGroups.map((g) => formatBloodGroup(g)).join(', ')}
                    </p>
                  </div>
                  <span className="tabular-nums rounded-full bg-rosewash px-2.5 py-1 font-bold text-crimson">
                    {city.donorCount}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
