const express = require('express');
const User = require('../models/User');
const Payment = require('../models/Payment');
const { initiateSTKPush } = require('../services/mpesaService');
const { verifyToken } = require('../middleware/auth');
const router = express.Router();

// Subscribe route requires authentication
router.post('/subscribe', verifyToken, async (req, res) => {
  const userId = req.user?.userId;
  const amount = req.body?.amount || 100; // default to 100 for MVP
  const user = await User.findById(userId);
  if (!user) return res.status(404).json({ error: 'User not found' });
  const mpesa = await initiateSTKPush(user, amount);
  // Save payment record
  const payment = new Payment({ userId: user._id, amount, status: mpesa.success ? 'completed' : 'pending', mpesaReceipt: mpesa.checkoutRequestId });
  await payment.save();
  if (mpesa.success) {
    user.role = 'premium';
    // extend 30 days from now
    const now = new Date();
    now.setMonth(now.getMonth() + 1);
    user.subscriptionExpiry = now;
    await user.save();
  }
  res.json({ ok: true, mpesa, user: { id: user._id, role: user.role } });
});

module.exports = router;
