import { motion } from 'framer-motion';
import {
  Activity,
  CloudOff,
  Database,
  Droplets,
  HeartPulse,
  MapPin,
  RefreshCw,
  Users,
} from 'lucide-react';
import type { ImpactStatistics } from '../types/bloodlink';
import { AnimatedCounter } from './AnimatedCounter';

interface LiveInsightsProps {
  stats: ImpactStatistics;
  loading: boolean;
  error: string | null;
  isBackendConfigured: boolean;
  lastCheckedAt?: string | null;
  onRefresh: () => void;
}

export function LiveInsights({
  stats,
  loading,
  error,
  isBackendConfigured,
  lastCheckedAt,
  onRefresh,
}: LiveInsightsProps) {
  const cards = [
    {
      label: 'Registered Donors',
      value: stats.registeredDonors,
      sublabel: `${stats.availableDonors} currently marked available`,
      icon: Users,
      iconClass: 'bg-rosewash text-crimson',
      valueClass: 'text-crimson',
    },
    {
      label: 'Active Blood Requests',
      value: stats.activeRequests,
      sublabel: `${stats.totalRequests} total submitted requests`,
      icon: HeartPulse,
      iconClass: 'bg-crimson text-white shadow-crimson',
      valueClass: 'text-navy',
    },
    {
      label: 'Available Blood Groups',
      value: stats.availableBloodGroups,
      sublabel: 'Unique groups among available donors (max 8)',
      icon: Droplets,
      iconClass: 'bg-rosewash text-crimson-deep',
      valueClass: 'text-crimson-deep',
    },
    {
      label: 'Cities Covered',
      value: stats.citiesCovered,
      sublabel: 'Unique normalized cities in DynamoDB',
      icon: MapPin,
      iconClass: 'bg-surface-muted text-navy',
      valueClass: 'text-navy',
    },
  ];

  return (
    <section id="insights" className="bg-cream py-14 sm:py-20">
      <div className="container-app">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">
              <Activity className="h-3.5 w-3.5" />
              <span>BloodLink Live Insights</span>
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Live platform{' '}
              <span className="font-serif font-medium italic text-crimson">metrics</span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-navy-muted sm:text-base">
              Every figure below is computed directly from Amazon DynamoDB records with no
              double-counting and no fabricated numbers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold ${
                isBackendConfigured && !error
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                  : 'border-amber-200 bg-amber-50 text-amber-900'
              }`}
            >
              {isBackendConfigured && !error ? (
                <>
                  <Database className="h-3.5 w-3.5" />
                  <span>Connected to Amplify Data</span>
                </>
              ) : (
                <>
                  <CloudOff className="h-3.5 w-3.5" />
                  <span>{error ? 'API Error' : 'Backend Not Connected'}</span>
                </>
              )}
            </span>

            <button
              type="button"
              onClick={onRefresh}
              disabled={loading}
              className="btn-secondary px-4 py-2 text-xs"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>{loading ? 'Checking API…' : 'Refresh'}</span>
            </button>
          </div>
        </div>

        {lastCheckedAt && !loading && (
          <p className="mt-3 text-right text-[11px] font-medium text-navy-muted">
            Last connectivity check: <span className="font-mono">{lastCheckedAt}</span> —{' '}
            {error
              ? 'API request returned an error'
              : isBackendConfigured
                ? 'Live Amplify Data API responded'
                : 'No amplify_outputs.json found (build-time config required after deploy)'}
          </p>
        )}

        {error && (
          <div
            role="alert"
            className="mt-6 rounded-2xl border border-crimson/25 bg-rosewash px-4 py-3.5 text-sm text-crimson"
          >
            <strong className="font-bold">Unable to load live statistics:</strong> {error}
          </div>
        )}

        {!isBackendConfigured && !loading && !error && (
          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/90 px-4 py-3 text-xs leading-relaxed text-amber-950">
            <strong className="font-semibold">Awaiting backend deployment:</strong> No{' '}
            <code className="rounded bg-amber-100 px-1 py-0.5 font-mono">amplify_outputs.json</code>{' '}
            configuration is detected yet, so all live metrics truthfully display{' '}
            <strong>0</strong> until AWS Amplify Gen 2 &amp; Amazon DynamoDB are deployed.
          </div>
        )}

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="rounded-3xl border border-crimson/12 bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:shadow-elevated"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-navy-muted">
                    {card.label}
                  </span>
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${card.iconClass}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                </div>

                {loading ? (
                  <div className="mt-5 h-10 w-20 animate-pulse rounded-xl bg-surface-muted" />
                ) : (
                  <p
                    className={`tabular-nums mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl ${card.valueClass}`}
                  >
                    <AnimatedCounter value={card.value} />
                  </p>
                )}

                <p className="mt-2.5 text-xs font-medium text-navy-muted">{card.sublabel}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
