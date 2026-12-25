import type { BloodGroupCode } from '../types/bloodlink';
import { BLOOD_GROUPS } from '../utils/bloodGroups';

interface BloodGroupSelectorProps {
  value: BloodGroupCode | '';
  onChange: (value: BloodGroupCode | '') => void;
  allowAll?: boolean;
  label?: string;
  error?: string;
  size?: 'sm' | 'md';
  idPrefix?: string;
}

export function BloodGroupSelector({
  value,
  onChange,
  allowAll = false,
  label,
  error,
  size = 'md',
  idPrefix = 'bg',
}: BloodGroupSelectorProps) {
  const buttonClasses = (selected: boolean) =>
    `inline-flex items-center justify-center rounded-xl border font-bold tracking-tight transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-1 ${
      size === 'sm' ? 'px-3 py-1.5 text-xs' : 'px-3 py-2.5 text-sm'
    } ${
      selected
        ? 'border-crimson bg-crimson text-white shadow-crimson'
        : 'border-slate-200 bg-white text-navy hover:border-crimson/40 hover:bg-crimson-soft/60 hover:text-crimson'
    }`;

  return (
    <div>
      {label && <span className="label-field">{label}</span>}
      <div
        role="radiogroup"
        aria-label={label ?? 'Blood group selection'}
        className={`grid gap-2 ${allowAll ? 'grid-cols-3 sm:grid-cols-5 lg:grid-cols-9' : 'grid-cols-4'}`}
      >
        {allowAll && (
          <button
            type="button"
            role="radio"
            id={`${idPrefix}-all`}
            aria-checked={value === ''}
            onClick={() => onChange('')}
            className={buttonClasses(value === '')}
          >
            All
          </button>
        )}
        {BLOOD_GROUPS.map((group) => {
          const isSelected = value === group.code;
          return (
            <button
              key={group.code}
              type="button"
              role="radio"
              id={`${idPrefix}-${group.code}`}
              aria-checked={isSelected}
              onClick={() => onChange(group.code)}
              className={buttonClasses(isSelected)}
            >
              {group.shortLabel}
            </button>
          );
        })}
      </div>
      {error && (
        <p role="alert" className="mt-1.5 text-xs font-medium text-crimson">
          {error}
        </p>
      )}
    </div>
  );
}
