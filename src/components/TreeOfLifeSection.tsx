import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Heart, Sprout } from 'lucide-react';

const LEAF_NODES = [
  { cx: 200, cy: 112, r: 15, color: '#B5122A', delay: 1.05 },
  { cx: 158, cy: 132, r: 13, color: '#E63946', delay: 1.15 },
  { cx: 242, cy: 132, r: 13, color: '#E63946', delay: 1.18 },
  { cx: 126, cy: 162, r: 12, color: '#F48CA0', delay: 1.28 },
  { cx: 274, cy: 162, r: 12, color: '#F48CA0', delay: 1.32 },
  { cx: 146, cy: 102, r: 11, color: '#D62843', delay: 1.38 },
  { cx: 254, cy: 102, r: 11, color: '#D62843', delay: 1.4 },
  { cx: 178, cy: 84, r: 12, color: '#B5122A', delay: 1.45 },
  { cx: 222, cy: 84, r: 12, color: '#B5122A', delay: 1.48 },
  { cx: 200, cy: 66, r: 14, color: '#C51F36', delay: 1.52 },
  { cx: 112, cy: 134, r: 9, color: '#FCE8EC', delay: 1.58 },
  { cx: 288, cy: 134, r: 9, color: '#FCE8EC', delay: 1.6 },
  { cx: 168, cy: 164, r: 10, color: '#7BB6F0', delay: 1.65 },
  { cx: 232, cy: 164, r: 10, color: '#7BB6F0', delay: 1.68 },
];

const PARTICLES = [
  { x: 96, y: 118, delay: 0 },
  { x: 306, y: 112, delay: 0.7 },
  { x: 136, y: 66, delay: 1.2 },
  { x: 266, y: 64, delay: 0.4 },
  { x: 78, y: 176, delay: 1.6 },
  { x: 322, y: 174, delay: 0.9 },
];

export function TreeOfLifeSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReducedMotion = useReducedMotion();
  const active = prefersReducedMotion || inView;

  return (
    <section
      ref={ref}
      className="relative overflow-hidden py-16 sm:py-24"
      style={{
        background: 'linear-gradient(180deg, #FFFFFF 0%, #EAF4FF 52%, #FCE8EC 100%)',
      }}
    >
      <div className="container-app">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-crimson/20 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-crimson shadow-soft">
            <Sprout className="h-3.5 w-3.5" />
            <span>Visual Story · Not Live Data</span>
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-[2.75rem]">
            One Small Act. A Growing Circle of{' '}
            <span className="font-serif font-medium italic text-crimson">Hope.</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-navy-muted sm:text-base">
            Every voluntary donor who steps forward strengthens a quiet circle of readiness—helping
            communities support people in need when moments matter most.
          </p>
        </div>

        {/* Animated Growing Tree of Life SVG */}
        <div className="relative mx-auto mt-10 flex max-w-xl flex-col items-center">
          <div className="relative w-full rounded-[2rem] border border-white/90 bg-white/80 p-4 shadow-elevated backdrop-blur-sm sm:p-6">
            <svg
              viewBox="0 0 400 320"
              fill="none"
              role="img"
              aria-label="Animated Tree of Life illustration symbolizing community hope through voluntary blood donation"
              className="mx-auto h-auto w-full max-w-[440px]"
            >
              {/* Soft ground glow */}
              <ellipse cx="200" cy="286" rx="135" ry="18" fill="#EAF4FF" />
              <motion.ellipse
                cx="200"
                cy="286"
                rx="88"
                ry="10"
                fill="#FCE8EC"
                initial={{ opacity: 0, scaleX: 0.4 }}
                animate={active ? { opacity: 1, scaleX: 1 } : {}}
                transition={{ duration: 0.8 }}
              />

              {/* Subtle connecting circle arcs */}
              <motion.circle
                cx="200"
                cy="142"
                r="108"
                stroke="#CFE5FF"
                strokeWidth="1.5"
                strokeDasharray="6 6"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={active ? { pathLength: 1, opacity: 0.9 } : {}}
                transition={{ duration: 1.4, delay: 0.6 }}
              />

              {/* Trunk growing upward first */}
              <motion.path
                d="M192 286 C192 248 190 218 195 178 C197 162 200 148 200 132 C200 148 203 162 205 178 C210 218 208 248 208 286 Z"
                fill="#14243A"
                style={{ originY: '286px' }}
                initial={{ scaleY: 0, opacity: 0 }}
                animate={active ? { scaleY: 1, opacity: 1 } : {}}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Branches extending outward */}
              {[
                'M200 198 C178 182 152 174 126 164',
                'M200 198 C222 182 248 174 274 164',
                'M200 176 C178 156 156 142 132 132',
                'M200 176 C222 156 244 142 268 132',
                'M200 156 C182 136 164 118 148 102',
                'M200 156 C218 136 236 118 252 102',
                'M200 140 C192 118 186 102 178 86',
                'M200 140 C208 118 214 102 222 86',
                'M200 136 L200 68',
              ].map((d, idx) => (
                <motion.path
                  key={d}
                  d={d}
                  stroke="#14243A"
                  strokeWidth={idx < 2 ? 4.5 : 3.2}
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={active ? { pathLength: 1 } : {}}
                  transition={{ duration: 0.7, delay: 0.52 + idx * 0.06, ease: 'easeOut' }}
                />
              ))}

              {/* Progressive Leaves */}
              {LEAF_NODES.map((leaf, idx) => (
                <motion.circle
                  key={`${leaf.cx}-${leaf.cy}-${idx}`}
                  cx={leaf.cx}
                  cy={leaf.cy}
                  r={leaf.r}
                  fill={leaf.color}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={active ? { scale: 1, opacity: 0.92 } : {}}
                  transition={{
                    type: 'spring',
                    stiffness: 220,
                    damping: 18,
                    delay: leaf.delay,
                  }}
                />
              ))}

              {/* Tiny floating heart accents in canopy */}
              {[
                { x: 194, y: 105, scale: 0.7 },
                { x: 152, y: 126, scale: 0.55 },
                { x: 238, y: 126, scale: 0.55 },
              ].map((h, i) => (
                <motion.path
                  key={i}
                  d="M8 14s-6-3.7-6-8a3.5 3.5 0 0 1 6-2.4A3.5 3.5 0 0 1 14 6c0 4.3-6 8-6 8z"
                  fill="#FFFFFF"
                  transform={`translate(${h.x}, ${h.y}) scale(${h.scale})`}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={active ? { opacity: 1, scale: h.scale } : {}}
                  transition={{ delay: 1.55 + i * 0.12, duration: 0.45 }}
                />
              ))}

              {/* Subtle glowing floating particles */}
              {PARTICLES.map((p, idx) => (
                <motion.circle
                  key={idx}
                  cx={p.x}
                  cy={p.y}
                  r="3.2"
                  fill={idx % 2 === 0 ? '#E63946' : '#7BB6F0'}
                  initial={{ opacity: 0 }}
                  animate={
                    active
                      ? {
                          opacity: [0.25, 0.85, 0.25],
                          y: [0, -8, 0],
                        }
                      : {}
                  }
                  transition={{
                    duration: 3.4,
                    delay: p.delay,
                    repeat: prefersReducedMotion ? 0 : Infinity,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </svg>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 border-t border-slate-100 pt-4 text-xs font-semibold text-navy-muted">
              <span className="inline-flex items-center gap-1.5">
                <Heart className="h-3.5 w-3.5 text-crimson fill-crimson/20" />
                Voluntary Compassion
              </span>
              <span className="h-1 w-1 rounded-full bg-slate-300" />
              <span>Community Readiness</span>
              <span className="h-1 w-1 rounded-full bg-slate-300" />
              <span>Symbolic Illustration Only</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
