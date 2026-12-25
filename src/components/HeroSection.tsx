import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  Droplet,
  HeartHandshake,
  HeartPulse,
  MapPin,
  Search,
  Sparkles,
  Users,
} from 'lucide-react';
import type { BloodGroupCode } from '../types/bloodlink';
import { BLOOD_GROUPS } from '../utils/bloodGroups';

export function HeroSection() {
  const navigate = useNavigate();
  const [bloodGroup, setBloodGroup] = useState<BloodGroupCode | ''>('');
  const [location, setLocation] = useState('');
  const [urgentOnly, setUrgentOnly] = useState(false);

  function handleQuickSearch(e: FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (bloodGroup) params.set('group', bloodGroup);
    if (location.trim()) {
      const parts = location
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      if (parts.length >= 2) {
        params.set('area', parts[0]);
        params.set('city', parts[1]);
      } else {
        params.set('city', parts[0]);
      }
    }

    if (urgentOnly) {
      params.set('urgency', 'CRITICAL');
      navigate(`/blood-requests?${params.toString()}`);
      return;
    }

    const qs = params.toString();
    navigate(qs ? `/find-donors?${qs}` : '/find-donors');
  }

  return (
    <section
      className="relative overflow-hidden pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16"
      style={{
        background:
          'linear-gradient(125deg, #FFFFFF 0%, #EAF4FF 44%, #F8F5F3 72%, #FCE8EC 100%)',
      }}
    >
      {/* Subtle soft decorative halos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-iceblue blur-3xl opacity-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-rosewash blur-3xl opacity-85"
      />

      <div className="container-app relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Side — Balanced Red + Light Ice Blue Composition */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-crimson/20 bg-white px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-crimson shadow-soft">
              <HeartHandshake className="h-3.5 w-3.5 text-crimson" />
              <span>A Community That Cares</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-navy sm:text-5xl lg:text-[3.55rem]">
              A{' '}
              <span className="inline-block rounded-2xl bg-crimson px-3.5 py-0.5 text-white shadow-crimson">
                Drop of Blood.
              </span>
              <br className="hidden sm:block" /> A World of{' '}
              <span className="inline-block rounded-2xl border border-iceblue-border bg-iceblue px-3.5 py-0.5 font-serif font-medium italic text-navy">
                Hope.
              </span>
            </h1>

            <p className="mt-5 font-serif text-xl font-medium italic text-crimson sm:text-2xl">
              Be Someone&apos;s Lifeline.
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-navy-muted sm:text-[17px]">
              Find potential voluntary blood donors by blood group, city, and area—or share an
              emergency request clearly and privately. Coordination is simple, calm, and always
              directed toward licensed hospitals and blood banks.
            </p>

            {/* Dual Prominent CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link to="/find-donors" className="btn-primary px-7 py-3.5 text-[15px]">
                <Search className="h-4 w-4" />
                <span>Find a Donor</span>
              </Link>
              <Link
                to="/blood-requests?action=new"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-iceblue-border bg-white px-7 py-3.5 text-[15px] font-bold text-navy shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-crimson/35 hover:bg-rosewash/50 hover:text-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2"
              >
                <HeartPulse className="h-4 w-4 text-crimson" />
                <span>Request Blood</span>
              </Link>
            </div>

            {/* Small Feature Pill Labels */}
            <div className="mt-7 flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-iceblue-border bg-iceblue px-3.5 py-1.5 text-xs font-bold text-navy">
                <Users className="h-3.5 w-3.5 text-iceblue-accent" />
                <span>Community Driven</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-crimson/15 bg-rosewash px-3.5 py-1.5 text-xs font-bold text-crimson">
                <Droplet className="h-3.5 w-3.5 fill-crimson/20" />
                <span>Blood Group Search</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-navy">
                <Sparkles className="h-3.5 w-3.5 text-crimson" />
                <span>Emergency Requests</span>
              </span>
            </div>
          </motion.div>

          {/* Right Side — Larger Prominent Rounded Image Frame + Non-Fake Floating UI Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="relative mx-auto w-full max-w-[600px]">
              {/* Soft ice-blue offset backdrop card */}
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 left-5 top-5 rounded-[2rem] border border-iceblue-border bg-iceblue/90"
              />

              {/* Main Large Rounded Image Frame */}
              <div className="relative overflow-hidden rounded-[2rem] border-[5px] border-white bg-white shadow-[0_24px_60px_-18px_rgba(20,36,58,0.22)]">
                <img
                  src="/images/donor-nurse.jpg"
                  alt="Healthcare nurse gently caring for a voluntary blood donor in a sunlit clinic"
                  className="aspect-[4/3] w-full object-cover sm:aspect-[5/4]"
                  onError={(e) => {
                    e.currentTarget.src = '/images/hero-donation.jpg';
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy/35 via-transparent to-transparent"
                />
              </div>

              {/* Floating Decorative UI Card 1 — Blood Group Badge (NO fake counts!) */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-2 top-6 rounded-2xl border border-iceblue-border bg-white/95 px-3.5 py-2.5 shadow-elevated backdrop-blur-md sm:-left-6 sm:top-8"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-crimson text-xs font-extrabold text-white shadow-crimson">
                    O−
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-navy-muted">
                      Compatibility Guide
                    </p>
                    <p className="text-xs font-extrabold text-navy">A+ to O− Filter</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Decorative UI Card 2 — Illustrative Search Illustration */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-5 right-3 rounded-2xl border border-crimson/15 bg-white/95 px-4 py-3 shadow-elevated backdrop-blur-md sm:-right-4 sm:bottom-6"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-iceblue text-iceblue-accent">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-crimson">
                      City + Area Matching
                    </p>
                    <p className="text-xs font-extrabold text-navy">Private Contact Storage</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Clean Overlapping Quick Search Bar */}
        <form
          onSubmit={handleQuickSearch}
          aria-label="Quick donor and blood request search"
          className="mt-12 rounded-3xl border border-iceblue-border bg-white p-4 shadow-[0_18px_42px_-16px_rgba(20,36,58,0.14)] sm:p-5 lg:mt-14 lg:p-6"
        >
          <div className="grid items-end gap-3.5 md:grid-cols-12">
            <div className="md:col-span-3">
              <label htmlFor="hero-quick-group" className="label-field">
                Blood Group
              </label>
              <select
                id="hero-quick-group"
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value as BloodGroupCode | '')}
                className="input-field font-semibold"
              >
                <option value="">All Blood Groups</option>
                {BLOOD_GROUPS.map((g) => (
                  <option key={g.code} value={g.code}>
                    {g.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-4">
              <label htmlFor="hero-quick-loc" className="label-field">
                City or Area
              </label>
              <div className="relative">
                <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-crimson" />
                <input
                  id="hero-quick-loc"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Shastri Nagar, Meerut"
                  className="input-field pl-10"
                />
              </div>
            </div>

            <div className="md:col-span-3">
              <span className="label-field hidden md:block">Search Target</span>
              <button
                type="button"
                aria-pressed={urgentOnly}
                onClick={() => setUrgentOnly((prev) => !prev)}
                className={`flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition ${
                  urgentOnly
                    ? 'border-crimson bg-rosewash text-crimson ring-2 ring-crimson/15'
                    : 'border-iceblue-border bg-iceblue-soft text-navy hover:border-crimson/35'
                }`}
              >
                <AlertTriangle
                  className={`h-4 w-4 ${urgentOnly ? 'text-crimson' : 'text-iceblue-accent'}`}
                />
                <span>{urgentOnly ? 'Urgent Requests Mode' : 'Switch to Urgent Requests'}</span>
              </button>
            </div>

            <div className="md:col-span-2">
              <button type="submit" className="btn-primary w-full py-3">
                <Search className="h-4 w-4" />
                <span>Search</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
