import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BarChart3, PieChart as PieIcon } from 'lucide-react';
import type {
  BloodGroupCountItem,
  RequestStatusCountItem,
} from '../types/bloodlink';
import { EmptyState } from './EmptyState';

interface AnalyticsChartsProps {
  bloodGroupCounts: BloodGroupCountItem[];
  requestStatusCounts: RequestStatusCountItem[];
  loading: boolean;
  isBackendConfigured: boolean;
}

export function AnalyticsCharts({
  bloodGroupCounts,
  requestStatusCounts,
  loading,
  isBackendConfigured,
}: AnalyticsChartsProps) {
  const totalDonors = bloodGroupCounts.reduce((acc, item) => acc + item.donors, 0);
  const totalRequests = requestStatusCounts.reduce((acc, item) => acc + item.count, 0);
  const nonZeroStatusData = requestStatusCounts.filter((item) => item.count > 0);

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container-app">
        <div className="max-w-2xl">
          <span className="eyebrow">
            <BarChart3 className="h-3.5 w-3.5" />
            <span>Analytics &amp; Charts</span>
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Real-time distribution &amp;{' '}
            <span className="font-serif font-medium italic text-crimson">request status</span>
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-navy-muted sm:text-base">
            Generated strictly from live Amazon DynamoDB records—no sample series or fabricated
            trends.
          </p>
        </div>

        <div className="mt-9 grid gap-6 lg:grid-cols-2">
          {/* CHART 1: Blood Group Distribution (Bar Chart) */}
          <div className="rounded-3xl border border-crimson/12 bg-cream p-6 shadow-soft">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="flex items-center gap-2 text-base font-extrabold text-navy">
                  <BarChart3 className="h-4 w-4 text-crimson" />
                  <span>Blood Group Distribution</span>
                </h3>
                <p className="mt-0.5 text-xs text-navy-muted">
                  Actual consented donor counts across A+ through O−
                </p>
              </div>
              <span className="tabular-nums rounded-full bg-white px-3 py-1 text-xs font-bold text-crimson shadow-soft">
                {totalDonors} total
              </span>
            </div>

            <div className="mt-5 h-[280px] w-full min-w-0">
              {loading ? (
                <div className="h-full w-full animate-pulse rounded-2xl bg-white/70" />
              ) : totalDonors === 0 ? (
                <div className="flex h-full items-center justify-center">
                  <EmptyState
                    compact
                    icon={<BarChart3 className="h-5 w-5" />}
                    title="No donor records yet"
                    description={
                      isBackendConfigured
                        ? 'Once voluntary donors register, their blood group distribution will appear here automatically.'
                        : 'Deploy AWS Amplify Gen 2 and connect DynamoDB to populate this live bar chart.'
                    }
                  />
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={bloodGroupCounts}
                    margin={{ top: 10, right: 12, left: -18, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                    <XAxis
                      dataKey="label"
                      tick={{ fontSize: 12, fill: '#14243A', fontWeight: 700 }}
                    />
                    <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#495C73' }} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: '12px',
                        border: '1px solid #FCE8EC',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="donors" name="Registered Donors" fill="#B5122A" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* CHART 2: Blood Request Status (Donut Chart) */}
          <div className="rounded-3xl border border-crimson/12 bg-cream p-6 shadow-soft">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="flex items-center gap-2 text-base font-extrabold text-navy">
                  <PieIcon className="h-4 w-4 text-crimson" />
                  <span>Blood Request Status</span>
                </h3>
                <p className="mt-0.5 text-xs text-navy-muted">
                  Pending, Donor Found, Appointment Scheduled, and Completed
                </p>
              </div>
              <span className="tabular-nums rounded-full bg-white px-3 py-1 text-xs font-bold text-navy shadow-soft">
                {totalRequests} total
              </span>
            </div>

            <div className="mt-5 h-[280px] w-full min-w-0">
              {loading ? (
                <div className="h-full w-full animate-pulse rounded-2xl bg-white/70" />
              ) : totalRequests === 0 ? (
                <div className="flex h-full items-center justify-center">
                  <EmptyState
                    compact
                    icon={<PieIcon className="h-5 w-5" />}
                    title="No blood requests yet"
                    description={
                      isBackendConfigured
                        ? 'Submitted emergency requests will populate this status breakdown automatically.'
                        : 'Deploy AWS Amplify Gen 2 and connect DynamoDB to populate this live donut chart.'
                    }
                  />
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={nonZeroStatusData}
                      dataKey="count"
                      nameKey="label"
                      cx="50%"
                      cy="50%"
                      innerRadius={64}
                      outerRadius={100}
                      paddingAngle={2}
                      stroke="none"
                    >
                      {nonZeroStatusData.map((entry) => (
                        <Cell key={entry.status} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        borderRadius: '12px',
                        border: '1px solid #FCE8EC',
                        fontSize: '12px',
                      }}
                    />
                    <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', fontWeight: 600 }} />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
