const express = require('express');
const Content = require('../models/Content');
const { getSignedUrlForKey } = require('../services/s3Service');
const router = express.Router();

router.get('/:contentId', async (req, res) => {
  const { contentId } = req.params;
  const content = await Content.findById(contentId);
  if (!content) return res.status(404).json({ error: 'Content not found' });
  // In a real app, verify user access here via JWT middleware
  const bucket = process.env.AWS_S3_BUCKET;
  try {
    const url = await getSignedUrlForKey(bucket, content.fileUrl, 3600);
    res.json({ streamingUrl: url });
  } catch (e) {
    res.status(500).json({ error: 'Failed to generate streaming URL' });
  }
});

module.exports = router;
