import React from 'react';
import { Link } from 'react-router-dom';
import { Pill, ShieldCheck, Phone } from 'lucide-react';
import { PharmacyProfile } from '../types/pharmacy';
import { usePageMeta } from '../lib/seo';
import { MedicineDirectory } from '../components/MedicineDirectory';

interface MedicinesPageProps {
  profile: PharmacyProfile | null;
}

export const MedicinesPage: React.FC<MedicinesPageProps> = ({ profile }) => {
  usePageMeta(
    `Medicine Availability Directory | ${profile?.pharmacyName || 'Gupta Medical Store'}`,
    'Search and filter medicine availability, generic names, manufacturers, and dosage forms at Gupta Medical Store, Nizamgarh.'
  );

  return (
    <main className="bg-slate-50/50 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 rounded-3xl border border-emerald-100 bg-white p-6 shadow-soft sm:flex-row sm:items-center sm:p-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700">
              <Pill className="h-3.5 w-3.5" />
              Medicine Stock Directory
            </div>
            <h1 className="mt-3 font-display text-2xl font-extrabold text-slate-900 sm:text-4xl">
              Medicine Availability
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Check availability status, composition, and dosage forms at{' '}
              <span className="font-semibold text-slate-800">
                {profile?.pharmacyName || 'Gupta Medical Store'}
              </span>
              , Nizamgarh.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/pharmacy-information"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-100"
            >
              <ShieldCheck className="h-4 w-4" />
              Pharmacy Info
            </Link>
            <a
              href={`tel:${(profile?.contactNumber || '').replace(/[^+\d]/g, '')}`}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
            >
              <Phone className="h-4 w-4" />
              Call Store
            </a>
          </div>
        </div>

        <MedicineDirectory limit={12} />
      </div>
    </main>
  );
};
