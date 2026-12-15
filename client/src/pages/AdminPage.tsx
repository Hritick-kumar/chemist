import React, { useCallback, useEffect, useState } from 'react';
import {
  LayoutDashboard,
  Pill,
  Building2,
  UserCheck,
  QrCode,
  History,
  LogOut,
  Plus,
  Search,
  Pencil,
  Trash2,
  CheckCircle2,
  XCircle,
  Upload,
  Save,
  Lock,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  X
} from 'lucide-react';
import {
  adminApi,
  clearStoredToken,
  getStoredToken,
  resolveAssetUrl,
  setStoredToken
} from '../lib/api';
import { formatDateTime, usePageMeta } from '../lib/seo';
import {
  AdminMedicine,
  AdminUser,
  InventoryHistoryItem,
  PaginationInfo,
  PharmacyProfile,
  StockSummary
} from '../types/pharmacy';
import { PharmacyQRCard } from '../components/PharmacyQRCard';

type AdminTab = 'overview' | 'medicines' | 'pharmacy' | 'pharmacist' | 'qr' | 'history';

interface AdminPageProps {
  onProfileUpdated?: () => void;
}

const EMPTY_MED_FORM = {
  medicineName: '',
  brandName: '',
  genericName: '',
  manufacturer: '',
  composition: '',
  dosageForm: 'Tablet',
  category: 'General Wellness',
  stockQuantity: 10,
  availabilityStatus: 'In Stock' as 'In Stock' | 'Out of Stock',
  prescriptionRequired: false,
  isSampleData: false,
  internalSupplierNote: ''
};

export const AdminPage: React.FC<AdminPageProps> = ({ onProfileUpdated }) => {
  usePageMeta(
    'Owner Admin Portal | Gupta Medical Store',
    'Secure store management dashboard for Gupta Medical Store, Nizamgarh.'
  );

  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [authChecking, setAuthChecking] = useState<boolean>(true);
  const [loginEmail, setLoginEmail] = useState<string>('');
  const [loginPassword, setLoginPassword] = useState<string>('');
  const [loginError, setLoginError] = useState<string>('');
  const [loggingIn, setLoggingIn] = useState<boolean>(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [stats, setStats] = useState<StockSummary | null>(null);
  const [profile, setProfile] = useState<PharmacyProfile | null>(null);
  const [serverBaseUrl, setServerBaseUrl] = useState<string>('');
  const [history, setHistory] = useState<InventoryHistoryItem[]>([]);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Medicines state
  const [medicines, setMedicines] = useState<AdminMedicine[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [dosageForms, setDosageForms] = useState<string[]>([]);
  const [medPagination, setMedPagination] = useState<PaginationInfo>({
    total: 0,
    page: 1,
    limit: 12,
    totalPages: 1
  });
  const [medSearch, setMedSearch] = useState<string>('');
  const [medCategory, setMedCategory] = useState<string>('All');
  const [medAvailability, setMedAvailability] = useState<string>('All');
  const [medSort, setMedSort] = useState<string>('lastUpdated_desc');
  const [medPage, setMedPage] = useState<number>(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [medLoading, setMedLoading] = useState<boolean>(false);

  // Medicine modal state
  const [medModalOpen, setMedModalOpen] = useState<boolean>(false);
  const [editingMedId, setEditingMedId] = useState<string | null>(null);
  const [medForm, setMedForm] = useState(EMPTY_MED_FORM);
  const [savingMed, setSavingMed] = useState<boolean>(false);

  // Pharmacy & Pharmacist save state
  const [savingProfile, setSavingProfile] = useState<boolean>(false);
  const [uploadingPhoto, setUploadingPhoto] = useState<boolean>(false);

  const showToast = (type: 'success' | 'error', text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  };

  const loadDashboard = useCallback(async () => {
    const data = await adminApi.getDashboard();
    setStats(data.stats);
    setProfile(data.profile);
    setHistory(data.recentHistory);
    setServerBaseUrl(data.publicBaseUrl);
  }, []);

  const loadMedicines = useCallback(async () => {
    setMedLoading(true);
    try {
      const res = await adminApi.getMedicines({
        search: medSearch,
        category: medCategory,
        availability: medAvailability,
        sort: medSort,
        page: medPage,
        limit: 12
      });
      setMedicines(res.items);
      setMedPagination(res.pagination);
      setCategories(res.categories);
      setDosageForms(res.dosageForms);
      setSelectedIds([]);
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Failed to load medicines.');
    } finally {
      setMedLoading(false);
    }
  }, [medSearch, medCategory, medAvailability, medSort, medPage]);

  useEffect(() => {
    const initAuth = async () => {
      const token = getStoredToken();
      if (token) {
        try {
          const res = await adminApi.me();
          setAdmin(res.admin);
          await loadDashboard();
          return;
        } catch {
          clearStoredToken();
        }
      }

      // Direct owner access when enabled on server
      try {
        const direct = await adminApi.directLogin();
        setStoredToken(direct.token);
        setAdmin(direct.admin);
        await loadDashboard();
      } catch {
        setAdmin(null);
      } finally {
        setAuthChecking(false);
      }
    };

    initAuth().finally(() => setAuthChecking(false));
  }, [loadDashboard]);

  useEffect(() => {
    if (admin && activeTab === 'medicines') {
      loadMedicines();
    }
  }, [admin, activeTab, loadMedicines]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    try {
      const res = await adminApi.login(loginEmail.trim(), loginPassword);
      setStoredToken(res.token);
      setAdmin(res.admin);
      await loadDashboard();
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : 'Login failed.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    clearStoredToken();
    setAdmin(null);
    setProfile(null);
  };

  const openAddMedicine = () => {
    setEditingMedId(null);
    setMedForm(EMPTY_MED_FORM);
    setMedModalOpen(true);
  };

  const openEditMedicine = (med: AdminMedicine) => {
    setEditingMedId(med._id);
    setMedForm({
      medicineName: med.medicineName,
      brandName: med.brandName,
      genericName: med.genericName,
      manufacturer: med.manufacturer,
      composition: med.composition,
      dosageForm: med.dosageForm,
      category: med.category,
      stockQuantity: med.stockQuantity,
      availabilityStatus: med.availabilityStatus,
      prescriptionRequired: med.prescriptionRequired,
      isSampleData: med.isSampleData,
      internalSupplierNote: med.internalSupplierNote || ''
    });
    setMedModalOpen(true);
  };

  const handleSaveMedicine = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingMed(true);
    try {
      if (editingMedId) {
        await adminApi.updateMedicine(editingMedId, medForm);
        showToast('success', 'Medicine updated successfully.');
      } else {
        await adminApi.createMedicine(medForm);
        showToast('success', 'New medicine added to inventory.');
      }
      setMedModalOpen(false);
      await Promise.all([loadMedicines(), loadDashboard()]);
      onProfileUpdated?.();
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Could not save medicine.');
    } finally {
      setSavingMed(false);
    }
  };

  const handleDeleteMedicine = async (med: AdminMedicine) => {
    if (!window.confirm(`Remove "${med.medicineName}" from inventory?`)) return;
    try {
      await adminApi.deleteMedicine(med._id);
      showToast('success', `Deleted "${med.medicineName}".`);
      await Promise.all([loadMedicines(), loadDashboard()]);
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Failed to delete medicine.');
    }
  };

  const handleQuickToggleStatus = async (med: AdminMedicine) => {
    const nextStatus = med.availabilityStatus === 'In Stock' ? 'Out of Stock' : 'In Stock';
    const nextQty = nextStatus === 'Out of Stock' ? 0 : Math.max(1, med.stockQuantity || 10);
    try {
      await adminApi.updateMedicine(med._id, {
        availabilityStatus: nextStatus,
        stockQuantity: nextQty
      });
      showToast('success', `${med.medicineName} marked as ${nextStatus}.`);
      await Promise.all([loadMedicines(), loadDashboard()]);
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Stock update failed.');
    }
  };

  const handleBulkStatus = async (status: 'In Stock' | 'Out of Stock') => {
    if (selectedIds.length === 0) return;
    try {
      const res = await adminApi.bulkUpdateAvailability(selectedIds, status);
      showToast('success', `Updated ${res.modifiedCount} medicine(s) to ${status}.`);
      await Promise.all([loadMedicines(), loadDashboard()]);
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Bulk update failed.');
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    setSavingProfile(true);
    try {
      const res = await adminApi.updatePharmacy(profile);
      setProfile(res.profile);
      showToast('success', 'Pharmacy & pharmacist details saved.');
      await loadDashboard();
      onProfileUpdated?.();
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Failed to save profile.');
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPhoto(true);
    try {
      const res = await adminApi.uploadPharmacistPhoto(file);
      setProfile(res.profile);
      showToast('success', 'Pharmacist photograph uploaded successfully.');
      onProfileUpdated?.();
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Photo upload failed.');
    } finally {
      setUploadingPhoto(false);
      e.target.value = '';
    }
  };

  if (authChecking) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-sm font-medium text-slate-500">Checking admin session...</div>
      </div>
    );
  }

  // LOGIN SCREEN
  if (!admin) {
    return (
      <main className="flex min-h-[75vh] items-center justify-center bg-slate-50/70 px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-emerald-100 bg-white p-8 shadow-card">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-sm">
              <Lock className="h-6 w-6" />
            </div>
            <h1 className="mt-4 font-display text-2xl font-bold text-slate-900">
              Store Owner Admin Login
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Sign in to manage Gupta Medical Store profile, medicines, and QR code.
            </p>
          </div>

          {loginError && (
            <div className="mt-5 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@guptamedicalstore.example"
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Password
              </label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter your password"
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700 disabled:opacity-60"
            >
              {loggingIn ? 'Signing in...' : 'Sign In to Dashboard'}
            </button>
          </form>
        </div>
      </main>
    );
  }

  const tabs: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="h-4 w-4" /> },
    { id: 'medicines', label: 'Medicines & Stock', icon: <Pill className="h-4 w-4" /> },
    { id: 'pharmacy', label: 'Pharmacy & Licence', icon: <Building2 className="h-4 w-4" /> },
    { id: 'pharmacist', label: 'Pharmacist Profile', icon: <UserCheck className="h-4 w-4" /> },
    { id: 'qr', label: 'QR Code Poster', icon: <QrCode className="h-4 w-4" /> },
    { id: 'history', label: 'Recent Changes', icon: <History className="h-4 w-4" /> }
  ];

  return (
    <main className="min-h-[80vh] bg-slate-50/70 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Toast */}
        {toast && (
          <div
            className={`fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-white shadow-lg ${
              toast.type === 'success' ? 'bg-emerald-600' : 'bg-rose-600'
            }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <AlertCircle className="h-4 w-4" />
            )}
            <span>{toast.text}</span>
          </div>
        )}

        {/* Top Bar */}
        <div className="no-print flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:flex-row sm:items-center">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-900">
              Gupta Medical Store — Admin Dashboard
            </h1>
            <p className="text-sm text-slate-500">
              Signed in as <span className="font-semibold text-slate-700">{admin.name}</span> (
              {admin.email})
            </p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 sm:self-auto"
          >
            <LogOut className="h-4 w-4" />
            Log Out
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="no-print mt-6 flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                activeTab === tab.id
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-emerald-50 hover:text-emerald-800'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="mt-6 space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
                <div className="text-xs font-semibold uppercase text-slate-500">Total Medicines</div>
                <div className="mt-2 text-3xl font-extrabold text-slate-900">
                  {stats?.totalMedicines ?? 0}
                </div>
              </div>
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5 shadow-soft">
                <div className="text-xs font-semibold uppercase text-emerald-700">In Stock</div>
                <div className="mt-2 text-3xl font-extrabold text-emerald-800">
                  {stats?.inStockCount ?? 0}
                </div>
              </div>
              <div className="rounded-2xl border border-rose-100 bg-rose-50/70 p-5 shadow-soft">
                <div className="text-xs font-semibold uppercase text-rose-700">Out of Stock</div>
                <div className="mt-2 text-3xl font-extrabold text-rose-800">
                  {stats?.outOfStockCount ?? 0}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
                <div className="text-xs font-semibold uppercase text-slate-500">
                  Last Stock Update
                </div>
                <div className="mt-2 text-sm font-bold text-slate-800">
                  {formatDateTime(stats?.lastStockUpdatedAt)}
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900">Recent Changes</h2>
                <button
                  type="button"
                  onClick={() => setActiveTab('history')}
                  className="text-sm font-semibold text-emerald-700 hover:text-emerald-800"
                >
                  View All
                </button>
              </div>
              <ul className="mt-4 divide-y divide-slate-100">
                {history.slice(0, 6).map((item) => (
                  <li key={item._id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                    <span className="font-medium text-slate-800">{item.summary}</span>
                    <span className="text-xs text-slate-500">{formatDateTime(item.createdAt)}</span>
                  </li>
                ))}
                {history.length === 0 && (
                  <li className="py-4 text-sm text-slate-500">No changes recorded yet.</li>
                )}
              </ul>
            </div>
          </div>
        )}

        {/* TAB: MEDICINES & STOCK */}
        {activeTab === 'medicines' && (
          <div className="mt-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-slate-900">
                Manage Medicines ({medPagination.total})
              </h2>
              <button
                type="button"
                onClick={openAddMedicine}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700"
              >
                <Plus className="h-4 w-4" />
                Add Medicine
              </button>
            </div>

            {/* Filters */}
            <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-soft md:grid-cols-12">
              <div className="relative md:col-span-4">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={medSearch}
                  onChange={(e) => {
                    setMedSearch(e.target.value);
                    setMedPage(1);
                  }}
                  placeholder="Search medicines..."
                  className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-sm focus:border-emerald-500 focus:outline-none"
                />
              </div>
              <div className="md:col-span-3">
                <select
                  value={medCategory}
                  onChange={(e) => {
                    setMedCategory(e.target.value);
                    setMedPage(1);
                  }}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                >
                  <option value="All">All Categories</option>
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2">
                <select
                  value={medAvailability}
                  onChange={(e) => {
                    setMedAvailability(e.target.value);
                    setMedPage(1);
                  }}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                >
                  <option value="All">All Status</option>
                  <option value="In Stock">In Stock</option>
                  <option value="Out of Stock">Out of Stock</option>
                </select>
              </div>
              <div className="md:col-span-3">
                <select
                  value={medSort}
                  onChange={(e) => setMedSort(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                >
                  <option value="lastUpdated_desc">Recently Updated</option>
                  <option value="medicineName_asc">Name (A–Z)</option>
                  <option value="stock_asc">Stock (Low to High)</option>
                  <option value="stock_desc">Stock (High to Low)</option>
                </select>
              </div>
            </div>

            {/* Bulk Action Bar */}
            {selectedIds.length > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm">
                <span className="font-semibold text-emerald-900">
                  {selectedIds.length} item(s) selected
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleBulkStatus('In Stock')}
                    className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                  >
                    Mark In Stock
                  </button>
                  <button
                    type="button"
                    onClick={() => handleBulkStatus('Out of Stock')}
                    className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
                  >
                    Mark Out of Stock
                  </button>
                </div>
              </div>
            )}

            {/* Table */}
            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-soft">
              <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                  <tr>
                    <th className="p-3.5">
                      <input
                        type="checkbox"
                        aria-label="Select all"
                        checked={
                          medicines.length > 0 && selectedIds.length === medicines.length
                        }
                        onChange={(e) =>
                          setSelectedIds(e.target.checked ? medicines.map((m) => m._id) : [])
                        }
                      />
                    </th>
                    <th className="p-3.5">Medicine / Generic</th>
                    <th className="p-3.5">Category &amp; Form</th>
                    <th className="p-3.5">Stock Qty</th>
                    <th className="p-3.5">Availability</th>
                    <th className="p-3.5">Last Updated</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {medLoading ? (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-slate-500">
                        Loading inventory...
                      </td>
                    </tr>
                  ) : medicines.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-slate-500">
                        No medicines found.
                      </td>
                    </tr>
                  ) : (
                    medicines.map((med) => (
                      <tr key={med._id} className="hover:bg-slate-50/70">
                        <td className="p-3.5">
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(med._id)}
                            onChange={(e) =>
                              setSelectedIds((prev) =>
                                e.target.checked
                                  ? [...prev, med._id]
                                  : prev.filter((id) => id !== med._id)
                              )
                            }
                          />
                        </td>
                        <td className="p-3.5">
                          <div className="font-bold text-slate-900">{med.medicineName}</div>
                          <div className="text-xs text-slate-500">
                            {med.genericName} • {med.brandName}
                          </div>
                        </td>
                        <td className="p-3.5 text-xs text-slate-600">
                          <div className="font-medium">{med.category}</div>
                          <div>{med.dosageForm}</div>
                        </td>
                        <td className="p-3.5 font-semibold text-slate-800">{med.stockQuantity}</td>
                        <td className="p-3.5">
                          <button
                            type="button"
                            onClick={() => handleQuickToggleStatus(med)}
                            title="Click to toggle stock status"
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                              med.availabilityStatus === 'In Stock'
                                ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                                : 'bg-rose-100 text-rose-800 hover:bg-rose-200'
                            }`}
                          >
                            {med.availabilityStatus === 'In Stock' ? (
                              <CheckCircle2 className="h-3.5 w-3.5" />
                            ) : (
                              <XCircle className="h-3.5 w-3.5" />
                            )}
                            {med.availabilityStatus}
                          </button>
                        </td>
                        <td className="p-3.5 text-xs text-slate-500">
                          {formatDateTime(med.lastUpdatedAt)}
                        </td>
                        <td className="p-3.5 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => openEditMedicine(med)}
                              className="rounded-lg p-1.5 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                              title="Edit"
                            >
                              <Pencil className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteMedicine(med)}
                              className="rounded-lg p-1.5 text-slate-600 hover:bg-rose-50 hover:text-rose-700"
                              title="Delete"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {medPagination.totalPages > 1 && (
              <div className="flex items-center justify-center gap-2">
                <button
                  type="button"
                  disabled={medPage <= 1}
                  onClick={() => setMedPage((p) => Math.max(1, p - 1))}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" /> Prev
                </button>
                <span className="text-xs font-medium text-slate-600">
                  Page {medPagination.page} of {medPagination.totalPages}
                </span>
                <button
                  type="button"
                  disabled={medPage >= medPagination.totalPages}
                  onClick={() => setMedPage((p) => Math.min(medPagination.totalPages, p + 1))}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold disabled:opacity-40"
                >
                  Next <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* TAB: PHARMACY & LICENCE */}
        {activeTab === 'pharmacy' && profile && (
          <form
            onSubmit={handleSaveProfile}
            className="mt-6 space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Pharmacy Profile &amp; Drug Licence Details
                </h2>
                <p className="text-xs text-slate-500">
                  Update store contact details, business hours, and official drug licence fields.
                </p>
              </div>
              <button
                type="submit"
                disabled={savingProfile}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
              >
                <Save className="h-4 w-4" />
                {savingProfile ? 'Saving...' : 'Save Changes'}
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600">Pharmacy Name</label>
                <input
                  type="text"
                  value={profile.pharmacyName}
                  onChange={(e) => setProfile({ ...profile, pharmacyName: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">
                  Drug Licence Number
                </label>
                <input
                  type="text"
                  value={profile.drugLicenceNumber}
                  onChange={(e) => setProfile({ ...profile, drugLicenceNumber: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">Licence Type</label>
                <input
                  type="text"
                  value={profile.licenceType}
                  onChange={(e) => setProfile({ ...profile, licenceType: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">
                  Licence Holder Name
                </label>
                <input
                  type="text"
                  value={profile.licenceHolderName}
                  onChange={(e) => setProfile({ ...profile, licenceHolderName: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">
                  Licensing Authority
                </label>
                <input
                  type="text"
                  value={profile.licensingAuthority}
                  onChange={(e) => setProfile({ ...profile, licensingAuthority: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">
                  Licence Valid Upto
                </label>
                <input
                  type="text"
                  value={profile.licenceValidUpto}
                  onChange={(e) => setProfile({ ...profile, licenceValidUpto: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600">
                  Registered Pharmacy Address
                </label>
                <input
                  type="text"
                  value={profile.registeredAddress}
                  onChange={(e) => setProfile({ ...profile, registeredAddress: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">Contact Number</label>
                <input
                  type="text"
                  value={profile.contactNumber}
                  onChange={(e) => setProfile({ ...profile, contactNumber: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">
                  WhatsApp Number (digits with country code, e.g. 9198...)
                </label>
                <input
                  type="text"
                  value={profile.whatsappNumber}
                  onChange={(e) => setProfile({ ...profile, whatsappNumber: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600">Business Hours</label>
                <input
                  type="text"
                  value={profile.businessHours}
                  onChange={(e) => setProfile({ ...profile, businessHours: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600">
                  Google Maps Link
                </label>
                <input
                  type="text"
                  value={profile.googleMapsUrl}
                  onChange={(e) => setProfile({ ...profile, googleMapsUrl: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="flex items-center gap-2 sm:col-span-2">
                <input
                  id="isDemoData"
                  type="checkbox"
                  checked={profile.isDemoData}
                  onChange={(e) => setProfile({ ...profile, isDemoData: e.target.checked })}
                />
                <label htmlFor="isDemoData" className="text-sm font-medium text-slate-700">
                  Show &ldquo;Placeholder Details&rdquo; badge (uncheck once verified details are
                  entered)
                </label>
              </div>
            </div>
          </form>
        )}

        {/* TAB: PHARMACIST PROFILE */}
        {activeTab === 'pharmacist' && profile && (
          <form
            onSubmit={handleSaveProfile}
            className="mt-6 space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Registered Pharmacist Details &amp; Photo
                </h2>
                <p className="text-xs text-slate-500">
                  Upload pharmacist photograph and update registration details.
                </p>
              </div>
              <button
                type="submit"
                disabled={savingProfile}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
              >
                <Save className="h-4 w-4" />
                {savingProfile ? 'Saving...' : 'Save Pharmacist Info'}
              </button>
            </div>

            <div className="flex flex-col items-center gap-6 rounded-2xl bg-slate-50 p-5 sm:flex-row">
              <img
                src={resolveAssetUrl(profile.pharmacist.photoUrl)}
                alt="Pharmacist preview"
                className="h-28 w-28 rounded-2xl border-2 border-emerald-200 object-cover"
              />
              <div>
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-emerald-700 shadow-sm ring-1 ring-emerald-200 hover:bg-emerald-50">
                  <Upload className="h-4 w-4" />
                  {uploadingPhoto ? 'Uploading...' : 'Upload New Photo (JPG/PNG/WEBP)'}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>
                <p className="mt-2 text-xs text-slate-500">Maximum file size: 3 MB.</p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600">Full Name</label>
                <input
                  type="text"
                  value={profile.pharmacist.fullName}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      pharmacist: { ...profile.pharmacist, fullName: e.target.value }
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">Qualification</label>
                <input
                  type="text"
                  value={profile.pharmacist.qualification}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      pharmacist: { ...profile.pharmacist, qualification: e.target.value }
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">
                  Pharmacist Registration Number
                </label>
                <input
                  type="text"
                  value={profile.pharmacist.registrationNumber}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      pharmacist: { ...profile.pharmacist, registrationNumber: e.target.value }
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">
                  Registration Authority
                </label>
                <input
                  type="text"
                  value={profile.pharmacist.registrationAuthority}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      pharmacist: {
                        ...profile.pharmacist,
                        registrationAuthority: e.target.value
                      }
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600">
                  Professional Information
                </label>
                <textarea
                  rows={3}
                  value={profile.pharmacist.professionalBio}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      pharmacist: { ...profile.pharmacist, professionalBio: e.target.value }
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>
          </form>
        )}

        {/* TAB: QR CODE */}
        {activeTab === 'qr' && (
          <div className="mx-auto mt-6 max-w-xl">
            <PharmacyQRCard
              pharmacyName={profile?.pharmacyName}
              cityState={`${profile?.city || 'Nizamgarh'}, ${profile?.state || 'Uttar Pradesh'}, India`}
              serverBaseUrl={serverBaseUrl}
              showPrintButton
            />
          </div>
        )}

        {/* TAB: HISTORY */}
        {activeTab === 'history' && (
          <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
            <h2 className="text-lg font-bold text-slate-900">Inventory &amp; Profile History</h2>
            <ul className="mt-4 divide-y divide-slate-100">
              {history.map((item) => (
                <li key={item._id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                  <div>
                    <span className="font-semibold text-slate-800">{item.summary}</span>
                    <span className="ml-2 text-xs text-slate-500">by {item.performedBy}</span>
                  </div>
                  <span className="text-xs text-slate-500">{formatDateTime(item.createdAt)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* ADD / EDIT MEDICINE MODAL */}
      {medModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-xl sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-lg font-bold text-slate-900">
                {editingMedId ? 'Edit Medicine' : 'Add New Medicine'}
              </h3>
              <button
                type="button"
                onClick={() => setMedModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveMedicine} className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600">Medicine Name *</label>
                <input
                  required
                  type="text"
                  value={medForm.medicineName}
                  onChange={(e) => setMedForm({ ...medForm, medicineName: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">Brand Name *</label>
                <input
                  required
                  type="text"
                  value={medForm.brandName}
                  onChange={(e) => setMedForm({ ...medForm, brandName: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">Generic Name *</label>
                <input
                  required
                  type="text"
                  value={medForm.genericName}
                  onChange={(e) => setMedForm({ ...medForm, genericName: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">Manufacturer *</label>
                <input
                  required
                  type="text"
                  value={medForm.manufacturer}
                  onChange={(e) => setMedForm({ ...medForm, manufacturer: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600">Composition *</label>
                <input
                  required
                  type="text"
                  value={medForm.composition}
                  onChange={(e) => setMedForm({ ...medForm, composition: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">Category</label>
                <select
                  value={medForm.category}
                  onChange={(e) => setMedForm({ ...medForm, category: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">Dosage Form</label>
                <select
                  value={medForm.dosageForm}
                  onChange={(e) => setMedForm({ ...medForm, dosageForm: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                >
                  {dosageForms.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">
                  Stock Quantity (Admin Only)
                </label>
                <input
                  type="number"
                  min={0}
                  value={medForm.stockQuantity}
                  onChange={(e) =>
                    setMedForm({ ...medForm, stockQuantity: Math.max(0, Number(e.target.value)) })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">
                  Availability Status
                </label>
                <select
                  value={medForm.availabilityStatus}
                  onChange={(e) =>
                    setMedForm({
                      ...medForm,
                      availabilityStatus: e.target.value as 'In Stock' | 'Out of Stock'
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                >
                  <option value="In Stock">In Stock</option>
                  <option value="Out of Stock">Out of Stock</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600">
                  Internal Supplier / Purchase Note (Never Shown Publicly)
                </label>
                <input
                  type="text"
                  value={medForm.internalSupplierNote}
                  onChange={(e) =>
                    setMedForm({ ...medForm, internalSupplierNote: e.target.value })
                  }
                  placeholder="Optional internal distributor or batch reference"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div className="flex items-center gap-4 sm:col-span-2">
                <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={medForm.prescriptionRequired}
                    onChange={(e) =>
                      setMedForm({ ...medForm, prescriptionRequired: e.target.checked })
                    }
                  />
                  Prescription Required (Rx)
                </label>
                <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={medForm.isSampleData}
                    onChange={(e) => setMedForm({ ...medForm, isSampleData: e.target.checked })}
                  />
                  Mark as Sample Demo Data
                </label>
              </div>

              <div className="mt-2 flex justify-end gap-3 sm:col-span-2">
                <button
                  type="button"
                  onClick={() => setMedModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingMed}
                  className="rounded-xl bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
                >
                  {savingMed ? 'Saving...' : editingMedId ? 'Update Medicine' : 'Add Medicine'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};
