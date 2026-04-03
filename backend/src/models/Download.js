const mongoose = require('mongoose');

const downloadSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  contentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Content', required: true },
  downloadedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Download', downloadSchema);
