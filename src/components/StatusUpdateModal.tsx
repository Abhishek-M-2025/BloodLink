import { AnimatePresence, motion } from 'framer-motion';
import { Lock, ShieldCheck, X } from 'lucide-react';
import type { BloodRequestRecord } from '../types/bloodlink';
import { formatBloodGroup, REQUEST_STATUS_META } from '../utils/bloodGroups';

interface StatusUpdateModalProps {
  request: BloodRequestRecord | null;
  onClose: () => void;
}

/**
 * Displays backend-enforced authorization policy for BloodRequest status changes.
 * Arbitrary public updates/deletes and insecure client-side PIN checks were removed
 * from both the Amplify Data schema and the frontend.
 */
export function StatusUpdateModal({ request, onClose }: StatusUpdateModalProps) {
  if (!request) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-label="Request status authorization details"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-navy/55 backdrop-blur-sm"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 10 }}
          transition={{ duration: 0.2 }}
          className="relative z-10 w-full max-w-lg rounded-3xl bg-white p-6 shadow-elevated sm:p-7"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-bold tracking-wider text-crimson">
                {request.trackingCode} · {formatBloodGroup(request.bloodGroup)}
              </p>
              <h3 className="mt-1 text-xl font-extrabold text-navy">Protected Status Updates</h3>
              <p className="mt-0.5 text-xs text-navy-muted">
                Current Status: <strong>{REQUEST_STATUS_META[request.status].label}</strong>
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="rounded-xl p-1.5 text-slate-400 transition hover:bg-surface-muted hover:text-navy"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-5 space-y-4 text-sm leading-relaxed text-navy-muted">
            <div className="flex items-start gap-3 rounded-2xl border border-crimson/15 bg-rosewash/70 p-4 text-navy">
              <Lock className="mt-0.5 h-5 w-5 shrink-0 text-crimson" />
              <p className="text-xs leading-relaxed">
                <strong>Public edits are disabled at the backend layer.</strong> In{' '}
                <code className="font-mono text-[11px]">amplify/data/resource.ts</code>,{' '}
                <code className="font-mono text-[11px]">BloodRequest</code> allows{' '}
                <code className="font-mono text-[11px]">create</code> and{' '}
                <code className="font-mono text-[11px]">read</code> only for public API keys, and{' '}
                <code className="font-mono text-[11px]">RequestStatusEvent</code> is{' '}
                <code className="font-mono text-[11px]">read</code>-only.
              </p>
            </div>

            <p className="text-xs leading-relaxed">
              Because this MVP intentionally uses only <strong>AWS Amplify Gen 2</strong> and{' '}
              <strong>Amazon DynamoDB</strong> (without Cognito or Lambda), client-side password/PIN
              checks were removed so status transitions cannot be spoofed by arbitrary visitors.
            </p>

            <div className="flex items-start gap-2.5 rounded-2xl bg-cream p-3.5 text-xs text-navy-muted">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
              <span>
                Authorized coordinators can update <code className="font-mono">status</code> and
                append timeline records via AWS IAM in the DynamoDB Console until authenticated
                self-service login is approved.
              </span>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button type="button" onClick={onClose} className="btn-navy px-5 py-2.5">
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
