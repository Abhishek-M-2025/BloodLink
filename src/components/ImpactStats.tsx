import { motion } from 'framer-motion';
import { CheckCircle2, HeartPulse, RefreshCw, ShieldCheck, Users } from 'lucide-react';
import type { ImpactStatistics } from '../types/bloodlink';
import { AnimatedCounter } from './AnimatedCounter';

interface ImpactStatsProps {
  stats: ImpactStatistics;
  loading: boolean;
  error: string | null;
  onRefresh: () => void;
}

export function ImpactStats({ stats, loading, error, onRefresh }: ImpactStatsProps) {
  const cards = [
    {
      label: 'Registered Donors',
      value: stats.registeredDonors,
      sublabel: `${stats.availableDonors} ready to coordinate`,
      icon: Users,
      iconBg: 'bg-rosewash text-crimson',
      valueColor: 'text-crimson',
    },
    {
      label: 'Blood Requests Coordinated',
      value: stats.totalRequests,
      sublabel: `${stats.activeRequests} actively being matched`,
      icon: HeartPulse,
      iconBg: 'bg-crimson text-white shadow-crimson',
      valueColor: 'text-navy',
    },
    {
      label: 'Completed Fulfillments',
      value: stats.completedRequests,
      sublabel: 'Closed via licensed blood banks',
      icon: CheckCircle2,
      iconBg: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
      valueColor: 'text-emerald-700',
    },
  ];

  return (
    <section className="bg-cream pb-16 pt-4 sm:pb-20">
      <div className="container-app">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Live Impact Snapshot</span>
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
              Trusted coordination across{' '}
              <span className="font-serif font-medium italic text-crimson">localities</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            className="btn-secondary self-start px-4 py-2 text-xs sm:self-auto"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh Stats</span>
          </button>
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-crimson/20 bg-rosewash px-4 py-3 text-xs font-medium text-crimson">
            {error}
          </div>
        )}

        <div className="mt-7 grid gap-5 sm:grid-cols-3">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.42, delay: index * 0.08 }}
                whileHover={{ y: -4 }}
                className="rounded-3xl border border-crimson/12 bg-white p-6 shadow-soft transition-shadow hover:shadow-elevated sm:p-7"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-navy-muted">
                    {card.label}
                  </span>
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${card.iconBg}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
                <p
                  className={`tabular-nums mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl ${card.valueColor}`}
                >
                  <AnimatedCounter value={card.value} />
                </p>
                <p className="mt-2 text-xs font-medium text-navy-muted">{card.sublabel}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
