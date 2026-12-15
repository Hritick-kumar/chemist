const mongoose = require('mongoose');

const inventoryHistorySchema = new mongoose.Schema(
  {
    action: {
      type: String,
      required: true,
      enum: [
        'MEDICINE_ADDED',
        'MEDICINE_UPDATED',
        'MEDICINE_DELETED',
        'STOCK_UPDATED',
        'BULK_STOCK_UPDATED',
        'PHARMACY_UPDATED',
        'PHARMACIST_PHOTO_UPDATED'
      ]
    },
    summary: {
      type: String,
      required: true,
      trim: true
    },
    targetName: {
      type: String,
      trim: true,
      default: ''
    },
    previousValue: {
      type: String,
      trim: true,
      default: ''
    },
    newValue: {
      type: String,
      trim: true,
      default: ''
    },
    performedBy: {
      type: String,
      trim: true,
      default: 'Store Administrator'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('InventoryHistory', inventoryHistorySchema);
