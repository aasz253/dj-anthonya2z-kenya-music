const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  type: { type: String, enum: ['song', 'video', 'mix'], default: 'song' },
  fileUrl: { type: String, required: true }, // S3 key or public URL depending on storage
  thumbnailUrl: { type: String },
  artist: { type: String },
  duration: { type: Number }, // seconds
  tags: [String],
  createdAt: { type: Date, default: Date.now },
  views: { type: Number, default: 0 }
});

module.exports = mongoose.model('Content', contentSchema);
