import { motion } from 'framer-motion';
import {
  Activity,
  Droplets,
  HardDrive,
  HeartPulse,
  MapPin,
  RefreshCw,
  Users,
} from 'lucide-react';
import type { ImpactStatistics } from '../types/bloodlink';
import { AnimatedCounter } from './AnimatedCounter';
import { DemoModeBanner } from './DemoModeBanner';

interface LiveInsightsProps {
  stats: ImpactStatistics;
  loading: boolean;
  error: string | null;
  lastCheckedAt?: string | null;
  onRefresh: () => void;
}

export function LiveInsights({
  stats,
  loading,
  error,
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
      sublabel: `${stats.totalRequests} total (${stats.fulfilledRequests} fulfilled)`,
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
      sublabel: 'Unique cities in local demo dataset',
      icon: MapPin,
      iconClass: 'bg-iceblue text-iceblue-accent',
      valueClass: 'text-navy',
    },
  ];

  return (
    <section id="insights" className="bg-cream py-14 sm:py-20">
      <div className="container-app">
        <div className="mb-7">
          <DemoModeBanner />
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">
              <Activity className="h-3.5 w-3.5" />
              <span>Demo Insights Dashboard</span>
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Platform{' '}
              <span className="font-serif font-medium italic text-crimson">statistics</span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-navy-muted sm:text-base">
              Calculated directly from your browser&apos;s localStorage dataset—updates instantly
              when you register a donor, submit a request, toggle availability, or reset demo data.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-iceblue-border bg-white px-3 py-1.5 text-xs font-bold text-navy shadow-soft">
              <HardDrive className="h-3.5 w-3.5 text-iceblue-accent" />
              <span>Local Storage Active</span>
            </span>

            <button
              type="button"
              onClick={onRefresh}
              disabled={loading}
              className="btn-secondary px-4 py-2 text-xs"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>{loading ? 'Refreshing…' : 'Refresh'}</span>
            </button>
          </div>
        </div>

        {lastCheckedAt && !loading && (
          <p className="mt-3 text-right text-[11px] font-medium text-navy-muted">
            Refreshed from localStorage at <span className="font-mono">{lastCheckedAt}</span>
          </p>
        )}

        {error && (
          <div
            role="alert"
            className="mt-6 rounded-2xl border border-crimson/25 bg-rosewash px-4 py-3.5 text-sm text-crimson"
          >
            {error}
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

                <p
                  className={`tabular-nums mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl ${card.valueClass}`}
                >
                  <AnimatedCounter value={card.value} />
                </p>

                <p className="mt-2.5 text-xs font-medium text-navy-muted">{card.sublabel}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
