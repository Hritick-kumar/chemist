import {
  AdminMedicine,
  AdminUser,
  InventoryHistoryItem,
  PaginationInfo,
  PharmacyProfile,
  PublicMedicine,
  StockSummary
} from '../types/pharmacy';

const PROFILE_KEY = 'gms_demo_profile_v1';
const MEDICINES_KEY = 'gms_demo_medicines_v1';
const HISTORY_KEY = 'gms_demo_history_v1';

export const MEDICINE_CATEGORIES = [
  'Pain & Fever',
  'Antibiotics (Rx)',
  'Vitamins & Supplements',
  'Digestive Care',
  'Cardiac & Diabetes (Rx)',
  'Respiratory & Allergy',
  'First Aid & Topical',
  'General Wellness'
];

export const DOSAGE_FORMS = [
  'Tablet',
  'Capsule',
  'Syrup',
  'Suspension',
  'Injection',
  'Ointment / Cream',
  'Drops',
  'Inhaler',
  'Powder / Sachet',
  'Device / Other'
];

const DEFAULT_PROFILE: PharmacyProfile = {
  pharmacyName: 'Gupta Medical Store',
  tagline: 'Your Trusted Healthcare Partner in Nizamgarh',
  isDemoData: true,
  drugLicenceNumber: '[Placeholder: Enter Valid Drug Licence No. — Pending Owner Verification]',
  licenceType: '[Placeholder: Retail Pharmacy (Form 20 / 21) — To Be Verified]',
  licenceHolderName: '[Placeholder: Licence Holder Full Name]',
  licensingAuthority: '[Placeholder: UPFSDA / Licensing Authority — To Be Verified]',
  licenceValidUpto: '[Placeholder: DD/MM/YYYY]',
  registeredAddress: '[Placeholder: Main Market Road, Nizamgarh, Uttar Pradesh — Verify Exact Address]',
  city: 'Nizamgarh',
  state: 'Uttar Pradesh',
  country: 'India',
  contactNumber: '+91-00000-00000 (Placeholder)',
  whatsappNumber: '910000000000',
  email: 'contact@guptamedicalstore.example',
  businessHours: 'Monday – Saturday: 8:30 AM – 9:30 PM | Sunday: 9:30 AM – 2:00 PM (Placeholder)',
  googleMapsUrl: 'https://maps.google.com/?q=Nizamgarh+Uttar+Pradesh+India',
  pharmacist: {
    fullName: '[Placeholder: Registered Pharmacist Name]',
    qualification: '[Placeholder: D.Pharm / B.Pharm — Pending Verification]',
    registrationNumber: '[Placeholder: State Pharmacy Council Reg. No.]',
    registrationAuthority: '[Placeholder: Uttar Pradesh Pharmacy Council — To Be Verified]',
    professionalBio:
      'Placeholder profile: Dedicated to responsible medicine dispensing, clear dosage guidance, and attentive patient support for families in Nizamgarh.',
    photoUrl: '/images/pharmacist-avatar.jpg'
  },
  services: [
    {
      key: 'prescription_dispensing',
      title: 'Prescription Medicine Dispensing',
      description:
        'Dispensing of valid prescription medicines in person at the counter under registered pharmacist supervision.',
      enabled: true
    },
    {
      key: 'otc_healthcare',
      title: 'OTC Healthcare Products',
      description:
        'Everyday over-the-counter wellness, pain relief, digestive care, and first-aid essentials.',
      enabled: true
    },
    {
      key: 'general_essentials',
      title: 'General Healthcare Essentials',
      description:
        'Thermometers, blood pressure monitors, bandages, sanitizers, and daily family care items.',
      enabled: true
    },
    {
      key: 'pharmacist_assistance',
      title: 'Pharmacist Assistance',
      description:
        'Clear guidance on medicine storage, administration timings, and prescription label instructions.',
      enabled: true
    },
    {
      key: 'availability_enquiries',
      title: 'Medicine Availability Enquiries',
      description:
        'Quickly check current store availability by phone, WhatsApp, or our online stock directory before visiting.',
      enabled: true
    }
  ],
  transparencyNote:
    'All licence numbers, pharmacist credentials, and stock figures shown in this preview are configurable placeholders pending final verification by the store owner and alignment with applicable UPFSDA orders.',
  lastStockUpdatedAt: new Date().toISOString()
};

const nowIso = new Date().toISOString();

const DEFAULT_MEDICINES: AdminMedicine[] = [
  {
    _id: 'demo-med-1',
    medicineName: 'Dolo 650 (Sample)',
    brandName: 'Dolo',
    genericName: 'Paracetamol',
    manufacturer: 'Micro Labs Ltd (Sample)',
    composition: 'Paracetamol IP 650 mg',
    dosageForm: 'Tablet',
    category: 'Pain & Fever',
    stockQuantity: 45,
    availabilityStatus: 'In Stock',
    prescriptionRequired: false,
    isSampleData: true,
    internalSupplierNote: 'Sample internal record',
    lastUpdatedAt: nowIso
  },
  {
    _id: 'demo-med-2',
    medicineName: 'Pan-D Capsule (Sample)',
    brandName: 'Pan-D',
    genericName: 'Pantoprazole + Domperidone',
    manufacturer: 'Alkem Laboratories (Sample)',
    composition: 'Pantoprazole 40 mg + Domperidone 30 mg SR',
    dosageForm: 'Capsule',
    category: 'Digestive Care',
    stockQuantity: 30,
    availabilityStatus: 'In Stock',
    prescriptionRequired: false,
    isSampleData: true,
    internalSupplierNote: 'Sample internal record',
    lastUpdatedAt: nowIso
  },
  {
    _id: 'demo-med-3',
    medicineName: 'Augmentin 625 Duo (Sample)',
    brandName: 'Augmentin',
    genericName: 'Amoxycillin + Clavulanic Acid',
    manufacturer: 'GlaxoSmithKline (Sample)',
    composition: 'Amoxycillin 500 mg + Clavulanic Acid 125 mg',
    dosageForm: 'Tablet',
    category: 'Antibiotics (Rx)',
    stockQuantity: 18,
    availabilityStatus: 'In Stock',
    prescriptionRequired: true,
    isSampleData: true,
    internalSupplierNote: 'Schedule H prescription required at counter',
    lastUpdatedAt: nowIso
  },
  {
    _id: 'demo-med-4',
    medicineName: 'Shelcal 500 (Sample)',
    brandName: 'Shelcal',
    genericName: 'Calcium + Vitamin D3',
    manufacturer: 'Torrent Pharmaceuticals (Sample)',
    composition: 'Elemental Calcium 500 mg + Vitamin D3 250 IU',
    dosageForm: 'Tablet',
    category: 'Vitamins & Supplements',
    stockQuantity: 24,
    availabilityStatus: 'In Stock',
    prescriptionRequired: false,
    isSampleData: true,
    internalSupplierNote: 'Sample internal record',
    lastUpdatedAt: nowIso
  },
  {
    _id: 'demo-med-5',
    medicineName: 'Allegra 120 mg (Sample)',
    brandName: 'Allegra',
    genericName: 'Fexofenadine',
    manufacturer: 'Sanofi India (Sample)',
    composition: 'Fexofenadine Hydrochloride IP 120 mg',
    dosageForm: 'Tablet',
    category: 'Respiratory & Allergy',
    stockQuantity: 15,
    availabilityStatus: 'In Stock',
    prescriptionRequired: false,
    isSampleData: true,
    internalSupplierNote: 'Sample internal record',
    lastUpdatedAt: nowIso
  },
  {
    _id: 'demo-med-6',
    medicineName: 'Glycomet-GP 1 (Sample)',
    brandName: 'Glycomet-GP',
    genericName: 'Glimepiride + Metformin',
    manufacturer: 'USV Pvt Ltd (Sample)',
    composition: 'Glimepiride 1 mg + Metformin 500 mg SR',
    dosageForm: 'Tablet',
    category: 'Cardiac & Diabetes (Rx)',
    stockQuantity: 0,
    availabilityStatus: 'Out of Stock',
    prescriptionRequired: true,
    isSampleData: true,
    internalSupplierNote: 'Reorder pending - sample demo status',
    lastUpdatedAt: nowIso
  },
  {
    _id: 'demo-med-7',
    medicineName: 'Electral ORS Powder (Sample)',
    brandName: 'Electral',
    genericName: 'Oral Rehydration Salts',
    manufacturer: 'FDC Limited (Sample)',
    composition: 'WHO Formula ORS 21.8 g Sachet',
    dosageForm: 'Powder / Sachet',
    category: 'Digestive Care',
    stockQuantity: 60,
    availabilityStatus: 'In Stock',
    prescriptionRequired: false,
    isSampleData: true,
    internalSupplierNote: 'Sample internal record',
    lastUpdatedAt: nowIso
  },
  {
    _id: 'demo-med-8',
    medicineName: 'Betadine 5% Ointment (Sample)',
    brandName: 'Betadine',
    genericName: 'Povidone-Iodine',
    manufacturer: 'Win-Medicare (Sample)',
    composition: 'Povidone-Iodine IP 5% w/w',
    dosageForm: 'Ointment / Cream',
    category: 'First Aid & Topical',
    stockQuantity: 20,
    availabilityStatus: 'In Stock',
    prescriptionRequired: false,
    isSampleData: true,
    internalSupplierNote: 'Sample internal record',
    lastUpdatedAt: nowIso
  },
  {
    _id: 'demo-med-9',
    medicineName: 'Benadryl Cough Formula (Sample)',
    brandName: 'Benadryl',
    genericName: 'Diphenhydramine + Ammonium Chloride',
    manufacturer: 'Johnson & Johnson (Sample)',
    composition: 'Diphenhydramine 14.08 mg + Ammonium Chloride 138 mg / 5 ml',
    dosageForm: 'Syrup',
    category: 'Respiratory & Allergy',
    stockQuantity: 12,
    availabilityStatus: 'In Stock',
    prescriptionRequired: false,
    isSampleData: true,
    internalSupplierNote: 'Sample internal record',
    lastUpdatedAt: nowIso
  },
  {
    _id: 'demo-med-10',
    medicineName: 'Telma 40 (Sample)',
    brandName: 'Telma',
    genericName: 'Telmisartan',
    manufacturer: 'Glenmark Pharmaceuticals (Sample)',
    composition: 'Telmisartan IP 40 mg',
    dosageForm: 'Tablet',
    category: 'Cardiac & Diabetes (Rx)',
    stockQuantity: 22,
    availabilityStatus: 'In Stock',
    prescriptionRequired: true,
    isSampleData: true,
    internalSupplierNote: 'Prescription required at counter',
    lastUpdatedAt: nowIso
  }
];

const DEFAULT_HISTORY: InventoryHistoryItem[] = [
  {
    _id: 'demo-hist-1',
    action: 'MEDICINE_ADDED',
    summary: 'Initialized 10 clearly marked sample demo medicines',
    targetName: 'Initial Demo Inventory',
    performedBy: 'System Seed',
    createdAt: nowIso
  }
];

const DEMO_ADMIN: AdminUser = {
  id: 'demo-owner',
  name: 'Store Administrator',
  email: 'admin@guptamedicalstore.example',
  role: 'owner',
  lastLoginAt: nowIso
};

function readStore<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStore<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors in private mode
  }
}

function getProfileStore(): PharmacyProfile {
  return readStore<PharmacyProfile>(PROFILE_KEY, DEFAULT_PROFILE);
}

function getMedicinesStore(): AdminMedicine[] {
  return readStore<AdminMedicine[]>(MEDICINES_KEY, DEFAULT_MEDICINES);
}

function getHistoryStore(): InventoryHistoryItem[] {
  return readStore<InventoryHistoryItem[]>(HISTORY_KEY, DEFAULT_HISTORY);
}

function appendHistory(action: string, summary: string, targetName = ''): void {
  const list = getHistoryStore();
  const entry: InventoryHistoryItem = {
    _id: `demo-hist-${Date.now()}`,
    action,
    summary,
    targetName,
    performedBy: DEMO_ADMIN.name,
    createdAt: new Date().toISOString()
  };
  writeStore(HISTORY_KEY, [entry, ...list].slice(0, 50));
}

function filterAndPaginate(
  all: AdminMedicine[],
  params: {
    search?: string;
    category?: string;
    availability?: string;
    sort?: string;
    page?: number;
    limit?: number;
  }
) {
  let list = [...all];
  const q = (params.search || '').trim().toLowerCase();
  if (q) {
    list = list.filter(
      (m) =>
        m.medicineName.toLowerCase().includes(q) ||
        m.brandName.toLowerCase().includes(q) ||
        m.genericName.toLowerCase().includes(q) ||
        m.manufacturer.toLowerCase().includes(q) ||
        m.composition.toLowerCase().includes(q)
    );
  }
  if (params.category && params.category !== 'All') {
    list = list.filter((m) => m.category === params.category);
  }
  if (params.availability === 'In Stock' || params.availability === 'Out of Stock') {
    list = list.filter((m) => m.availabilityStatus === params.availability);
  }

  switch (params.sort) {
    case 'medicineName_desc':
      list.sort((a, b) => b.medicineName.localeCompare(a.medicineName));
      break;
    case 'lastUpdated_desc':
      list.sort((a, b) => new Date(b.lastUpdatedAt).getTime() - new Date(a.lastUpdatedAt).getTime());
      break;
    case 'availability_asc':
      list.sort((a, b) => a.availabilityStatus.localeCompare(b.availabilityStatus));
      break;
    case 'stock_asc':
      list.sort((a, b) => a.stockQuantity - b.stockQuantity);
      break;
    case 'stock_desc':
      list.sort((a, b) => b.stockQuantity - a.stockQuantity);
      break;
    default:
      list.sort((a, b) => a.medicineName.localeCompare(b.medicineName));
  }

  const page = Math.max(1, params.page || 1);
  const limit = Math.max(1, params.limit || 12);
  const total = list.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const paged = list.slice((page - 1) * limit, page * limit);

  return {
    paged,
    pagination: { total, page, limit, totalPages } as PaginationInfo
  };
}

function getStockSummary(profile: PharmacyProfile, meds: AdminMedicine[]): StockSummary {
  const inStockCount = meds.filter((m) => m.availabilityStatus === 'In Stock').length;
  return {
    totalMedicines: meds.length,
    inStockCount,
    outOfStockCount: meds.length - inStockCount,
    lastStockUpdatedAt: profile.lastStockUpdatedAt
  };
}

export const demoFallback = {
  getPublicPharmacy: async () => {
    const profile = getProfileStore();
    const meds = getMedicinesStore();
    return {
      profile,
      stockSummary: getStockSummary(profile, meds),
      publicBaseUrl: window.location.origin
    };
  },

  getPublicMedicines: async (params: {
    search?: string;
    category?: string;
    availability?: string;
    sort?: string;
    page?: number;
    limit?: number;
  }) => {
    const profile = getProfileStore();
    const meds = getMedicinesStore();
    const { paged, pagination } = filterAndPaginate(meds, params);
    const items: PublicMedicine[] = paged.map((m) => ({
      id: m._id,
      medicineName: m.medicineName,
      brandName: m.brandName,
      genericName: m.genericName,
      manufacturer: m.manufacturer,
      composition: m.composition,
      dosageForm: m.dosageForm,
      category: m.category,
      availabilityStatus: m.availabilityStatus,
      prescriptionRequired: m.prescriptionRequired,
      isSampleData: m.isSampleData,
      lastUpdatedAt: m.lastUpdatedAt
    }));
    return {
      items,
      pagination,
      categories: MEDICINE_CATEGORIES,
      dosageForms: DOSAGE_FORMS,
      lastStockUpdatedAt: profile.lastStockUpdatedAt
    };
  },

  directLogin: async () => ({
    token: 'demo-local-token',
    admin: DEMO_ADMIN
  }),

  me: async () => ({ admin: DEMO_ADMIN }),

  getDashboard: async () => {
    const profile = getProfileStore();
    const meds = getMedicinesStore();
    const history = getHistoryStore();
    return {
      stats: getStockSummary(profile, meds),
      profile,
      recentHistory: history.slice(0, 10),
      publicBaseUrl: window.location.origin
    };
  },

  updatePharmacy: async (payload: Partial<PharmacyProfile>) => {
    const current = getProfileStore();
    const updated: PharmacyProfile = {
      ...current,
      ...payload,
      updatedAt: new Date().toISOString()
    };
    writeStore(PROFILE_KEY, updated);
    appendHistory('PHARMACY_UPDATED', 'Updated pharmacy profile (demo preview)', updated.pharmacyName);
    return { profile: updated };
  },

  uploadPharmacistPhoto: async (file: File) => {
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('Failed to read image file'));
      reader.readAsDataURL(file);
    });
    const current = getProfileStore();
    const updated: PharmacyProfile = {
      ...current,
      pharmacist: {
        ...current.pharmacist,
        photoUrl: dataUrl
      }
    };
    writeStore(PROFILE_KEY, updated);
    appendHistory('PHARMACIST_PHOTO_UPDATED', 'Updated pharmacist photograph (demo preview)');
    return { photoUrl: dataUrl, profile: updated };
  },

  getAdminMedicines: async (params: {
    search?: string;
    category?: string;
    availability?: string;
    sort?: string;
    page?: number;
    limit?: number;
  }) => {
    const meds = getMedicinesStore();
    const { paged, pagination } = filterAndPaginate(meds, params);
    return {
      items: paged,
      pagination,
      categories: MEDICINE_CATEGORIES,
      dosageForms: DOSAGE_FORMS
    };
  },

  createMedicine: async (payload: Partial<AdminMedicine>) => {
    const meds = getMedicinesStore();
    const now = new Date().toISOString();
    const created: AdminMedicine = {
      _id: `demo-med-${Date.now()}`,
      medicineName: payload.medicineName || 'New Medicine',
      brandName: payload.brandName || '',
      genericName: payload.genericName || '',
      manufacturer: payload.manufacturer || '',
      composition: payload.composition || '',
      dosageForm: payload.dosageForm || 'Tablet',
      category: payload.category || 'General Wellness',
      stockQuantity: Math.max(0, Number(payload.stockQuantity) || 0),
      availabilityStatus: payload.availabilityStatus || 'In Stock',
      prescriptionRequired: Boolean(payload.prescriptionRequired),
      isSampleData: Boolean(payload.isSampleData),
      internalSupplierNote: payload.internalSupplierNote || '',
      lastUpdatedAt: now
    };
    writeStore(MEDICINES_KEY, [created, ...meds]);
    const profile = getProfileStore();
    writeStore(PROFILE_KEY, { ...profile, lastStockUpdatedAt: now });
    appendHistory('MEDICINE_ADDED', `Added "${created.medicineName}" (${created.availabilityStatus})`, created.medicineName);
    return { medicine: created };
  },

  updateMedicine: async (id: string, payload: Partial<AdminMedicine>) => {
    const meds = getMedicinesStore();
    const now = new Date().toISOString();
    let updatedMed: AdminMedicine | null = null;
    const next = meds.map((m) => {
      if (m._id !== id) return m;
      updatedMed = { ...m, ...payload, lastUpdatedAt: now };
      return updatedMed;
    });
    if (!updatedMed) throw new Error('Medicine record not found.');
    writeStore(MEDICINES_KEY, next);
    const profile = getProfileStore();
    writeStore(PROFILE_KEY, { ...profile, lastStockUpdatedAt: now });
    appendHistory(
      'STOCK_UPDATED',
      `Updated "${(updatedMed as AdminMedicine).medicineName}" — ${(updatedMed as AdminMedicine).availabilityStatus}`,
      (updatedMed as AdminMedicine).medicineName
    );
    return { medicine: updatedMed };
  },

  deleteMedicine: async (id: string) => {
    const meds = getMedicinesStore();
    const target = meds.find((m) => m._id === id);
    writeStore(
      MEDICINES_KEY,
      meds.filter((m) => m._id !== id)
    );
    if (target) {
      appendHistory('MEDICINE_DELETED', `Removed "${target.medicineName}"`, target.medicineName);
    }
    return { message: 'Medicine deleted successfully.' };
  },

  bulkUpdateAvailability: async (
    ids: string[],
    availabilityStatus: 'In Stock' | 'Out of Stock',
    stockQuantity?: number
  ) => {
    const meds = getMedicinesStore();
    const now = new Date().toISOString();
    let modifiedCount = 0;
    const next = meds.map((m) => {
      if (!ids.includes(m._id)) return m;
      modifiedCount += 1;
      return {
        ...m,
        availabilityStatus,
        stockQuantity:
          stockQuantity !== undefined
            ? Math.max(0, Number(stockQuantity))
            : availabilityStatus === 'Out of Stock'
              ? 0
              : m.stockQuantity,
        lastUpdatedAt: now
      };
    });
    writeStore(MEDICINES_KEY, next);
    const profile = getProfileStore();
    writeStore(PROFILE_KEY, { ...profile, lastStockUpdatedAt: now });
    appendHistory('BULK_STOCK_UPDATED', `Bulk updated ${modifiedCount} medicine(s) to "${availabilityStatus}"`);
    return { modifiedCount, lastUpdatedAt: now };
  },

  getHistory: async (limit = 30) => ({
    items: getHistoryStore().slice(0, limit)
  })
};
