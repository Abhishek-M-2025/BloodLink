import { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import { HeartPulse, MapPin } from 'lucide-react';
import type { RequestLocationAggregate } from '../types/bloodlink';
import {
  formatBloodGroup,
  REQUEST_STATUS_META,
  URGENCY_META,
} from '../utils/bloodGroups';
import { EmptyState } from './EmptyState';

interface BloodRequestMapProps {
  locationAggregates: RequestLocationAggregate[];
  loading: boolean;
  isBackendConfigured: boolean;
}

/**
 * MAP 2: Blood Request Map
 * - Displays ONLY real active requests from Amazon DynamoDB at safe city/area granularity.
 * - Uses city-level reference centroids only when a city matches (no invented exact addresses).
 * - Exposes zero requester phone numbers, emails, or private home locations.
 */
export function BloodRequestMap({
  locationAggregates,
  loading,
  isBackendConfigured,
}: BloodRequestMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const instanceRef = useRef<L.Map | null>(null);
  const layerRef = useRef<L.LayerGroup | null>(null);
  const [tileError, setTileError] = useState(false);

  const plottable = useMemo(
    () => locationAggregates.filter((loc) => loc.lat !== null && loc.lng !== null),
    [locationAggregates],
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

    // Group plotted markers by city centroid so multiple areas don't invent fake jitter coordinates
    const byCity = new Map<string, RequestLocationAggregate[]>();
    for (const loc of plottable) {
      const list = byCity.get(loc.cityNormalized) ?? [];
      list.push(loc);
      byCity.set(loc.cityNormalized, list);
    }

    byCity.forEach((locs) => {
      const first = locs[0];
      if (first.lat === null || first.lng === null) return;
      const point: L.LatLngExpression = [first.lat, first.lng];
      bounds.push(point);

      const allReqs = locs.flatMap((l) => l.requests);
      const hasCritical = allReqs.some((r) => r.urgency === 'CRITICAL');

      const marker = L.circleMarker(point, {
        radius: Math.min(22, 10 + allReqs.length * 2.5),
        fillColor: hasCritical ? '#8E0D20' : '#C51F36',
        color: '#FFFFFF',
        weight: 2.5,
        fillOpacity: 0.9,
      });

      const areas = Array.from(new Set(locs.map((l) => l.area))).join(', ');
      marker.bindPopup(
        `<div style="min-width:170px">
          <div style="font-weight:800;color:#14243A;font-size:13px">${first.city}</div>
          <div style="font-size:11px;color:#495C73;margin-top:2px">Areas: ${areas}</div>
          <div style="font-size:11px;color:#B5122A;font-weight:700;margin-top:4px">${allReqs.length} active ${
            allReqs.length === 1 ? 'request' : 'requests'
          }</div>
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
      <div>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-crimson">
          <HeartPulse className="h-3.5 w-3.5" />
          <span>Map 2 · City / Area Granularity</span>
        </span>
        <h3 className="mt-1 text-xl font-extrabold text-navy">Blood Request Map</h3>
        <p className="mt-1 text-xs text-navy-muted">
          Active requests only. Uses safe city-level markers without exposing contact details or
          home addresses.
        </p>
      </div>

      <div className="mt-5">
        {loading ? (
          <div className="h-[300px] w-full animate-pulse rounded-2xl bg-cream" />
        ) : locationAggregates.length === 0 ? (
          <EmptyState
            compact
            icon={<MapPin className="h-5 w-5" />}
            title="No active requests to map"
            description={
              isBackendConfigured
                ? 'Active emergency blood requests will appear here by city and area once submitted.'
                : 'No fabricated markers are displayed. Deploy AWS Amplify Gen 2 & DynamoDB to visualize live requests.'
            }
          />
        ) : (
          <div className="space-y-4">
            {plottable.length > 0 && !tileError ? (
              <div
                ref={mapRef}
                aria-label="Active blood request city-level map"
                className="h-[300px] w-full rounded-2xl border border-slate-200"
              />
            ) : null}

            <div className="max-h-[220px] space-y-2.5 overflow-y-auto pr-1">
              {locationAggregates.flatMap((loc) =>
                loc.requests.map((req) => (
                  <div
                    key={req.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-cream px-3.5 py-2.5 text-xs"
                  >
                    <div>
                      <p className="font-bold text-navy">
                        {formatBloodGroup(req.bloodGroup)} · {req.area}, {req.city}
                      </p>
                      <p className="text-[11px] text-navy-muted">
                        Status: {REQUEST_STATUS_META[req.status].label}
                      </p>
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                        URGENCY_META[req.urgency].badgeClass
                      }`}
                    >
                      {URGENCY_META[req.urgency].label}
                    </span>
                  </div>
                )),
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
