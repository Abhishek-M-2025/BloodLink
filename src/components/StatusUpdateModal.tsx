import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RefreshCw, X } from 'lucide-react';
import { updateBloodRequestStatus } from '../services/bloodlinkService';
import type { BloodRequestRecord, RequestStatus } from '../types/bloodlink';
import { formatBloodGroup, REQUEST_STATUS_STEPS } from '../utils/bloodGroups';

interface StatusUpdateModalProps {
  request: BloodRequestRecord | null;
  onClose: () => void;
  onUpdated?: (updated: BloodRequestRecord) => void;
}

export function StatusUpdateModal({ request, onClose, onUpdated }: StatusUpdateModalProps) {
  const [nextStatus, setNextStatus] = useState<RequestStatus>(request?.status ?? 'PENDING');
  const [note, setNote] = useState('');
  const [updatedBy, setUpdatedBy] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (request) {
      setNextStatus(request.status);
      setNote('');
      setUpdatedBy('');
      setError(null);
    }
  }, [request]);

  if (!request) return null;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!request) return;
    setError(null);
    setSubmitting(true);

    const res = await updateBloodRequestStatus({
      id: request.id,
      nextStatus,
      note,
      updatedByLabel: updatedBy || 'Local Demo Coordinator',
    });

    setSubmitting(false);

    if (res.error || !res.data) {
      setError(res.error ?? 'Failed to update status.');
      return;
    }

    onUpdated?.(res.data);
    onClose();
  }

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-label="Update blood request status"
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
              <h3 className="mt-1 text-xl font-extrabold text-navy">Update Request Status</h3>
              <p className="mt-0.5 text-xs text-navy-muted">{request.hospitalName}</p>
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

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-crimson/25 bg-rosewash px-3.5 py-2.5 text-xs font-medium text-crimson"
              >
                {error}
              </div>
            )}

            <div>
              <label htmlFor="modal-next-status" className="label-field">
                New Status *
              </label>
              <select
                id="modal-next-status"
                value={nextStatus}
                onChange={(e) => setNextStatus(e.target.value as RequestStatus)}
                className="input-field"
              >
                {REQUEST_STATUS_STEPS.map((step) => (
                  <option key={step.status} value={step.status}>
                    {step.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="modal-updated-by" className="label-field">
                Updated By (Optional)
              </label>
              <input
                id="modal-updated-by"
                type="text"
                value={updatedBy}
                onChange={(e) => setUpdatedBy(e.target.value)}
                placeholder="e.g. Demo Coordinator"
                className="input-field"
              />
            </div>

            <div>
              <label htmlFor="modal-note" className="label-field">
                Timeline Note (Optional)
              </label>
              <textarea
                id="modal-note"
                rows={2}
                maxLength={240}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Brief update added to the Request Tracker timeline"
                className="input-field resize-none"
              />
            </div>

            <p className="rounded-xl bg-iceblue-soft px-3 py-2 text-[11px] font-medium text-navy">
              Saved immediately in browser localStorage and reflected across charts, maps, and the
              Request Tracker.
            </p>

            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button type="button" onClick={onClose} className="btn-secondary px-4 py-2.5">
                Cancel
              </button>
              <button type="submit" disabled={submitting} className="btn-primary px-5 py-2.5">
                <RefreshCw className={`h-4 w-4 ${submitting ? 'animate-spin' : ''}`} />
                <span>{submitting ? 'Saving…' : 'Save Status'}</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
