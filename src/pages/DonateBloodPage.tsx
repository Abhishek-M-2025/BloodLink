import { CheckCircle2, HardDrive, HeartHandshake, ShieldAlert } from 'lucide-react';
import { DemoModeBanner } from '../components/DemoModeBanner';
import { DonorRegistrationForm } from '../components/DonorRegistrationForm';

export function DonateBloodPage() {
  return (
    <div className="bg-cream py-10 sm:py-14">
      <div className="container-app space-y-8">
        <div className="max-w-3xl">
          <span className="eyebrow">
            <HeartHandshake className="h-3.5 w-3.5" />
            <span>Voluntary Donor Registration</span>
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Donate Blood. Be Someone&apos;s{' '}
            <span className="font-serif font-medium italic text-crimson">Lifeline.</span>
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-navy-muted sm:text-base">
            Add a demo donor profile directly to your browser&apos;s localStorage. Changes update
            search results, charts, maps, and statistics instantly.
          </p>
        </div>

        <DemoModeBanner />

        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <DonorRegistrationForm />
          </div>

          <aside className="space-y-5 lg:col-span-4">
            <div className="card-surface p-6">
              <div className="flex items-center gap-2.5 text-navy">
                <HardDrive className="h-5 w-5 text-crimson" />
                <h2 className="text-base font-extrabold">Local Demo Storage</h2>
              </div>
              <ul className="mt-4 space-y-3 text-xs leading-relaxed text-navy-muted">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>All data stays strictly inside this browser&apos;s localStorage.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>Use fictional names and contact numbers when testing Demo Mode.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>
                    Click <strong className="text-navy">Reset Demo Data</strong> anytime to restore
                    the original 14 sample donors and 9 sample requests.
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-crimson/20 bg-white p-6 shadow-soft">
              <div className="flex items-center gap-2.5 text-navy">
                <ShieldAlert className="h-5 w-5 text-crimson" />
                <h2 className="text-base font-extrabold">Medical Safety</h2>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-navy-muted">
                BloodLink never replaces clinical evaluation. Always donate at a licensed hospital
                or blood bank where trained medical staff verify eligibility, screen blood samples,
                and perform cross-matching before any transfusion.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
