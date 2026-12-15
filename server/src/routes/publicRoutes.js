const express = require('express');
const PharmacyProfile = require('../models/PharmacyProfile');
const { Medicine, MEDICINE_CATEGORIES, DOSAGE_FORMS } = require('../models/Medicine');
const { toPublicMedicine, toPublicPharmacyProfile, escapeRegex } = require('../utils/sanitize');

const router = express.Router();

// GET /api/public/pharmacy
router.get('/pharmacy', async (_req, res, next) => {
  try {
    const profile = await PharmacyProfile.findOne({ singletonKey: 'primary' }).lean();
    if (!profile) {
      return res.status(404).json({ error: 'Pharmacy profile not initialized yet.' });
    }
    const totalMedicines = await Medicine.countDocuments();
    const inStockCount = await Medicine.countDocuments({ availabilityStatus: 'In Stock' });

    return res.json({
      profile: toPublicPharmacyProfile(profile),
      stockSummary: {
        totalMedicines,
        inStockCount,
        outOfStockCount: totalMedicines - inStockCount,
        lastStockUpdatedAt: profile.lastStockUpdatedAt
      },
      publicBaseUrl: process.env.PUBLIC_SITE_URL || process.env.CLIENT_URL || 'http://localhost:5173'
    });
  } catch (err) {
    return next(err);
  }
});

// GET /api/public/medicines
router.get('/medicines', async (req, res, next) => {
  try {
    const {
      search = '',
      category = '',
      availability = '',
      sort = 'medicineName_asc',
      page = '1',
      limit = '12'
    } = req.query;

    const filter = {};

    if (search && String(search).trim()) {
      const rx = new RegExp(escapeRegex(String(search).trim()), 'i');
      filter.$or = [
        { medicineName: rx },
        { brandName: rx },
        { genericName: rx },
        { manufacturer: rx },
        { composition: rx }
      ];
    }

    if (category && category !== 'All') {
      filter.category = String(category);
    }

    if (availability === 'In Stock' || availability === 'Out of Stock') {
      filter.availabilityStatus = availability;
    }

    const sortMap = {
      medicineName_asc: { medicineName: 1 },
      medicineName_desc: { medicineName: -1 },
      lastUpdated_desc: { lastUpdatedAt: -1 },
      availability_asc: { availabilityStatus: 1, medicineName: 1 }
    };
    const sortObj = sortMap[sort] || { medicineName: 1 };

    const pageNum = Math.max(1, parseInt(String(page), 10) || 1);
    const limitNum = Math.min(50, Math.max(1, parseInt(String(limit), 10) || 12));
    const skip = (pageNum - 1) * limitNum;

    const [items, total, profile] = await Promise.all([
      Medicine.find(filter)
        .select('-internalSupplierNote -stockQuantity -__v')
        .sort(sortObj)
        .skip(skip)
        .limit(limitNum)
        .lean(),
      Medicine.countDocuments(filter),
      PharmacyProfile.findOne({ singletonKey: 'primary' }).select('lastStockUpdatedAt').lean()
    ]);

    return res.json({
      items: items.map(toPublicMedicine),
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.max(1, Math.ceil(total / limitNum))
      },
      categories: MEDICINE_CATEGORIES,
      dosageForms: DOSAGE_FORMS,
      lastStockUpdatedAt: profile?.lastStockUpdatedAt || new Date()
    });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
