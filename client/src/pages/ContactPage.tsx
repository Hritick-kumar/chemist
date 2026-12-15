import React from 'react';
import { MapPin, Phone, Clock, MessageCircle, Navigation, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PharmacyProfile } from '../types/pharmacy';
import { usePageMeta } from '../lib/seo';

interface ContactPageProps {
  profile: PharmacyProfile | null;
}

export const ContactPage: React.FC<ContactPageProps> = ({ profile }) => {
  usePageMeta(
    `Contact Us | ${profile?.pharmacyName || 'Gupta Medical Store'}`,
    'Visit or contact Gupta Medical Store in Nizamgarh, Uttar Pradesh. View store address, phone number, business hours, WhatsApp enquiry, and directions.'
  );

  const whatsappDigits = (profile?.whatsappNumber || '910000000000').replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    `Hello ${profile?.pharmacyName || 'Gupta Medical Store'}, I would like to enquire about medicine availability.`
  )}`;

  return (
    <main className="bg-slate-50/50 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-soft sm:p-10">
          <span className="inline-block rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Visit or Contact Us
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Contact {profile?.pharmacyName || 'Gupta Medical Store'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            Have a question about medicine availability or store timings? Reach out by phone,
            WhatsApp, or visit our counter in Nizamgarh.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8 lg:col-span-6">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-slate-500">Store Address</h2>
                <p className="mt-1 text-base font-semibold text-slate-900">
                  {profile?.registeredAddress || 'Nizamgarh, Uttar Pradesh, India'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-slate-500">Phone Number</h2>
                <p className="mt-1 text-base font-semibold text-slate-900">
                  {profile?.contactNumber || '+91-00000-00000 (Placeholder)'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-slate-500">Business Hours</h2>
                <p className="mt-1 text-base font-semibold text-slate-900">
                  {profile?.businessHours || 'Monday – Saturday: 8:30 AM – 9:30 PM'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Enquiry
              </a>
              <a
                href={
                  profile?.googleMapsUrl ||
                  'https://maps.google.com/?q=Nizamgarh+Uttar+Pradesh+India'
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
              >
                <Navigation className="h-4 w-4 text-emerald-600" />
                Get Directions
              </a>
              <Link
                to="/pharmacy-information"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-100"
              >
                <ShieldCheck className="h-4 w-4" />
                Store Info &amp; QR
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-soft lg:col-span-6">
            <div className="flex flex-1 flex-col items-center justify-center bg-gradient-to-br from-emerald-50 via-teal-50/60 to-slate-50 p-8 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-emerald-600 shadow-md">
                <MapPin className="h-8 w-8" />
              </div>
              <h2 className="mt-4 text-lg font-bold text-slate-900">
                Nizamgarh, Uttar Pradesh — Store Location
              </h2>
              <p className="mt-2 max-w-md text-sm text-slate-600">
                Google Maps integration placeholder. Once exact shop coordinates are confirmed by
                the owner, an interactive map pin can be linked directly here.
              </p>
              <a
                href={
                  profile?.googleMapsUrl ||
                  'https://maps.google.com/?q=Nizamgarh+Uttar+Pradesh+India'
                }
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-emerald-700 shadow-sm ring-1 ring-emerald-200 transition-colors hover:bg-emerald-50"
              >
                <Navigation className="h-4 w-4" />
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
