const express = require('express');
const Content = require('../models/Content');
const { uploadObject } = require('../services/s3Service');
const multer = require('multer');
const upload = multer({ storage: require('multer').memoryStorage() });
const { verifyToken, requireRole } = require('../middleware/auth');
const router = express.Router();
// In MVP, no strict admin check for content creation. Implement later with full RBAC.

// Note: This is a simplified content route for MVP
router.get('/', verifyToken, async (req, res) => {
  const { type, skip = 0, limit = 20 } = req.query;
  const filter = type ? { type } : {};
  const contents = await Content.find(filter).sort({ createdAt: -1 }).skip(parseInt(skip)).limit(parseInt(limit));
  res.json(contents);
});

router.post('/', verifyToken, async (req, res) => {
  // Admin-only endpoint: create content
  // In MVP, enforce admin only for creation
  if (req.user?.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
  const { title, description, type, fileUrl, thumbnailUrl, artist, duration } = req.body;
  const c = new Content({ title, description, type, fileUrl, thumbnailUrl, artist, duration });
  await c.save();
  res.json({ ok: true, content: c });
});

// Admin: Upload content file and create metadata (multipart form)
router.post('/upload', verifyToken, requireRole(['admin']), upload.single('file'), async (req, res) => {
  const { title, description, type, thumbnailUrl, artist, duration } = req.body;
  const file = req.file;
  if (!file) return res.status(400).json({ error: 'No file uploaded' });
  const bucketKey = 'contents';
  const key = `${Date.now()}_${file.originalname}`;
  try {
    const fileUrl = await uploadObject(bucketKey, key, file.buffer, file.mimetype);
    const content = new Content({ title, description, type, fileUrl, thumbnailUrl, artist, duration });
    await content.save();
    res.json({ ok: true, content });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to upload content' });
  }
});

module.exports = router;
