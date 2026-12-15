import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Download, Printer, QrCode, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getPublicSiteUrl } from '../lib/api';

interface PharmacyQRCardProps {
  pharmacyName?: string;
  cityState?: string;
  serverBaseUrl?: string;
  showPrintButton?: boolean;
  compact?: boolean;
}

export const PharmacyQRCard: React.FC<PharmacyQRCardProps> = ({
  pharmacyName = 'Gupta Medical Store',
  cityState = 'Nizamgarh, Uttar Pradesh, India',
  serverBaseUrl,
  showPrintButton = true,
  compact = false
}) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const baseUrl = getPublicSiteUrl(serverBaseUrl);
  const targetUrl = `${baseUrl}/pharmacy-information`;

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(targetUrl, {
      width: 480,
      margin: 2,
      color: {
        dark: '#064e3b',
        light: '#ffffff'
      },
      errorCorrectionLevel: 'H'
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch((err) => {
        console.error('QR generation failed:', err);
      });
    return () => {
      active = false;
    };
  }, [targetUrl]);

  const handleDownloadBrandedPng = async () => {
    const canvas = document.createElement('canvas');
    canvas.width = 900;
    canvas.height = 1140;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // White card background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Outer border
    ctx.strokeStyle = '#059669';
    ctx.lineWidth = 12;
    ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

    // Top emerald banner
    ctx.fillStyle = '#059669';
    ctx.fillRect(24, 24, canvas.width - 48, 200);

    // Store Name
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 46px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(pharmacyName, canvas.width / 2, 115);

    ctx.fillStyle = '#d1fae5';
    ctx.font = '600 24px sans-serif';
    ctx.fillText(cityState, canvas.width / 2, 165);

    // Label
    ctx.fillStyle = '#064e3b';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText('Scan for Pharmacy Information', canvas.width / 2, 300);

    ctx.fillStyle = '#475569';
    ctx.font = '500 22px sans-serif';
    ctx.fillText('Drug Licence • Registered Pharmacist • Medicine Availability', canvas.width / 2, 345);

    // Draw QR code
    const qrCanvas = document.createElement('canvas');
    await QRCode.toCanvas(qrCanvas, targetUrl, {
      width: 520,
      margin: 2,
      color: { dark: '#064e3b', light: '#ffffff' },
      errorCorrectionLevel: 'H'
    });
    ctx.drawImage(qrCanvas, (canvas.width - 520) / 2, 390, 520, 520);

    // Footer URL & note
    ctx.fillStyle = '#0f766e';
    ctx.font = '600 22px sans-serif';
    ctx.fillText(targetUrl, canvas.width / 2, 975);

    ctx.fillStyle = '#64748b';
    ctx.font = '500 18px sans-serif';
    ctx.fillText('Public Pharmacy Transparency Portal', canvas.width / 2, 1025);

    const pngUrl = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = pngUrl;
    a.download = 'gupta-medical-store-pharmacy-info-qr.png';
    a.click();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className={`print-only-poster rounded-3xl border border-emerald-200 bg-white shadow-card ${
        compact ? 'p-6' : 'p-8 sm:p-10'
      }`}
    >
      <div className="flex flex-col items-center text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700">
          <QrCode className="h-3.5 w-3.5" />
          Public Counter QR Code
        </div>

        <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">{pharmacyName}</h3>
        <p className="mt-1 text-sm font-medium text-emerald-700">{cityState}</p>

        <div className="mt-5 rounded-2xl border-2 border-emerald-100 bg-gradient-to-b from-emerald-50/50 to-white p-4 shadow-inner">
          {qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt={`QR code for ${pharmacyName} pharmacy information`}
              className={compact ? 'h-44 w-44 rounded-lg' : 'h-56 w-56 rounded-lg sm:h-64 sm:w-64'}
            />
          ) : (
            <div className="flex h-56 w-56 items-center justify-center rounded-lg bg-slate-100 text-xs text-slate-500">
              Generating QR...
            </div>
          )}
        </div>

        <p className="mt-5 text-base font-bold text-emerald-900">Scan for Pharmacy Information</p>
        <p className="mt-1 max-w-sm text-xs leading-relaxed text-slate-500">
          Point any smartphone camera to view drug licence details, registered pharmacist
          information, and medicine availability.
        </p>

        <p className="mt-3 break-all rounded-lg bg-slate-50 px-3 py-1.5 font-mono text-[11px] text-slate-600">
          {targetUrl}
        </p>

        <div className="no-print mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleDownloadBrandedPng}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
          >
            <Download className="h-4 w-4" />
            Download QR (PNG)
          </button>

          {showPrintButton && (
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-100"
            >
              <Printer className="h-4 w-4" />
              Print Counter Poster
            </button>
          )}

          {compact && (
            <Link
              to="/pharmacy-information"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              Open Info Page
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};
