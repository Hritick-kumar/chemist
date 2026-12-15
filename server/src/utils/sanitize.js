/**
 * Public-safe serializers.
 * Ensures admin-only fields (internalSupplierNote, stockQuantity, admin emails, etc.)
 * are never exposed on public endpoints.
 */

function toPublicMedicine(doc) {
  return {
    id: doc._id,
    medicineName: doc.medicineName,
    brandName: doc.brandName,
    genericName: doc.genericName,
    manufacturer: doc.manufacturer,
    composition: doc.composition,
    dosageForm: doc.dosageForm,
    category: doc.category,
    availabilityStatus: doc.availabilityStatus,
    prescriptionRequired: Boolean(doc.prescriptionRequired),
    isSampleData: Boolean(doc.isSampleData),
    lastUpdatedAt: doc.lastUpdatedAt || doc.updatedAt
  };
}

function toPublicPharmacyProfile(doc) {
  if (!doc) return null;
  return {
    pharmacyName: doc.pharmacyName,
    tagline: doc.tagline,
    isDemoData: Boolean(doc.isDemoData),
    drugLicenceNumber: doc.drugLicenceNumber,
    licenceType: doc.licenceType,
    licenceHolderName: doc.licenceHolderName,
    licensingAuthority: doc.licensingAuthority,
    licenceValidUpto: doc.licenceValidUpto,
    registeredAddress: doc.registeredAddress,
    city: doc.city,
    state: doc.state,
    country: doc.country,
    contactNumber: doc.contactNumber,
    whatsappNumber: doc.whatsappNumber,
    email: doc.email,
    businessHours: doc.businessHours,
    googleMapsUrl: doc.googleMapsUrl,
    pharmacist: {
      fullName: doc.pharmacist?.fullName || '',
      qualification: doc.pharmacist?.qualification || '',
      registrationNumber: doc.pharmacist?.registrationNumber || '',
      registrationAuthority: doc.pharmacist?.registrationAuthority || '',
      professionalBio: doc.pharmacist?.professionalBio || '',
      photoUrl: doc.pharmacist?.photoUrl || '/images/pharmacist-avatar.jpg'
    },
    services: (doc.services || []).filter((s) => s.enabled),
    transparencyNote: doc.transparencyNote,
    lastStockUpdatedAt: doc.lastStockUpdatedAt,
    updatedAt: doc.updatedAt
  };
}

function escapeRegex(value = '') {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

module.exports = {
  toPublicMedicine,
  toPublicPharmacyProfile,
  escapeRegex
};
