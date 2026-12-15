import React from 'react';
import { Link } from 'react-router-dom';
import { Cross, MapPin, Phone, Clock, ShieldCheck } from 'lucide-react';
import { PharmacyProfile } from '../types/pharmacy';

interface FooterProps {
  profile: PharmacyProfile | null;
}

export const Footer: React.FC<FooterProps> = ({ profile }) => {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <Cross className="h-5 w-5" strokeWidth={2.5} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">
                  {profile?.pharmacyName || 'Gupta Medical Store'}
                </h3>
                <p className="text-xs text-emerald-400">
                  {profile?.city || 'Nizamgarh'}, {profile?.state || 'Uttar Pradesh'}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Serving the Nizamgarh community with quality healthcare products, responsible dispensing,
              and transparent public pharmacy information.
            </p>
          </div>

          {/* Contact & Address */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Store Details
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{profile?.registeredAddress || 'Nizamgarh, Uttar Pradesh, India'}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>{profile?.contactNumber || '+91-00000-00000 (Placeholder)'}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{profile?.businessHours || 'Mon–Sat: 8:30 AM – 9:30 PM'}</span>
              </li>
            </ul>
          </div>

          {/* Important Pharmacy Information */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Pharmacy Information
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/pharmacy-information"
                  className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-emerald-400"
                >
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  Public Transparency Page
                </Link>
              </li>
              <li>
                <Link
                  to="/medicines"
                  className="text-slate-400 transition-colors hover:text-emerald-400"
                >
                  Medicine Availability Directory
                </Link>
              </li>
              <li>
                <Link
                  to="/admin"
                  className="text-slate-400 transition-colors hover:text-emerald-400"
                >
                  Store Owner Admin Panel
                </Link>
              </li>
            </ul>
            <p className="text-xs leading-relaxed text-slate-500">
              Prescription-only medicines are dispensed strictly in person against a valid medical
              prescription. No online sale of Schedule H/H1/X drugs.
            </p>
          </div>

          {/* Legal & Policies */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Policies &amp; Legal
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-slate-400 transition-colors hover:text-emerald-400"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="text-slate-400 transition-colors hover:text-emerald-400"
                >
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link
                  to="/disclaimer"
                  className="text-slate-400 transition-colors hover:text-emerald-400"
                >
                  Medical &amp; Compliance Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {year} {profile?.pharmacyName || 'Gupta Medical Store'}, Nizamgarh, UP. All rights
            reserved.
          </p>
          <p>
            Digital Platform Proposal designed &amp; engineered by{' '}
            <span className="font-semibold text-emerald-400">HillsBuzz Private Limited</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
