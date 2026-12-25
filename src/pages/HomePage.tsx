import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, HeartHandshake, HeartPulse, Search } from 'lucide-react';
import { AnalyticsCharts } from '../components/AnalyticsCharts';
import { BentoFeatureShowcase } from '../components/BentoFeatureShowcase';
import { BloodRequestMap } from '../components/BloodRequestMap';
import { CompatibilityGuide } from '../components/CompatibilityGuide';
import { DonationBoxSection } from '../components/DonationBoxSection';
import { DonorDistributionMap } from '../components/DonorDistributionMap';
import { FaqSection } from '../components/FaqSection';
import { HeroSection } from '../components/HeroSection';
import { HowItWorks } from '../components/HowItWorks';
import { HumanStorySection } from '../components/HumanStorySection';
import { LiveInsights } from '../components/LiveInsights';
import { RequestTracker } from '../components/RequestTracker';
import { SmartSuggestions } from '../components/SmartSuggestions';
import { TreeOfLifeSection } from '../components/TreeOfLifeSection';
import { useLivePlatformSnapshot } from '../hooks/useBloodLinkData';

export function HomePage() {
  const { snapshot, loading, error, isBackendConfigured, lastCheckedAt, refetch } =
    useLivePlatformSnapshot();

  return (
    <div>
      {/* 1. Balanced Red + Soft Ice Blue Editorial Hero */}
      <HeroSection />

      {/* 2. Real-Data BloodLink Live Insights (Strictly DynamoDB) */}
      <LiveInsights
        stats={snapshot.stats}
        loading={loading}
        error={error}
        isBackendConfigured={isBackendConfigured}
        lastCheckedAt={lastCheckedAt}
        onRefresh={refetch}
      />

      {/* 3. Clearly Labelled Illustrative Demo / Sample UI Bento Showcase */}
      <BentoFeatureShowcase />

      {/* 4. Special Animated Tree of Life Section (Symbolic Visual Story) */}
      <TreeOfLifeSection />

      {/* 5. Real-Data Analytics Charts (Blood Group Bar + Request Status Donut) */}
      <AnalyticsCharts
        bloodGroupCounts={snapshot.bloodGroupCounts}
        requestStatusCounts={snapshot.requestStatusCounts}
        loading={loading}
        isBackendConfigured={isBackendConfigured}
      />

      {/* 6. Real-Data Interactive Maps (Privacy-Preserving City/Area Granularity) */}
      <section id="maps" className="bg-rosewash py-16 sm:py-24">
        <div className="container-app">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-crimson/20 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-crimson shadow-soft">
              Interactive Geographic Views
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Real-data donor &amp;{' '}
              <span className="font-serif font-medium italic text-crimson">request maps</span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-navy-muted sm:text-base">
              Powered by Leaflet and OpenStreetMap—zero paid APIs, zero fabricated markers. Markers
              appear automatically once real location records are saved in Amazon DynamoDB.
            </p>
          </div>

          <div className="mt-9 grid gap-6 lg:grid-cols-2">
            <DonorDistributionMap
              cityAggregates={snapshot.donorCityAggregates}
              loading={loading}
              isBackendConfigured={isBackendConfigured}
            />
            <BloodRequestMap
              locationAggregates={snapshot.requestLocationAggregates}
              loading={loading}
              isBackendConfigured={isBackendConfigured}
            />
          </div>
        </div>
      </section>

      {/* 7. Special Scroll-Triggered Donation Hope Box Animation */}
      <DonationBoxSection />

      {/* 8. Rule-Based Smart Suggestions (Real Records Only) */}
      <SmartSuggestions
        donors={snapshot.donors}
        requests={snapshot.requests}
        isBackendConfigured={isBackendConfigured}
      />

      {/* 9. Interactive 4-Step How It Works Journey */}
      <HowItWorks />

      {/* 10. Community / Human Connection Section (4 New Realistic Photos) */}
      <HumanStorySection />

      {/* 11. Interactive Blood Group Compatibility Guide */}
      <CompatibilityGuide />

      {/* 12. Real-Data Emergency Request Tracker */}
      <RequestTracker />

      {/* 13. Subtle Bottom CTA */}
      <section
        className="relative overflow-hidden py-16 text-white sm:py-24"
        style={{
          background: 'linear-gradient(125deg, #8E0D20 0%, #B5122A 56%, #C51F36 100%)',
        }}
      >
        <div
          aria-hidden="true"
          className="bg-grid-crimson pointer-events-none absolute inset-0 opacity-40"
        />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.48 }}
          className="container-app relative z-10 text-center"
        >
          <div className="mx-auto max-w-2xl">
            <span className="eyebrow-dark">
              <HeartHandshake className="h-3.5 w-3.5 text-rose-100" />
              <span>A Community That Cares</span>
            </span>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Be part of a calmer,{' '}
              <span className="font-serif font-medium italic text-rose-100">helpful network.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-rose-100/95 sm:text-base">
              Register as a voluntary donor or submit a blood request with private contact storage.
              Actual collection, testing, and transfusion remain strictly inside licensed medical
              facilities.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/donate"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-[15px] font-bold text-crimson shadow-elevated transition hover:-translate-y-0.5 hover:bg-iceblue"
              >
                <HeartPulse className="h-4 w-4" />
                <span>Register as Donor</span>
              </Link>
              <Link to="/find-donors" className="btn-ghost-light px-7 py-3.5 text-[15px]">
                <Search className="h-4 w-4" />
                <span>Find a Donor</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 14. Interactive FAQ Accordion */}
      <FaqSection />
    </div>
  );
}
