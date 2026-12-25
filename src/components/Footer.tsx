import { Link } from 'react-router-dom';
import { HardDrive, PhoneCall, Play, ShieldAlert } from 'lucide-react';
import { BloodLinkLogo } from './BloodLinkLogo';

interface FooterProps {
  onReplayIntro: () => void;
}

export function Footer({ onReplayIntro }: FooterProps) {
  return (
    <footer className="bg-navy text-white">
      <div className="container-app py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <BloodLinkLogo variant="light" size="md" showTagline />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
              BloodLink is a hackathon-ready blood donation and emergency request coordination demo
              built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, Recharts, Leaflet,
              and browser localStorage.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200">
              <HardDrive className="h-3.5 w-3.5 text-rose-300" />
              <span>Demo Mode Active — Data is stored locally in this browser</span>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
              <li>
                <Link to="/about" className="transition hover:text-white">
                  About BloodLink
                </Link>
              </li>
              <li>
                <Link to="/about#privacy" className="transition hover:text-white">
                  Demo Mode &amp; Safety
                </Link>
              </li>
              <li>
                <Link to="/donate" className="transition hover:text-white">
                  Register as a Donor
                </Link>
              </li>
              <li>
                <Link to="/blood-requests?action=new" className="transition hover:text-white">
                  Submit Blood Request
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Resources
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
              <li>
                <Link to="/find-donors" className="transition hover:text-white">
                  Find Donors
                </Link>
              </li>
              <li>
                <Link to="/#tracker" className="transition hover:text-white">
                  Request Tracker
                </Link>
              </li>
              <li>
                <Link to="/#compatibility" className="transition hover:text-white">
                  Compatibility Guide
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onReplayIntro}
                  className="inline-flex items-center gap-1.5 transition hover:text-white"
                >
                  <Play className="h-3 w-3" />
                  <span>Replay Intro</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Emergency Disclaimer */}
        <div className="mt-10 rounded-2xl border border-crimson-light/40 bg-crimson-dark/60 p-4 sm:p-5">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-start">
            <PhoneCall className="mt-0.5 h-5 w-5 shrink-0 text-rose-200" />
            <p className="text-xs leading-relaxed text-rose-100">
              <strong className="font-bold text-white">Emergency Disclaimer:</strong> For urgent or
              life-threatening medical situations, contact hospitals, local emergency services, and
              licensed blood banks directly right away. Do not wait solely for online coordination.
            </p>
          </div>
        </div>

        {/* Medical Safety Disclaimer */}
        <div className="mt-3 rounded-2xl border border-white/10 bg-navy-deep/70 p-4 sm:p-5">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-start">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" />
            <p className="text-xs leading-relaxed text-slate-300">
              <strong className="font-semibold text-white">Medical Disclaimer:</strong> BloodLink
              does not collect, test, store, or supply blood, and does not verify blood groups or
              donor eligibility. Actual blood collection, testing, compatibility cross-matching, and
              transfusion must be performed by authorized medical professionals at licensed
              facilities.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} BloodLink. Connecting Blood Donors. Saving Lives.</p>
          <p>Hosted on AWS Amplify Hosting · Local Browser Demo</p>
        </div>
      </div>
    </footer>
  );
}
