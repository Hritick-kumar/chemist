import React from 'react';
import { Link } from 'react-router-dom';
import {
  ClipboardCheck,
  ShieldCheck,
  HeartHandshake,
  Building2,
  ArrowRight,
  Pill
} from 'lucide-react';
import { PharmacyProfile } from '../types/pharmacy';
import { usePageMeta } from '../lib/seo';

interface AboutPageProps {
  profile: PharmacyProfile | null;
  loading: boolean;
}

export const AboutPage: React.FC<AboutPageProps> = ({ profile, loading }) => {
  usePageMeta(
    `About Us | ${profile?.pharmacyName || 'Gupta Medical Store'}`,
    'Learn about Gupta Medical Store in Nizamgarh, Uttar Pradesh — our commitment to responsible medicine dispensing, genuine sourcing, and community healthcare.'
  );

  return (
    <main className="bg-slate-50/50 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        {/* Intro */}
        <section className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-soft sm:p-10">
          <span className="inline-block rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
            About Our Pharmacy
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Dedicated to Safe, Caring Pharmacy Service in Nizamgarh
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
            {profile?.pharmacyName || 'Gupta Medical Store'} is a community-focused retail pharmacy
            serving families in {profile?.city || 'Nizamgarh'}, {profile?.state || 'Uttar Pradesh'}.
            We focus on genuine healthcare essentials, responsible counter dispensing, and
            transparent pharmacy information.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <ClipboardCheck className="h-6 w-6" />
              </div>
              <h2 className="mt-4 text-lg font-bold text-slate-900">
                Responsible Medicine Dispensing
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Prescription medicines are dispensed strictly in person against valid medical
                prescriptions, with attentive dosage and storage guidance.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h2 className="mt-4 text-lg font-bold text-slate-900">
                Properly Sourced Medicines
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Committed to genuine, properly stored medicines sourced through authorized
                channels, subject to store owner verification and quality checks.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <HeartHandshake className="h-6 w-6" />
              </div>
              <h2 className="mt-4 text-lg font-bold text-slate-900">
                Customer-Focused Service
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Courteous local support so patients and caregivers can enquire about availability and
                understand healthcare products clearly.
              </p>
            </div>
          </div>
        </section>

        {/* Pharmacy Information Card */}
        <section className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-card sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900">Pharmacy Information</h2>
                <p className="text-xs text-slate-500">
                  Configurable store &amp; licence disclosure details
                </p>
              </div>
            </div>
            {profile?.isDemoData && (
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                Placeholder Details
              </span>
            )}
          </div>

          {loading && !profile ? (
            <div className="mt-6 h-40 animate-pulse rounded-2xl bg-slate-100" />
          ) : (
            <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-xl bg-slate-50 p-4">
                <dt className="text-xs font-medium text-slate-500">Pharmacy Name</dt>
                <dd className="mt-1 text-sm font-bold text-slate-900">{profile?.pharmacyName}</dd>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <dt className="text-xs font-medium text-slate-500">Drug Licence Number</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-800">
                  {profile?.drugLicenceNumber}
                </dd>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <dt className="text-xs font-medium text-slate-500">Licence Type</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-800">{profile?.licenceType}</dd>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <dt className="text-xs font-medium text-slate-500">Licence Holder Name</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-800">
                  {profile?.licenceHolderName}
                </dd>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <dt className="text-xs font-medium text-slate-500">Contact Number</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-800">
                  {profile?.contactNumber}
                </dd>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <dt className="text-xs font-medium text-slate-500">Business Hours</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-800">
                  {profile?.businessHours}
                </dd>
              </div>
              <div className="rounded-xl bg-slate-50 p-4 sm:col-span-2 lg:col-span-3">
                <dt className="text-xs font-medium text-slate-500">Registered Pharmacy Address</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-800">
                  {profile?.registeredAddress}
                </dd>
              </div>
            </dl>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-5">
            <Link
              to="/pharmacy-information"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              View Full Transparency &amp; QR Page
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/medicines"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Pill className="h-4 w-4 text-emerald-600" />
              Browse Medicine Availability
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
};
