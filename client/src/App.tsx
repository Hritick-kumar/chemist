import React, { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { publicApi } from './lib/api';
import { PharmacyProfile, StockSummary } from './types/pharmacy';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { PharmacistPage } from './pages/PharmacistPage';
import { ContactPage } from './pages/ContactPage';
import { PharmacyInformationPage } from './pages/PharmacyInformationPage';
import { MedicinesPage } from './pages/MedicinesPage';
import { LegalPage } from './pages/LegalPage';
import { AdminPage } from './pages/AdminPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  const [profile, setProfile] = useState<PharmacyProfile | null>(null);
  const [stockSummary, setStockSummary] = useState<StockSummary | null>(null);
  const [serverBaseUrl, setServerBaseUrl] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  const loadPublicData = useCallback(async () => {
    try {
      const res = await publicApi.getPharmacy();
      setProfile(res.profile);
      setStockSummary(res.stockSummary);
      setServerBaseUrl(res.publicBaseUrl);
    } catch (err) {
      console.error('Failed to fetch pharmacy info:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPublicData();
  }, [loadPublicData]);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-white">
        <Navbar profile={profile} />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage profile={profile} stockSummary={stockSummary} />} />
            <Route path="/about" element={<AboutPage profile={profile} loading={loading} />} />
            <Route
              path="/pharmacist"
              element={<PharmacistPage profile={profile} loading={loading} />}
            />
            <Route path="/contact" element={<ContactPage profile={profile} />} />
            <Route
              path="/pharmacy-information"
              element={
                <PharmacyInformationPage
                  profile={profile}
                  stockSummary={stockSummary}
                  serverBaseUrl={serverBaseUrl}
                  loading={loading}
                />
              }
            />
            <Route path="/medicines" element={<MedicinesPage profile={profile} />} />
            <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
            <Route path="/terms" element={<LegalPage type="terms" />} />
            <Route path="/disclaimer" element={<LegalPage type="disclaimer" />} />
            <Route path="/admin" element={<AdminPage onProfileUpdated={loadPublicData} />} />
          </Routes>
        </div>
        <Footer profile={profile} />
      </div>
    </BrowserRouter>
  );
}

export default App;
