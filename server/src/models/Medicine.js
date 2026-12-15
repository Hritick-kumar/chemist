const mongoose = require('mongoose');

const MEDICINE_CATEGORIES = [
  'Pain & Fever',
  'Antibiotics (Rx)',
  'Vitamins & Supplements',
  'Digestive Care',
  'Cardiac & Diabetes (Rx)',
  'Respiratory & Allergy',
  'First Aid & Topical',
  'General Wellness'
];

const DOSAGE_FORMS = [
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

const medicineSchema = new mongoose.Schema(
  {
    medicineName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150
    },
    brandName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },
    genericName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150
    },
    manufacturer: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150
    },
    composition: {
      type: String,
      required: true,
      trim: true,
      maxlength: 300
    },
    dosageForm: {
      type: String,
      required: true,
      enum: DOSAGE_FORMS,
      default: 'Tablet'
    },
    category: {
      type: String,
      required: true,
      enum: MEDICINE_CATEGORIES,
      default: 'General Wellness'
    },
    stockQuantity: {
      type: Number,
      required: true,
      min: 0,
      default: 0
    },
    availabilityStatus: {
      type: String,
      enum: ['In Stock', 'Out of Stock'],
      default: 'In Stock'
    },
    prescriptionRequired: {
      type: Boolean,
      default: false
    },
    isSampleData: {
      type: Boolean,
      default: true
    },
    // Admin-only internal fields — NEVER returned on public endpoints
    internalSupplierNote: {
      type: String,
      trim: true,
      default: ''
    },
    lastUpdatedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

medicineSchema.index({
  medicineName: 'text',
  brandName: 'text',
  genericName: 'text',
  composition: 'text',
  manufacturer: 'text'
});

module.exports = {
  Medicine: mongoose.model('Medicine', medicineSchema),
  MEDICINE_CATEGORIES,
  DOSAGE_FORMS
};
