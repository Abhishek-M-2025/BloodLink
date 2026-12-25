import { useState } from 'react';
import { Check, Copy, MessageCircle } from 'lucide-react';
import type { BloodRequestRecord } from '../types/bloodlink';
import { formatBloodGroup, REQUEST_STATUS_META } from '../utils/bloodGroups';

interface ShareableBriefButtonProps {
  request: BloodRequestRecord;
  compact?: boolean;
}

export function ShareableBriefButton({ request, compact = false }: ShareableBriefButtonProps) {
  const [copied, setCopied] = useState(false);

  const statusLabel = REQUEST_STATUS_META[request.status].label;
  const briefText = [
    `BloodLink Emergency Brief (${request.trackingCode})`,
    `Blood Group: ${formatBloodGroup(request.bloodGroup)} (${request.unitsRequired} ${
      request.unitsRequired === 1 ? 'unit' : 'units'
    })`,
    `Location: ${request.area}, ${request.city}`,
    `Hospital: ${request.hospitalName}`,
    `Urgency: ${request.urgency}`,
    `Status: ${statusLabel}`,
    `Coordinate via licensed hospital blood bank only.`,
  ].join('\n');

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(briefText)}`;

  return (
    <div className="inline-flex items-center gap-1.5">
      <button
        type="button"
        onClick={handleCopy}
        className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white font-semibold text-navy transition hover:border-crimson/40 hover:bg-rosewash hover:text-crimson ${
          compact ? 'px-2.5 py-1.5 text-[11px]' : 'px-3.5 py-2 text-xs'
        }`}
      >
        {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
        <span>{copied ? 'Copied Brief' : 'Copy Brief'}</span>
      </button>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Share ${request.trackingCode} on WhatsApp`}
        className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 font-semibold text-emerald-800 transition hover:bg-emerald-100 ${
          compact ? 'px-2.5 py-1.5 text-[11px]' : 'px-3.5 py-2 text-xs'
        }`}
      >
        <MessageCircle className="h-3.5 w-3.5" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
