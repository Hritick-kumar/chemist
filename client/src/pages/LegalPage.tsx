import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';
import { usePageMeta } from '../lib/seo';

interface LegalPageProps {
  type: 'privacy' | 'terms' | 'disclaimer';
}

const CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    heading: 'Privacy Policy',
    paragraphs: [
      'Gupta Medical Store respects the privacy of all visitors to this informational pharmacy website. This public website does not require customer account registration or collect online payment details.',
      'When you contact Gupta Medical Store by phone or WhatsApp, any prescription or medicine enquiry you share is used solely to assist you with in-store pharmacy services.',
      'Administrative credentials and internal inventory notes are restricted to the password-protected store owner portal and are never exposed on public pages.'
    ]
  },
  terms: {
    title: 'Terms and Conditions',
    heading: 'Terms and Conditions',
    paragraphs: [
      'This website is an informational portal for Gupta Medical Store, Nizamgarh, Uttar Pradesh, India. Currently, placeholder and sample demo records are displayed for demonstration until verified by the store owner.',
      'Medicine availability shown online is indicative and subject to real-time counter dispensing. Please call or visit the store to confirm availability before travelling.',
      'Prescription-only (Schedule H / H1 / X) medicines are never sold online without restriction and are dispensed strictly in person at the pharmacy counter against a valid registered medical practitioner’s prescription.'
    ]
  },
  disclaimer: {
    title: 'Medical & Compliance Disclaimer',
    heading: 'Medical & Compliance Disclaimer',
    paragraphs: [
      'Information displayed on this website—including medicine compositions, categories, and availability—is for general informational purposes only and does not constitute medical advice, diagnosis, or prescription.',
      'Always consult a qualified medical practitioner before starting, stopping, or changing any medication. In a medical emergency, contact local emergency healthcare services immediately.',
      'All drug licence, pharmacist registration, and stock fields are configurable by the store owner and do not by themselves establish legal compliance. Final details must be verified and aligned with applicable Uttar Pradesh Food Safety & Drug Administration (UPFSDA) orders.'
    ]
  }
};

export const LegalPage: React.FC<LegalPageProps> = ({ type }) => {
  const doc = CONTENT[type];
  usePageMeta(`${doc.title} | Gupta Medical Store`, doc.paragraphs[0]);

  return (
    <main className="bg-slate-50/60 py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <article className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:p-10">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Shield className="h-5 w-5" />
            </div>
            <h1 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {doc.heading}
            </h1>
          </div>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            {doc.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </article>
      </div>
    </main>
  );
};
