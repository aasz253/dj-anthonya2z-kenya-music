const express = require('express');
const Content = require('../models/Content');
const { verifyToken, requireRole } = require('../middleware/auth');
const { getSignedUrlForKey } = require('../services/s3Service');
const Download = require('../models/Download');
const router = express.Router();
const bucket = process.env.AWS_S3_BUCKET;

// Generate a signed download URL for premium users
router.get('/:contentId', verifyToken, async (req, res) => {
  const { contentId } = req.params;
  const userId = req.user?.userId;
  const userRole = req.user?.role;
  const content = await Content.findById(contentId);
  if (!content) return res.status(404).json({ error: 'Content not found' });
  // Access control: only premium or admin can download
  if (!userId || !(userRole === 'premium' || userRole === 'admin')) {
    return res.status(403).json({ error: 'Premium access required' });
  }
  // Generate signed URL for download (assumes fileUrl is a key in bucket)
  try {
    const signedUrl = await getSignedUrlForKey(bucket, content.fileUrl, 3600);
    // Record download
    await new Download({ userId, contentId }).save();
    res.json({ downloadUrl: signedUrl });
  } catch (e) {
    res.status(500).json({ error: 'Failed to generate download URL' });
  }
});

module.exports = router;
