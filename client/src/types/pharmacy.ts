export interface ServiceItem {
  key: string;
  title: string;
  description: string;
  enabled: boolean;
}

export interface PharmacistInfo {
  fullName: string;
  qualification: string;
  registrationNumber: string;
  registrationAuthority: string;
  professionalBio: string;
  photoUrl: string;
}

export interface PharmacyProfile {
  pharmacyName: string;
  tagline: string;
  isDemoData: boolean;
  drugLicenceNumber: string;
  licenceType: string;
  licenceHolderName: string;
  licensingAuthority: string;
  licenceValidUpto: string;
  registeredAddress: string;
  city: string;
  state: string;
  country: string;
  contactNumber: string;
  whatsappNumber: string;
  email: string;
  businessHours: string;
  googleMapsUrl: string;
  pharmacist: PharmacistInfo;
  services: ServiceItem[];
  transparencyNote: string;
  lastStockUpdatedAt: string;
  updatedAt?: string;
}

export interface StockSummary {
  totalMedicines: number;
  inStockCount: number;
  outOfStockCount: number;
  lastStockUpdatedAt: string;
}

export interface PublicMedicine {
  id: string;
  medicineName: string;
  brandName: string;
  genericName: string;
  manufacturer: string;
  composition: string;
  dosageForm: string;
  category: string;
  availabilityStatus: 'In Stock' | 'Out of Stock';
  prescriptionRequired: boolean;
  isSampleData: boolean;
  lastUpdatedAt: string;
}

export interface AdminMedicine extends Omit<PublicMedicine, 'id'> {
  _id: string;
  stockQuantity: number;
  internalSupplierNote?: string;
}

export interface PaginationInfo {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface InventoryHistoryItem {
  _id: string;
  action: string;
  summary: string;
  targetName: string;
  previousValue?: string;
  newValue?: string;
  performedBy: string;
  createdAt: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
  lastLoginAt?: string;
}
