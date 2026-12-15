require('dotenv').config();
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const AdminUser = require('./models/AdminUser');
const PharmacyProfile = require('./models/PharmacyProfile');
const { Medicine } = require('./models/Medicine');
const InventoryHistory = require('./models/InventoryHistory');

const SAMPLE_MEDICINES = [
  {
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
    internalSupplierNote: 'Sample internal record - replace with actual distributor'
  },
  {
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
    internalSupplierNote: 'Sample internal record'
  },
  {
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
    internalSupplierNote: 'Schedule H prescription required at counter'
  },
  {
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
    internalSupplierNote: 'Sample internal record'
  },
  {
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
    internalSupplierNote: 'Sample internal record'
  },
  {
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
    internalSupplierNote: 'Reorder pending - sample demo status'
  },
  {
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
    internalSupplierNote: 'Sample internal record'
  },
  {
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
    internalSupplierNote: 'Sample internal record'
  },
  {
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
    internalSupplierNote: 'Sample internal record'
  },
  {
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
    internalSupplierNote: 'Prescription required at counter'
  }
];

async function ensureInitialSeed() {
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@guptamedicalstore.example').toLowerCase().trim();
  const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMe@2026!';
  const adminName = process.env.ADMIN_NAME || 'Store Administrator';

  const existingAdmin = await AdminUser.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(adminPassword, 10);
    await AdminUser.create({
      name: adminName,
      email: adminEmail,
      passwordHash,
      role: 'owner'
    });
    console.log(`Seeded initial admin account: ${adminEmail}`);
  }

  const existingProfile = await PharmacyProfile.findOne({ singletonKey: 'primary' });
  if (!existingProfile) {
    await PharmacyProfile.create({ singletonKey: 'primary' });
    console.log('Seeded initial Gupta Medical Store profile (with placeholder details).');
  }

  const medicineCount = await Medicine.countDocuments();
  if (medicineCount === 0) {
    const now = new Date();
    await Medicine.insertMany(
      SAMPLE_MEDICINES.map((m) => ({
        ...m,
        lastUpdatedAt: now
      }))
    );
    await InventoryHistory.create({
      action: 'MEDICINE_ADDED',
      summary: `Initialized ${SAMPLE_MEDICINES.length} clearly marked sample demo medicines`,
      targetName: 'Initial Demo Inventory',
      performedBy: 'System Seed'
    });
    console.log(`Seeded ${SAMPLE_MEDICINES.length} sample demo medicines.`);
  }
}

if (require.main === module) {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/gupta_medical_store';
  mongoose
    .connect(uri)
    .then(async () => {
      await ensureInitialSeed();
      await mongoose.disconnect();
      console.log('Database seed complete.');
      process.exit(0);
    })
    .catch((err) => {
      console.error('Seed error:', err);
      process.exit(1);
    });
}

module.exports = { ensureInitialSeed };
