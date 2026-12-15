import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  UserCheck,
  HeartHandshake,
  Phone,
  MapPin,
  ArrowRight,
  Pill,
  Stethoscope,
  ClipboardCheck,
  Sparkles,
  MessageCircle,
  QrCode,
  Building2
} from 'lucide-react';
import { PharmacyProfile, StockSummary } from '../types/pharmacy';
import { usePageMeta } from '../lib/seo';

interface HomePageProps {
  profile: PharmacyProfile | null;
  stockSummary: StockSummary | null;
}

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  prescription_dispensing: <ClipboardCheck className="h-6 w-6 text-emerald-600" />,
  otc_healthcare: <Pill className="h-6 w-6 text-teal-600" />,
  general_essentials: <Sparkles className="h-6 w-6 text-emerald-600" />,
  pharmacist_assistance: <Stethoscope className="h-6 w-6 text-teal-600" />,
  availability_enquiries: <MessageCircle className="h-6 w-6 text-emerald-600" />
};

export const HomePage: React.FC<HomePageProps> = ({ profile, stockSummary }) => {
  usePageMeta(
    `${profile?.pharmacyName || 'Gupta Medical Store'} | Trusted Pharmacy in Nizamgarh, UP`,
    'Your Trusted Healthcare Partner in Nizamgarh, Uttar Pradesh. Quality healthcare products, transparent pharmacy & pharmacist information, and medicine availability.'
  );

  return (
    <main>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/70 via-white to-white pb-16 pt-10 sm:pb-24 sm:pt-14">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-teal-100/40 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-emerald-100/40 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-emerald-800 shadow-sm">
              <MapPin className="h-3.5 w-3.5 text-emerald-600" />
              Serving {profile?.city || 'Nizamgarh'}, {profile?.state || 'Uttar Pradesh'}
            </div>

            <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12]">
              Your Trusted Healthcare Partner in{' '}
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Nizamgarh
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Quality healthcare products, trusted pharmaceutical services, and a commitment to your
              family&apos;s well-being.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:from-emerald-700 hover:to-teal-700 hover:shadow-lg"
              >
                <Phone className="h-4 w-4" />
                Contact Our Store
              </Link>
              <Link
                to="/pharmacy-information"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-white px-6 py-3.5 text-sm font-semibold text-emerald-800 shadow-sm transition-colors hover:bg-emerald-50"
              >
                View Store Information
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-1 gap-3 pt-4 sm:grid-cols-3">
              <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-white/90 px-3.5 py-2.5 shadow-sm">
                <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-600" />
                <span className="text-xs font-semibold text-slate-700">Trusted Local Pharmacy</span>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-white/90 px-3.5 py-2.5 shadow-sm">
                <UserCheck className="h-5 w-5 shrink-0 text-teal-600" />
                <span className="text-xs font-semibold text-slate-700">
                  Qualified Pharmacist Information
                </span>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-white/90 px-3.5 py-2.5 shadow-sm">
                <HeartHandshake className="h-5 w-5 shrink-0 text-emerald-600" />
                <span className="text-xs font-semibold text-slate-700">
                  Customer-Focused Service
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-emerald-100 bg-white p-2 shadow-card">
              <img
                src="/images/hero-pharmacy.jpg"
                alt="Modern retail pharmacy interior for Gupta Medical Store"
                className="aspect-[16/10] w-full rounded-2xl object-cover"
              />
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-emerald-50/80 px-4 py-3 text-xs text-emerald-900">
                <span className="font-semibold">
                  {profile?.pharmacyName || 'Gupta Medical Store'} • Nizamgarh
                </span>
                <span className="text-emerald-700">
                  {stockSummary
                    ? `${stockSummary.inStockCount} Sample Items Available`
                    : 'Retail Pharmacy & Healthcare'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPLORE OUR PHARMACY PAGES */}
      <section className="border-t border-slate-100 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
              Quick Access to Store Information
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Explore dedicated pages for medicine availability, registered pharmacist credentials,
              public transparency, and store contact details.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              to="/medicines"
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition-all hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-card"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <Pill className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-emerald-700">
                Medicine Availability
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Search medicines, generic compositions, and live availability status.
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                Browse Catalog <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            <Link
              to="/pharmacy-information"
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition-all hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-card"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                <QrCode className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-emerald-700">
                Transparency &amp; QR
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Drug licence details, inspection info, and printable counter QR poster.
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                View Disclosure <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            <Link
              to="/pharmacist"
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition-all hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-card"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <UserCheck className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-emerald-700">
                Our Pharmacist
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Registered pharmacist qualification, registration number, and profile.
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                Meet Pharmacist <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            <Link
              to="/about"
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition-all hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-card"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                <Building2 className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-emerald-700">
                About &amp; Store Info
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Our commitment to safe dispensing, genuine medicines, and store hours.
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                Read More <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* PHARMACY SERVICES SECTION */}
      <section className="border-t border-slate-100 bg-gradient-to-b from-emerald-50/40 to-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-teal-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-teal-700">
              Our Services
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold text-slate-900 sm:text-4xl">
              Pharmacy Services for Your Family
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Services displayed below are configurable by the store owner in the admin portal.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {(profile?.services || []).map((service) => (
              <div
                key={service.key}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft transition-all hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-card"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50">
                  {SERVICE_ICONS[service.key] || <Pill className="h-6 w-6 text-emerald-600" />}
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
