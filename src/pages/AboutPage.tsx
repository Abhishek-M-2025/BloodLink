import { Cloud, HardDrive, ShieldAlert, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export function AboutPage() {
  return (
    <div className="bg-cream py-10 sm:py-16">
      <div className="container-app space-y-12">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="eyebrow">About BloodLink</span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-5xl">
              Lightweight demo, real{' '}
              <span className="font-serif font-medium italic text-crimson">workflow clarity.</span>
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-navy-muted sm:text-base">
              BloodLink is a hackathon-ready blood donation and emergency request coordination
              platform designed to showcase donor discovery, blood request tracking, analytics, and
              interactive mapping—with zero backend setup required.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/donate" className="btn-primary">
                Register as a Donor
              </Link>
              <Link to="/find-donors" className="btn-secondary">
                Find Donors
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-slate-200/80 shadow-elevated">
              <img
                src="/images/care-lab.jpg"
                alt="Clean licensed hospital blood bank facility"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Simplified Architecture */}
        <section>
          <h2 className="text-2xl font-extrabold tracking-tight text-navy">
            Simplified hosting &amp; local persistence
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-navy-muted">
            No cloud database or backend deployment pipeline is required for this submission-ready
            demo build.
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="card-surface p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rosewash text-crimson">
                <Cloud className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-navy">AWS Amplify Hosting</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-muted">
                The only AWS service used for deployment. Serves the compiled React + Vite static
                bundle (`dist/`) directly from GitHub over HTTPS.
              </p>
            </div>

            <div className="card-surface p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-iceblue text-iceblue-accent">
                <HardDrive className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-navy">Browser localStorage</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-muted">
                All donor profiles, blood requests, status updates, and timeline events persist
                locally in this browser. Includes fictional demo records and a one-click Reset Demo
                Data button.
              </p>
            </div>
          </div>
        </section>

        {/* Privacy & Medical Safety */}
        <section id="privacy" className="grid gap-6 lg:grid-cols-2">
          <div className="card-surface p-6 sm:p-7">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-crimson" />
              <h2 className="text-lg font-extrabold text-navy">Demo Mode Transparency</h2>
            </div>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-navy-muted">
              <li>Seeded donors, requests, and contact numbers are strictly fictional.</li>
              <li>There is no cloud synchronization or external database connection in this build.</li>
              <li>Do not submit real personal, medical, or sensitive contact details in Demo Mode.</li>
            </ul>
          </div>

          <div className="card-surface p-6 sm:p-7">
            <div className="flex items-center gap-2.5">
              <ShieldAlert className="h-5 w-5 text-crimson" />
              <h2 className="text-lg font-extrabold text-navy">Medical Safety Commitment</h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-navy-muted">
              BloodLink does not collect, test, store, or supply blood.
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-navy-muted">
              <li>Blood groups entered on BloodLink are self-reported and unverified.</li>
              <li>Donor eligibility screening must be performed by authorized medical staff.</li>
              <li>
                Blood collection, testing, cross-matching, and transfusion happen only at licensed
                hospitals or blood banks.
              </li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
