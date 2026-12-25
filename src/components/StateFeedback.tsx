import { AlertCircle, Database, RefreshCw } from 'lucide-react';
import type { ReactNode } from 'react';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
  compact?: boolean;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  compact = false,
}: EmptyStateProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-2xl border border-dashed border-crimson/25 bg-white text-center shadow-soft ${
        compact ? 'px-5 py-9' : 'px-6 py-14'
      }`}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rosewash text-crimson ring-1 ring-crimson/15">
        {icon ?? <Database className="h-5 w-5" />}
      </div>
      <h3 className="mt-4 text-base font-bold text-navy">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm leading-relaxed text-navy-muted">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

interface LoadingStateProps {
  label?: string;
  rows?: number;
}

export function LoadingState({ label = 'Updating live network…', rows = 3 }: LoadingStateProps) {
  return (
    <div className="space-y-4" role="status" aria-live="polite">
      <div className="flex items-center justify-center gap-2.5 py-2 text-sm font-medium text-navy-muted">
        <RefreshCw className="h-4 w-4 animate-spin text-crimson" />
        <span>{label}</span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: rows }).map((_, idx) => (
          <div
            key={idx}
            className="animate-pulse rounded-2xl border border-slate-200/80 bg-white p-5 shadow-soft"
          >
            <div className="flex items-center justify-between">
              <div className="h-11 w-14 rounded-xl bg-rosewash" />
              <div className="h-6 w-20 rounded-full bg-surface-muted" />
            </div>
            <div className="mt-4 h-4 w-2/3 rounded bg-surface-muted" />
            <div className="mt-2 h-3.5 w-1/2 rounded bg-surface-muted" />
            <div className="mt-5 h-9 w-full rounded-xl bg-surface-muted" />
          </div>
        ))}
      </div>
    </div>
  );
}

interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = 'Unable to refresh records',
  message,
  onRetry,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-crimson/20 bg-rosewash/70 p-6 text-center"
    >
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-white text-crimson shadow-soft">
        <AlertCircle className="h-5 w-5" />
      </div>
      <h3 className="mt-3 text-base font-bold text-navy">{title}</h3>
      <p className="mx-auto mt-1 max-w-lg text-sm text-navy-muted">{message}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className="btn-secondary mt-4 px-4 py-2">
          <RefreshCw className="h-4 w-4" />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
}

export function BackendStatusBanner({ isConnected }: { isConnected: boolean }) {
  if (isConnected) return null;

  return (
    <div className="rounded-2xl border border-amber-200/90 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-950 sm:text-sm">
      <strong className="font-semibold">Backend not connected yet.</strong> BloodLink displays real
      data from AWS Amplify Gen 2 &amp; Amazon DynamoDB only—no sample donors or fake statistics are
      shown. Deploy the backend and generate{' '}
      <code className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-xs text-amber-900">
        amplify_outputs.json
      </code>{' '}
      to enable live reads and writes.
    </div>
  );
}
