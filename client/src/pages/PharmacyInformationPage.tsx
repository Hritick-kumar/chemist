import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Building2,
  BadgeCheck,
  Clock,
  Pill,
  AlertTriangle,
  ArrowRight,
  MapPin,
  Phone
} from 'lucide-react';
import { PharmacyProfile, StockSummary } from '../types/pharmacy';
import { resolveAssetUrl } from '../lib/api';
import { formatDateTime, usePageMeta } from '../lib/seo';
import { PharmacyQRCard } from '../components/PharmacyQRCard';

interface PharmacyInformationPageProps {
  profile: PharmacyProfile | null;
  stockSummary: StockSummary | null;
  serverBaseUrl?: string;
  loading: boolean;
}

export const PharmacyInformationPage: React.FC<PharmacyInformationPageProps> = ({
  profile,
  stockSummary,
  serverBaseUrl,
  loading
}) => {
  usePageMeta(
    `Pharmacy Transparency & Public Information | ${profile?.pharmacyName || 'Gupta Medical Store'}`,
    'Public pharmacy transparency page displaying configurable drug licence details, registered pharmacist credentials, address, and medicine stock update timestamps.'
  );

  return (
    <main className="bg-slate-50/60 py-10 sm:py-14">
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="no-print rounded-3xl border border-emerald-100 bg-white p-6 shadow-soft sm:p-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700">
            <ShieldCheck className="h-4 w-4" />
            Public Disclosure &amp; Inspection Access
          </div>
          <h1 className="mt-3 font-display text-2xl font-extrabold text-slate-900 sm:text-4xl">
            Pharmacy Transparency &amp; Public Information
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            This dedicated page provides customers and inspecting authorities with quick access to{' '}
            <span className="font-semibold text-slate-800">
              {profile?.pharmacyName || 'Gupta Medical Store'}
            </span>
            &apos;s licence particulars, registered pharmacist details, registered address, and
            medicine stock update status.
          </p>

          {/* Legal & Compliance Notice */}
          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-900 sm:text-sm">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <div>
              <span className="font-semibold">Important Compliance Notice:</span>{' '}
              {profile?.transparencyNote ||
                'Displaying these fields does not by itself establish legal compliance. All fields are configurable by the store owner and must be verified and aligned with the applicable UPFSDA order.'}
            </div>
          </div>
        </div>

        {loading && !profile ? (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="h-72 animate-pulse rounded-3xl bg-white p-8 lg:col-span-7" />
            <div className="h-72 animate-pulse rounded-3xl bg-white p-8 lg:col-span-5" />
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left Column: Licence + Pharmacist + Stock Summary */}
            <div className="no-print space-y-6 lg:col-span-7">
              {/* Drug Licence & Store Card */}
              <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      Drug Licence &amp; Establishment Details
                    </h2>
                    <p className="text-xs text-slate-500">Configurable store registration fields</p>
                  </div>
                </div>

                <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-slate-50 p-3.5">
                    <dt className="text-xs font-medium text-slate-500">Pharmacy Name</dt>
                    <dd className="mt-1 text-sm font-bold text-slate-900">
                      {profile?.pharmacyName}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3.5">
                    <dt className="text-xs font-medium text-slate-500">Drug Licence Number</dt>
                    <dd className="mt-1 text-sm font-semibold text-slate-800">
                      {profile?.drugLicenceNumber}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3.5">
                    <dt className="text-xs font-medium text-slate-500">Licence Type</dt>
                    <dd className="mt-1 text-sm font-semibold text-slate-800">
                      {profile?.licenceType}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3.5">
                    <dt className="text-xs font-medium text-slate-500">Licence Holder Name</dt>
                    <dd className="mt-1 text-sm font-semibold text-slate-800">
                      {profile?.licenceHolderName}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3.5">
                    <dt className="text-xs font-medium text-slate-500">Licensing Authority</dt>
                    <dd className="mt-1 text-sm font-semibold text-slate-800">
                      {profile?.licensingAuthority}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3.5">
                    <dt className="text-xs font-medium text-slate-500">Licence Validity</dt>
                    <dd className="mt-1 text-sm font-semibold text-slate-800">
                      {profile?.licenceValidUpto}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3.5 sm:col-span-2">
                    <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <MapPin className="h-3.5 w-3.5 text-emerald-600" />
                      Registered Pharmacy Address
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-slate-800">
                      {profile?.registeredAddress}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3.5">
                    <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Phone className="h-3.5 w-3.5 text-emerald-600" />
                      Contact Number
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-slate-800">
                      {profile?.contactNumber}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3.5">
                    <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Clock className="h-3.5 w-3.5 text-emerald-600" />
                      Business Hours
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-slate-800">
                      {profile?.businessHours}
                    </dd>
                  </div>
                </dl>
              </section>

              {/* Pharmacist Card */}
              <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white">
                    <BadgeCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      Registered Pharmacist Information
                    </h2>
                    <p className="text-xs text-slate-500">Supervising pharmacist credentials</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-col items-center gap-5 sm:flex-row sm:items-start">
                  <img
                    src={resolveAssetUrl(profile?.pharmacist?.photoUrl)}
                    alt={profile?.pharmacist?.fullName || 'Registered Pharmacist'}
                    className="h-28 w-28 shrink-0 rounded-2xl border-2 border-emerald-100 object-cover shadow-sm"
                  />
                  <dl className="grid flex-1 gap-3 sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-slate-500">Full Name</dt>
                      <dd className="text-sm font-bold text-slate-900">
                        {profile?.pharmacist?.fullName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Qualification</dt>
                      <dd className="text-sm font-semibold text-teal-700">
                        {profile?.pharmacist?.qualification}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Registration Number</dt>
                      <dd className="text-sm font-semibold text-slate-800">
                        {profile?.pharmacist?.registrationNumber}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Registration Authority</dt>
                      <dd className="text-sm font-semibold text-slate-800">
                        {profile?.pharmacist?.registrationAuthority}
                      </dd>
                    </div>
                  </dl>
                </div>
                <p className="mt-4 rounded-xl bg-slate-50 p-3.5 text-sm text-slate-600">
                  {profile?.pharmacist?.professionalBio}
                </p>
              </section>

              {/* Medicine Stock Summary Card */}
              <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                      <Pill className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-slate-900">
                        Medicine Stock Availability Summary
                      </h2>
                      <p className="text-xs text-slate-500">
                        Last Stock Update:{' '}
                        <span className="font-semibold text-slate-700">
                          {formatDateTime(
                            stockSummary?.lastStockUpdatedAt || profile?.lastStockUpdatedAt
                          )}
                        </span>
                      </p>
                    </div>
                  </div>
                  <Link
                    to="/medicines"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                  >
                    Browse Medicines
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                {stockSummary && (
                  <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                    <div className="rounded-2xl bg-slate-50 p-4">
                      <div className="text-2xl font-extrabold text-slate-900">
                        {stockSummary.totalMedicines}
                      </div>
                      <div className="mt-1 text-xs font-medium text-slate-500">Listed Items</div>
                    </div>
                    <div className="rounded-2xl bg-emerald-50 p-4">
                      <div className="text-2xl font-extrabold text-emerald-700">
                        {stockSummary.inStockCount}
                      </div>
                      <div className="mt-1 text-xs font-medium text-emerald-800">In Stock</div>
                    </div>
                    <div className="rounded-2xl bg-rose-50 p-4">
                      <div className="text-2xl font-extrabold text-rose-700">
                        {stockSummary.outOfStockCount}
                      </div>
                      <div className="mt-1 text-xs font-medium text-rose-800">Out of Stock</div>
                    </div>
                  </div>
                )}
              </section>
            </div>

            {/* Right Column: Printable QR Counter Poster */}
            <div className="lg:col-span-5">
              <div className="sticky top-24">
                <PharmacyQRCard
                  pharmacyName={profile?.pharmacyName}
                  cityState={`${profile?.city || 'Nizamgarh'}, ${profile?.state || 'Uttar Pradesh'}, ${profile?.country || 'India'}`}
                  serverBaseUrl={serverBaseUrl}
                  showPrintButton
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};
