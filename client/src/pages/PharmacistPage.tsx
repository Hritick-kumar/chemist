import React from 'react';
import { Link } from 'react-router-dom';
import { BadgeCheck, FileBadge2, ShieldCheck, ArrowRight, Phone } from 'lucide-react';
import { PharmacyProfile } from '../types/pharmacy';
import { resolveAssetUrl } from '../lib/api';
import { usePageMeta } from '../lib/seo';

interface PharmacistPageProps {
  profile: PharmacyProfile | null;
  loading: boolean;
}

export const PharmacistPage: React.FC<PharmacistPageProps> = ({ profile, loading }) => {
  usePageMeta(
    `Our Registered Pharmacist | ${profile?.pharmacyName || 'Gupta Medical Store'}`,
    'Meet the registered pharmacist supervising Gupta Medical Store in Nizamgarh, Uttar Pradesh.'
  );

  return (
    <main className="bg-slate-50/50 py-12 sm:py-16">
      <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-teal-100 bg-white p-6 shadow-card sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-600 text-white">
                <BadgeCheck className="h-6 w-6" />
              </div>
              <div>
                <h1 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  Our Registered Pharmacist
                </h1>
                <p className="text-xs text-slate-500">
                  Qualified supervision &amp; responsible dispensing
                </p>
              </div>
            </div>
            {profile?.isDemoData && (
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                Placeholder Credentials
              </span>
            )}
          </div>

          {loading && !profile ? (
            <div className="mt-8 h-48 animate-pulse rounded-2xl bg-slate-100" />
          ) : (
            <div className="mt-8 grid items-start gap-8 md:grid-cols-12">
              <div className="flex flex-col items-center md:col-span-4">
                <img
                  src={resolveAssetUrl(profile?.pharmacist?.photoUrl)}
                  alt={profile?.pharmacist?.fullName || 'Registered Pharmacist'}
                  className="h-56 w-56 rounded-3xl border-2 border-emerald-100 object-cover shadow-md"
                />
                <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-500">
                  <FileBadge2 className="h-4 w-4 text-teal-600" />
                  <span>Photo &amp; details configurable by owner</span>
                </div>
              </div>

              <div className="space-y-5 md:col-span-8">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">
                    {profile?.pharmacist?.fullName || '[Placeholder: Registered Pharmacist Name]'}
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-teal-700">
                    {profile?.pharmacist?.qualification || '[Placeholder: D.Pharm / B.Pharm]'}
                  </p>
                </div>

                <dl className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-slate-50 p-4">
                    <dt className="text-xs font-medium text-slate-500">
                      Pharmacist Registration Number
                    </dt>
                    <dd className="mt-1 text-sm font-bold text-slate-900">
                      {profile?.pharmacist?.registrationNumber}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-4">
                    <dt className="text-xs font-medium text-slate-500">Registration Authority</dt>
                    <dd className="mt-1 text-sm font-semibold text-slate-800">
                      {profile?.pharmacist?.registrationAuthority}
                    </dd>
                  </div>
                </dl>

                <div className="rounded-2xl bg-teal-50/60 p-5 text-sm leading-relaxed text-slate-700">
                  <h3 className="mb-1.5 font-semibold text-teal-900">Professional Information</h3>
                  <p>{profile?.pharmacist?.professionalBio}</p>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to="/pharmacy-information"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    Transparency &amp; QR Page
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Phone className="h-4 w-4 text-emerald-600" />
                    Contact Store
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};
