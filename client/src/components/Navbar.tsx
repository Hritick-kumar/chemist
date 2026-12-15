import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ShieldCheck, Cross } from 'lucide-react';
import { PharmacyProfile } from '../types/pharmacy';

interface NavbarProps {
  profile: PharmacyProfile | null;
}

export const Navbar: React.FC<NavbarProps> = ({ profile }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const rawPhone = profile?.contactNumber?.replace(/[^+\d]/g, '') || '';
  const telHref = rawPhone.length >= 7 ? `tel:${rawPhone}` : '/contact';

  const navLinkClass = (path: string) =>
    `text-sm font-medium transition-colors hover:text-emerald-700 ${
      location.pathname === path ? 'text-emerald-700 font-semibold' : 'text-slate-600'
    }`;

  return (
    <header className="no-print sticky top-0 z-40 border-b border-emerald-100/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link to="/" className="group flex items-center gap-3 focus:outline-none">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
            <Cross className="h-5 w-5" strokeWidth={2.5} />
          </div>
          <div>
            <span className="block text-lg font-bold tracking-tight text-slate-900">
              {profile?.pharmacyName || 'Gupta Medical Store'}
            </span>
            <span className="block text-xs font-medium text-emerald-700">
              {profile?.city || 'Nizamgarh'}, {profile?.state || 'Uttar Pradesh'}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main Navigation">
          <Link to="/" className={navLinkClass('/')}>
            Home
          </Link>
          <Link to="/about" className={navLinkClass('/about')}>
            About Us
          </Link>
          <Link to="/medicines" className={navLinkClass('/medicines')}>
            Medicine Information
          </Link>
          <Link to="/pharmacist" className={navLinkClass('/pharmacist')}>
            Our Pharmacist
          </Link>
          <Link
            to="/pharmacy-information"
            className={`inline-flex items-center gap-1.5 ${navLinkClass('/pharmacy-information')}`}
          >
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            Transparency
          </Link>
          <Link to="/contact" className={navLinkClass('/contact')}>
            Contact Us
          </Link>
        </nav>

        {/* Action CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/admin"
            className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors hover:bg-slate-100 hover:text-slate-800 ${
              location.pathname === '/admin' ? 'bg-emerald-50 text-emerald-700' : 'text-slate-500'
            }`}
          >
            Owner Portal
          </Link>
          {telHref.startsWith('tel:') ? (
            <a
              href={telHref}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:from-emerald-700 hover:to-teal-700 hover:shadow-md"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
          ) : (
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:from-emerald-700 hover:to-teal-700 hover:shadow-md"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </Link>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          aria-label="Toggle Menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden">
          <div className="flex flex-col space-y-1.5">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
            >
              Home
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
            >
              About Us
            </Link>
            <Link
              to="/medicines"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
            >
              Medicine Information
            </Link>
            <Link
              to="/pharmacist"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
            >
              Our Pharmacist
            </Link>
            <Link
              to="/pharmacy-information"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
            >
              Pharmacy Transparency &amp; Info
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
            >
              Contact Us
            </Link>
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-500 hover:bg-slate-100"
            >
              Owner Admin Portal
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white"
            >
              <Phone className="h-4 w-4" />
              Contact / Call Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
