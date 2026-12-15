const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const AdminUser = require('../models/AdminUser');
const PharmacyProfile = require('../models/PharmacyProfile');
const { Medicine, MEDICINE_CATEGORIES, DOSAGE_FORMS } = require('../models/Medicine');
const InventoryHistory = require('../models/InventoryHistory');
const { authMiddleware, getJwtSecret } = require('../middleware/auth');
const { uploadPharmacistPhoto } = require('../middleware/upload');
const { escapeRegex } = require('../utils/sanitize');

const router = express.Router();

async function logHistory({ action, summary, targetName = '', previousValue = '', newValue = '', performedBy = 'Store Administrator' }) {
  try {
    await InventoryHistory.create({
      action,
      summary,
      targetName,
      previousValue,
      newValue,
      performedBy
    });
  } catch (err) {
    console.error('Failed to log inventory history:', err.message);
  }
}

// POST /api/admin/login
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const admin = await AdminUser.findOne({ email: String(email).toLowerCase().trim() });
    if (!admin) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const valid = await bcrypt.compare(String(password), admin.passwordHash);
    if (!valid) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    admin.lastLoginAt = new Date();
    await admin.save();

    const token = jwt.sign(
      {
        sub: admin._id.toString(),
        email: admin.email,
        name: admin.name,
        role: admin.role
      },
      getJwtSecret(),
      { expiresIn: process.env.JWT_EXPIRES_IN || '12h' }
    );

    return res.json({
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        lastLoginAt: admin.lastLoginAt
      }
    });
  } catch (err) {
    return next(err);
  }
});

// POST /api/admin/direct-login (Proposal/demo direct access when DIRECT_ADMIN_ACCESS=true)
router.post('/direct-login', async (_req, res, next) => {
  try {
    if (process.env.DIRECT_ADMIN_ACCESS !== 'true') {
      return res.status(403).json({ error: 'Direct admin access is disabled.' });
    }

    let admin = await AdminUser.findOne({ role: 'owner' });
    if (!admin) {
      admin = await AdminUser.findOne();
    }
    if (!admin) {
      return res.status(404).json({ error: 'No admin account configured.' });
    }

    admin.lastLoginAt = new Date();
    await admin.save();

    const token = jwt.sign(
      {
        sub: admin._id.toString(),
        email: admin.email,
        name: admin.name,
        role: admin.role
      },
      getJwtSecret(),
      { expiresIn: process.env.JWT_EXPIRES_IN || '12h' }
    );

    return res.json({
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        lastLoginAt: admin.lastLoginAt
      }
    });
  } catch (err) {
    return next(err);
  }
});

// Protect all routes below
router.use(authMiddleware);

// GET /api/admin/me
router.get('/me', async (req, res) => {
  return res.json({ admin: req.admin });
});

// GET /api/admin/dashboard
router.get('/dashboard', async (_req, res, next) => {
  try {
    const [profile, totalMedicines, inStockCount, outOfStockCount, recentHistory] = await Promise.all([
      PharmacyProfile.findOne({ singletonKey: 'primary' }).lean(),
      Medicine.countDocuments(),
      Medicine.countDocuments({ availabilityStatus: 'In Stock' }),
      Medicine.countDocuments({ availabilityStatus: 'Out of Stock' }),
      InventoryHistory.find().sort({ createdAt: -1 }).limit(10).lean()
    ]);

    return res.json({
      stats: {
        totalMedicines,
        inStockCount,
        outOfStockCount,
        lastStockUpdatedAt: profile?.lastStockUpdatedAt || null
      },
      profile,
      recentHistory,
      publicBaseUrl: process.env.PUBLIC_SITE_URL || process.env.CLIENT_URL || 'http://localhost:5173'
    });
  } catch (err) {
    return next(err);
  }
});

// PUT /api/admin/pharmacy
router.put('/pharmacy', async (req, res, next) => {
  try {
    const allowedFields = [
      'pharmacyName',
      'tagline',
      'isDemoData',
      'drugLicenceNumber',
      'licenceType',
      'licenceHolderName',
      'licensingAuthority',
      'licenceValidUpto',
      'registeredAddress',
      'city',
      'state',
      'country',
      'contactNumber',
      'whatsappNumber',
      'email',
      'businessHours',
      'googleMapsUrl',
      'transparencyNote',
      'pharmacist',
      'services'
    ];

    const updateData = {};
    for (const key of allowedFields) {
      if (req.body[key] !== undefined) {
        updateData[key] = req.body[key];
      }
    }

    const updated = await PharmacyProfile.findOneAndUpdate(
      { singletonKey: 'primary' },
      { $set: updateData },
      { new: true, upsert: true, runValidators: true }
    );

    await logHistory({
      action: 'PHARMACY_UPDATED',
      summary: 'Updated pharmacy profile, licence, or pharmacist information',
      targetName: updated.pharmacyName,
      performedBy: req.admin.name
    });

    return res.json({ profile: updated });
  } catch (err) {
    return next(err);
  }
});

// POST /api/admin/pharmacist/photo
router.post('/pharmacist/photo', uploadPharmacistPhoto.single('photo'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Please select a JPG, PNG, or WEBP image file.' });
    }

    const photoUrl = `/uploads/${req.file.filename}`;
    const updated = await PharmacyProfile.findOneAndUpdate(
      { singletonKey: 'primary' },
      { $set: { 'pharmacist.photoUrl': photoUrl } },
      { new: true }
    );

    await logHistory({
      action: 'PHARMACIST_PHOTO_UPDATED',
      summary: 'Updated registered pharmacist photograph',
      targetName: updated?.pharmacist?.fullName || 'Pharmacist',
      newValue: photoUrl,
      performedBy: req.admin.name
    });

    return res.json({ photoUrl, profile: updated });
  } catch (err) {
    return next(err);
  }
});

// GET /api/admin/medicines
router.get('/medicines', async (req, res, next) => {
  try {
    const {
      search = '',
      category = '',
      availability = '',
      sort = 'lastUpdated_desc',
      page = '1',
      limit = '15'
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
      lastUpdated_desc: { lastUpdatedAt: -1 },
      medicineName_asc: { medicineName: 1 },
      medicineName_desc: { medicineName: -1 },
      stock_asc: { stockQuantity: 1 },
      stock_desc: { stockQuantity: -1 }
    };
    const sortObj = sortMap[sort] || { lastUpdatedAt: -1 };

    const pageNum = Math.max(1, parseInt(String(page), 10) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(String(limit), 10) || 15));
    const skip = (pageNum - 1) * limitNum;

    const [items, total] = await Promise.all([
      Medicine.find(filter).sort(sortObj).skip(skip).limit(limitNum).lean(),
      Medicine.countDocuments(filter)
    ]);

    return res.json({
      items,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.max(1, Math.ceil(total / limitNum))
      },
      categories: MEDICINE_CATEGORIES,
      dosageForms: DOSAGE_FORMS
    });
  } catch (err) {
    return next(err);
  }
});

// POST /api/admin/medicines
router.post('/medicines', async (req, res, next) => {
  try {
    const {
      medicineName,
      brandName,
      genericName,
      manufacturer,
      composition,
      dosageForm,
      category,
      stockQuantity = 0,
      availabilityStatus,
      prescriptionRequired = false,
      isSampleData = false,
      internalSupplierNote = ''
    } = req.body || {};

    if (!medicineName || !brandName || !genericName || !manufacturer || !composition) {
      return res.status(400).json({
        error: 'Medicine name, brand name, generic name, manufacturer, and composition are required.'
      });
    }

    const qty = Math.max(0, Number(stockQuantity) || 0);
    const resolvedStatus = availabilityStatus || (qty > 0 ? 'In Stock' : 'Out of Stock');
    const now = new Date();

    const created = await Medicine.create({
      medicineName: String(medicineName).trim(),
      brandName: String(brandName).trim(),
      genericName: String(genericName).trim(),
      manufacturer: String(manufacturer).trim(),
      composition: String(composition).trim(),
      dosageForm: dosageForm || 'Tablet',
      category: category || 'General Wellness',
      stockQuantity: qty,
      availabilityStatus: resolvedStatus,
      prescriptionRequired: Boolean(prescriptionRequired),
      isSampleData: Boolean(isSampleData),
      internalSupplierNote: String(internalSupplierNote || '').trim(),
      lastUpdatedAt: now
    });

    await PharmacyProfile.findOneAndUpdate(
      { singletonKey: 'primary' },
      { $set: { lastStockUpdatedAt: now } }
    );

    await logHistory({
      action: 'MEDICINE_ADDED',
      summary: `Added medicine "${created.medicineName}" (${created.availabilityStatus}, Qty: ${created.stockQuantity})`,
      targetName: created.medicineName,
      newValue: `${created.availabilityStatus} (${created.stockQuantity})`,
      performedBy: req.admin.name
    });

    return res.status(201).json({ medicine: created });
  } catch (err) {
    return next(err);
  }
});

// PUT /api/admin/medicines/:id
router.put('/medicines/:id', async (req, res, next) => {
  try {
    const existing = await Medicine.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ error: 'Medicine record not found.' });
    }

    const prevSummary = `${existing.availabilityStatus} (Qty: ${existing.stockQuantity})`;
    const now = new Date();

    const fields = [
      'medicineName',
      'brandName',
      'genericName',
      'manufacturer',
      'composition',
      'dosageForm',
      'category',
      'prescriptionRequired',
      'isSampleData',
      'internalSupplierNote'
    ];

    for (const f of fields) {
      if (req.body[f] !== undefined) {
        existing[f] = req.body[f];
      }
    }

    if (req.body.stockQuantity !== undefined) {
      existing.stockQuantity = Math.max(0, Number(req.body.stockQuantity) || 0);
    }

    if (req.body.availabilityStatus !== undefined) {
      existing.availabilityStatus = req.body.availabilityStatus;
    } else if (req.body.stockQuantity !== undefined) {
      existing.availabilityStatus = existing.stockQuantity > 0 ? 'In Stock' : 'Out of Stock';
    }

    existing.lastUpdatedAt = now;
    await existing.save();

    await PharmacyProfile.findOneAndUpdate(
      { singletonKey: 'primary' },
      { $set: { lastStockUpdatedAt: now } }
    );

    const newSummary = `${existing.availabilityStatus} (Qty: ${existing.stockQuantity})`;
    await logHistory({
      action: prevSummary !== newSummary ? 'STOCK_UPDATED' : 'MEDICINE_UPDATED',
      summary: `Updated "${existing.medicineName}" — ${newSummary}`,
      targetName: existing.medicineName,
      previousValue: prevSummary,
      newValue: newSummary,
      performedBy: req.admin.name
    });

    return res.json({ medicine: existing });
  } catch (err) {
    return next(err);
  }
});

// PATCH /api/admin/medicines/bulk-availability
router.patch('/medicines/bulk-availability', async (req, res, next) => {
  try {
    const { ids, availabilityStatus, stockQuantity } = req.body || {};
    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ error: 'Please select at least one medicine.' });
    }
    if (!['In Stock', 'Out of Stock'].includes(availabilityStatus)) {
      return res.status(400).json({ error: 'Invalid availability status.' });
    }

    const now = new Date();
    const updateSet = {
      availabilityStatus,
      lastUpdatedAt: now
    };
    if (stockQuantity !== undefined && stockQuantity !== '') {
      updateSet.stockQuantity = Math.max(0, Number(stockQuantity) || 0);
    } else if (availabilityStatus === 'Out of Stock') {
      updateSet.stockQuantity = 0;
    }

    const result = await Medicine.updateMany({ _id: { $in: ids } }, { $set: updateSet });

    await PharmacyProfile.findOneAndUpdate(
      { singletonKey: 'primary' },
      { $set: { lastStockUpdatedAt: now } }
    );

    await logHistory({
      action: 'BULK_STOCK_UPDATED',
      summary: `Bulk updated ${result.modifiedCount} medicine(s) to "${availabilityStatus}"`,
      targetName: `${result.modifiedCount} items`,
      newValue: availabilityStatus,
      performedBy: req.admin.name
    });

    return res.json({ modifiedCount: result.modifiedCount, lastUpdatedAt: now });
  } catch (err) {
    return next(err);
  }
});

// DELETE /api/admin/medicines/:id
router.delete('/medicines/:id', async (req, res, next) => {
  try {
    const deleted = await Medicine.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Medicine record not found.' });
    }

    await PharmacyProfile.findOneAndUpdate(
      { singletonKey: 'primary' },
      { $set: { lastStockUpdatedAt: new Date() } }
    );

    await logHistory({
      action: 'MEDICINE_DELETED',
      summary: `Removed medicine "${deleted.medicineName}" from inventory`,
      targetName: deleted.medicineName,
      performedBy: req.admin.name
    });

    return res.json({ message: 'Medicine deleted successfully.' });
  } catch (err) {
    return next(err);
  }
});

// GET /api/admin/history
router.get('/history', async (req, res, next) => {
  try {
    const limit = Math.min(100, Math.max(1, parseInt(String(req.query.limit || '30'), 10) || 30));
    const items = await InventoryHistory.find().sort({ createdAt: -1 }).limit(limit).lean();
    return res.json({ items });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
