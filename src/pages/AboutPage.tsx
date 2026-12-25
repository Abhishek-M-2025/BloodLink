import { Cloud, Database, Lock, ShieldAlert, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export function AboutPage() {
  return (
    <div className="bg-cream py-10 sm:py-16">
      <div className="container-app space-y-12">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="eyebrow">About BloodLink</span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-5xl">
              Honest coordination, zero{' '}
              <span className="font-serif font-medium italic text-crimson">fake data.</span>
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-navy-muted sm:text-base">
              BloodLink is a focused community coordination platform built for the AWS Winter League
              using strictly two AWS services: AWS Amplify Gen 2 and Amazon DynamoDB. It helps
              discover potential matches by blood group, city, and area without exposing private
              contact information.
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

        {/* Strictly Two AWS Services */}
        <section>
          <h2 className="text-2xl font-extrabold tracking-tight text-navy">
            Built with strictly two AWS services
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-navy-muted">
            No Cognito, Lambda, SNS, or S3 resources are added without explicit approval.
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="card-surface p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rosewash text-crimson">
                <Cloud className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-navy">AWS Amplify Gen 2</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-muted">
                Provides static frontend hosting, HTTPS deployment, CI/CD, and the typed Data API
                connecting React directly to Amazon DynamoDB.
              </p>
            </div>

            <div className="card-surface p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-surface-muted text-navy">
                <Database className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-navy">Amazon DynamoDB</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-muted">
                Stores five models: <code className="font-mono text-xs">DonorProfile</code>,{' '}
                <code className="font-mono text-xs">DonorPrivateContact</code>,{' '}
                <code className="font-mono text-xs">BloodRequest</code>,{' '}
                <code className="font-mono text-xs">BloodRequestPrivateContact</code>, and{' '}
                <code className="font-mono text-xs">RequestStatusEvent</code>.
              </p>
            </div>
          </div>
        </section>

        {/* Privacy & Security */}
        <section id="privacy" className="grid gap-6 lg:grid-cols-2">
          <div className="card-surface p-6 sm:p-7">
            <div className="flex items-center gap-2.5">
              <Lock className="h-5 w-5 text-crimson" />
              <h2 className="text-lg font-extrabold text-navy">Privacy &amp; Authorization</h2>
            </div>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-navy-muted">
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  <strong className="text-navy">Write-only private contact tables:</strong>{' '}
                  <code className="rounded bg-surface-muted px-1 py-0.5 font-mono text-xs">
                    DonorPrivateContact
                  </code>{' '}
                  and{' '}
                  <code className="rounded bg-surface-muted px-1 py-0.5 font-mono text-xs">
                    BloodRequestPrivateContact
                  </code>{' '}
                  allow <code className="font-mono text-xs">create</code> only for public API keys.
                  Phone numbers and emails cannot be listed or queried publicly.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  <strong className="text-navy">Protected request statuses:</strong> Arbitrary
                  public <code className="font-mono text-xs">update</code> and{' '}
                  <code className="font-mono text-xs">delete</code> permissions and client-side
                  SHA-256 PIN checks were removed. Status updates require authorized AWS IAM admin
                  access.
                </span>
              </li>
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
