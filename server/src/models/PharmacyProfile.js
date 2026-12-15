const mongoose = require('mongoose');

const serviceItemSchema = new mongoose.Schema(
  {
    key: { type: String, required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    enabled: { type: Boolean, default: true }
  },
  { _id: false }
);

const pharmacyProfileSchema = new mongoose.Schema(
  {
    singletonKey: {
      type: String,
      default: 'primary',
      unique: true
    },
    pharmacyName: {
      type: String,
      required: true,
      trim: true,
      default: 'Gupta Medical Store'
    },
    tagline: {
      type: String,
      trim: true,
      default: 'Your Trusted Healthcare Partner in Nizamgarh'
    },
    isDemoData: {
      type: Boolean,
      default: true
    },
    drugLicenceNumber: {
      type: String,
      trim: true,
      default: '[Placeholder: Enter Valid Drug Licence No. — Pending Owner Verification]'
    },
    licenceType: {
      type: String,
      trim: true,
      default: '[Placeholder: Retail Pharmacy (Form 20 / 21) — To Be Verified]'
    },
    licenceHolderName: {
      type: String,
      trim: true,
      default: '[Placeholder: Licence Holder Full Name]'
    },
    licensingAuthority: {
      type: String,
      trim: true,
      default: '[Placeholder: UPFSDA / Licensing Authority — To Be Verified]'
    },
    licenceValidUpto: {
      type: String,
      trim: true,
      default: '[Placeholder: DD/MM/YYYY]'
    },
    registeredAddress: {
      type: String,
      trim: true,
      default: '[Placeholder: Main Market Road, Nizamgarh, Uttar Pradesh — Verify Exact Address]'
    },
    city: {
      type: String,
      trim: true,
      default: 'Nizamgarh'
    },
    state: {
      type: String,
      trim: true,
      default: 'Uttar Pradesh'
    },
    country: {
      type: String,
      trim: true,
      default: 'India'
    },
    contactNumber: {
      type: String,
      trim: true,
      default: '+91-00000-00000 (Placeholder)'
    },
    whatsappNumber: {
      type: String,
      trim: true,
      default: '910000000000'
    },
    email: {
      type: String,
      trim: true,
      default: 'contact@guptamedicalstore.example'
    },
    businessHours: {
      type: String,
      trim: true,
      default: 'Monday – Saturday: 8:30 AM – 9:30 PM | Sunday: 9:30 AM – 2:00 PM (Placeholder)'
    },
    googleMapsUrl: {
      type: String,
      trim: true,
      default: 'https://maps.google.com/?q=Nizamgarh+Uttar+Pradesh+India'
    },
    pharmacist: {
      fullName: {
        type: String,
        trim: true,
        default: '[Placeholder: Registered Pharmacist Name]'
      },
      qualification: {
        type: String,
        trim: true,
        default: '[Placeholder: D.Pharm / B.Pharm — Pending Verification]'
      },
      registrationNumber: {
        type: String,
        trim: true,
        default: '[Placeholder: State Pharmacy Council Reg. No.]'
      },
      registrationAuthority: {
        type: String,
        trim: true,
        default: '[Placeholder: Uttar Pradesh Pharmacy Council — To Be Verified]'
      },
      professionalBio: {
        type: String,
        trim: true,
        default:
          'Placeholder profile: Dedicated to responsible medicine dispensing, clear dosage guidance, and attentive patient support for families in Nizamgarh.'
      },
      photoUrl: {
        type: String,
        trim: true,
        default: '/images/pharmacist-avatar.jpg'
      }
    },
    services: {
      type: [serviceItemSchema],
      default: [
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
      ]
    },
    transparencyNote: {
      type: String,
      trim: true,
      default:
        'All licence numbers, pharmacist credentials, and stock figures shown in this preview are configurable placeholders pending final verification by the store owner and alignment with applicable UPFSDA orders.'
    },
    lastStockUpdatedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('PharmacyProfile', pharmacyProfileSchema);
