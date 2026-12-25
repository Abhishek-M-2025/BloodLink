import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowRight, Droplet, Heart, HeartHandshake } from 'lucide-react';

export function DonationBoxSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReducedMotion = useReducedMotion();
  const opened = prefersReducedMotion || inView;

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-white py-16 sm:py-24"
    >
      <div className="container-app">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-crimson/15 bg-gradient-to-br from-cream via-white to-iceblue p-8 shadow-elevated sm:p-12">
          <div className="grid items-center gap-10 md:grid-cols-12">
            {/* Animated Opening Hope Box */}
            <div className="relative flex items-center justify-center md:col-span-5">
              <div className="relative flex h-64 w-64 items-end justify-center">
                {/* Soft emerging light beam */}
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0, scaleY: 0.2 }}
                  animate={opened ? { opacity: 0.85, scaleY: 1 } : {}}
                  transition={{ duration: 0.85, delay: 0.55 }}
                  style={{ originY: '100%' }}
                  className="pointer-events-none absolute bottom-24 h-40 w-36 rounded-t-full bg-gradient-to-t from-rosewash via-iceblue to-transparent blur-md"
                />

                {/* Emerging floating Heart, Blood Drop, Helping Hand icons */}
                <motion.div
                  initial={{ opacity: 0, y: 24, scale: 0.6 }}
                  animate={opened ? { opacity: 1, y: -64, scale: 1 } : {}}
                  transition={{ duration: 0.75, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute bottom-24 flex h-11 w-11 items-center justify-center rounded-2xl bg-crimson text-white shadow-crimson"
                >
                  <Droplet className="h-5 w-5 fill-white/30" />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 0, y: 20, scale: 0.6 }}
                  animate={opened ? { opacity: 1, x: -56, y: -34, scale: 1 } : {}}
                  transition={{ duration: 0.75, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute bottom-24 flex h-10 w-10 items-center justify-center rounded-2xl border border-iceblue-border bg-white text-iceblue-accent shadow-soft"
                >
                  <HeartHandshake className="h-5 w-5" />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 0, y: 20, scale: 0.6 }}
                  animate={opened ? { opacity: 1, x: 56, y: -38, scale: 1 } : {}}
                  transition={{ duration: 0.75, delay: 0.82, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute bottom-24 flex h-10 w-10 items-center justify-center rounded-2xl bg-rosewash text-crimson shadow-soft ring-1 ring-crimson/15"
                >
                  <Heart className="h-5 w-5 fill-crimson/25" />
                </motion.div>

                {/* Hope Box SVG */}
                <svg
                  viewBox="0 0 220 170"
                  fill="none"
                  role="img"
                  aria-label="Opening hope box visual illustration symbolizing generosity"
                  className="relative z-10 h-44 w-56"
                >
                  {/* Box Shadow */}
                  <ellipse cx="110" cy="154" rx="76" ry="10" fill="#E2E8F0" opacity="0.7" />

                  {/* Box Body */}
                  <rect x="44" y="76" width="132" height="74" rx="12" fill="#B5122A" />
                  <rect x="100" y="76" width="20" height="74" fill="#FFFFFF" opacity="0.92" />
                  <rect x="44" y="106" width="132" height="14" fill="#FFFFFF" opacity="0.2" />

                  {/* Animated hinged Lid */}
                  <motion.g
                    style={{ originX: '44px', originY: '76px' }}
                    initial={{ rotate: 0, y: 0 }}
                    animate={opened ? { rotate: -34, y: -12 } : {}}
                    transition={{ duration: 0.78, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <rect x="36" y="54" width="148" height="24" rx="8" fill="#8E0D20" />
                    <rect x="100" y="54" width="20" height="24" fill="#EAF4FF" />
                    <path
                      d="M110 54 C96 34 78 38 86 54 Z"
                      fill="#EAF4FF"
                    />
                    <path
                      d="M110 54 C124 34 142 38 134 54 Z"
                      fill="#EAF4FF"
                    />
                  </motion.g>
                </svg>
              </div>
            </div>

            {/* Revealed Message & CTA */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={opened ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.5 }}
              className="md:col-span-7"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-iceblue-border bg-iceblue px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-navy">
                Visual Storytelling
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                Every Drop Begins With Someone Who{' '}
                <span className="font-serif font-medium italic text-crimson">Cares.</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-navy-muted sm:text-base">
                Generosity does not require a grand gesture—just a willingness to register, stay
                reachable through proper channels, and donate safely at a licensed hospital or
                blood bank when called upon.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link to="/donate" className="btn-primary px-6 py-3">
                  <span>Explore Donor Registration</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <p className="mt-4 text-[11px] leading-relaxed text-slate-500">
                Illustrative animation symbolizing generosity and community support—actual blood
                donation and storage happen strictly at licensed medical facilities.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
