import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';

interface IntroAnimationProps {
  onComplete: () => void;
}

type IntroPhase = 'reveal' | 'curtain' | 'done';

/**
 * Fast cinematic intro sequence (~2.25s total, once per session via sessionStorage):
 * - Deep crimson velvet curtains (#8E0D20 -> #B5122A) part from center
 * - Sleek animated syringe/medical line & glowing crimson blood drop SVG with heartbeat scale
 * - Smooth fade/zoom transition into the Hero section + Skip Intro button
 */
export function IntroAnimation({ onComplete }: IntroAnimationProps) {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<IntroPhase>('reveal');

  useEffect(() => {
    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    const curtainTimer = window.setTimeout(() => setPhase('curtain'), 980);
    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 2250);

    return () => {
      window.clearTimeout(curtainTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete, prefersReducedMotion]);

  if (prefersReducedMotion || phase === 'done') {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-label="BloodLink introduction"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.04 }}
        transition={{ duration: 0.35 }}
        className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
        style={{
          background: 'radial-gradient(circle at center, #B5122A 0%, #8E0D20 55%, #5A0614 100%)',
        }}
      >
        {/* Subtle center spotlight behind curtains */}
        <motion.div
          animate={{ opacity: phase === 'curtain' ? 0 : 1 }}
          transition={{ duration: 0.45 }}
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at center, rgba(255,214,221,0.22) 0%, rgba(181,18,42,0.5) 45%, rgba(90,6,20,0.92) 100%)',
          }}
        />

        {/* Deep Crimson Velvet Curtains (#8E0D20 -> #B5122A) */}
        <motion.div
          aria-hidden="true"
          initial={{ x: '0%' }}
          animate={{ x: phase === 'curtain' ? '-103%' : '0%' }}
          transition={{ duration: 0.95, ease: [0.77, 0, 0.175, 1] }}
          className="curtain-left pointer-events-none absolute inset-y-0 left-0 w-1/2"
        />
        <motion.div
          aria-hidden="true"
          initial={{ x: '0%' }}
          animate={{ x: phase === 'curtain' ? '103%' : '0%' }}
          transition={{ duration: 0.95, ease: [0.77, 0, 0.175, 1] }}
          className="curtain-right pointer-events-none absolute inset-y-0 right-0 w-1/2"
        />

        {/* Subtle glowing center seam */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: phase === 'curtain' ? 0 : 0.38 }}
          transition={{ duration: 0.2 }}
          className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-rose-100/70"
        />

        {/* Animated Syringe / Medical Line & Glowing Blood Drop SVG Scene */}
        <motion.div
          animate={{
            opacity: phase === 'curtain' ? 0 : 1,
            scale: phase === 'curtain' ? 1.12 : 1,
          }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex flex-col items-center px-6 text-center"
        >
          <div className="relative flex h-28 w-56 items-center justify-center">
            {/* Soft heartbeat glow behind drop */}
            <motion.span
              aria-hidden="true"
              animate={{ scale: [0.82, 1.38, 0.82], opacity: [0.35, 0.65, 0.35] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute h-20 w-20 rounded-full bg-rose-200/35 blur-xl"
            />

            <svg
              viewBox="0 0 220 96"
              fill="none"
              aria-hidden="true"
              className="relative h-24 w-56 drop-shadow-[0_10px_28px_rgba(0,0,0,0.3)]"
            >
              {/* Sleek minimal medical infusion / pulse line */}
              <motion.path
                d="M12 48 H64 L78 28 L94 68 L108 48 H152"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.72, ease: 'easeInOut' }}
              />

              {/* Glowing flow dot traveling along medical line */}
              <motion.circle
                cx="12"
                cy="48"
                r="3.8"
                fill="#FFFFFF"
                initial={{ cx: 12, opacity: 0 }}
                animate={{ cx: [12, 152], opacity: [0, 1, 1, 0] }}
                transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/* Minimal stylized infusion vial / syringe barrel (reassuring & clean) */}
              <g transform="translate(152, 29)">
                <rect
                  x="0"
                  y="9"
                  width="36"
                  height="20"
                  rx="6"
                  fill="rgba(255,255,255,0.16)"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <motion.rect
                  x="4"
                  y="13"
                  height="12"
                  rx="3.5"
                  fill="#FFFFFF"
                  initial={{ width: 6 }}
                  animate={{ width: [8, 26, 20] }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                />
                <line x1="36" y1="19" x2="46" y2="19" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
                <line x1="46" y1="12" x2="46" y2="26" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
              </g>

              {/* Heartbeat-pulsing crimson/white drop */}
              <motion.g
                style={{ originX: '110px', originY: '48px' }}
                initial={{ scale: 0.65, opacity: 0 }}
                animate={{ scale: [0.65, 1.12, 1, 1.07, 1], opacity: 1 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              >
                <circle cx="110" cy="48" r="21" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
                <path
                  d="M110 34C110 34 100.5 44.8 100.5 51.3C100.5 56.8 104.8 61 110 61C115.2 61 119.5 56.8 119.5 51.3C119.5 44.8 110 34 110 34Z"
                  fill="#FFFFFF"
                />
                <path
                  d="M105.5 51.5C105.5 54 107.4 56 109.8 56"
                  stroke="#B5122A"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
              </motion.g>
            </svg>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2"
          >
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Blood<span className="font-serif font-normal italic text-rose-100">Link</span>
            </h1>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-rose-100/90 sm:text-xs">
              Connecting Blood Donors. Saving Lives.
            </p>
          </motion.div>
        </motion.div>

        {/* Subtle Skip Intro button */}
        <button
          type="button"
          onClick={() => {
            setPhase('done');
            onComplete();
          }}
          className="fixed right-4 top-4 z-20 inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/30 bg-black/20 px-4 py-2 text-xs font-semibold tracking-wide text-white backdrop-blur-md transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-6 sm:top-6"
        >
          <span>Skip Intro</span>
          <X className="h-3.5 w-3.5" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
