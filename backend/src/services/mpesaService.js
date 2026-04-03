// MPESA STK Push simulator (mocked for MVP). Can be toggled off to use real integration later.
const USE_MOCK_MPESA = (process.env.USE_MOCK_MPESA ?? 'true') !== 'false';

async function initiateSTKPush(user, amount) {
  if (USE_MOCK_MPESA) {
    return {
      success: true,
      checkoutRequestId: `MOCK_STK_${Date.now()}`,
      amount,
      message: 'MPESA mock push successful (MVP)',
    };
  }
  // Real MPESA integration would go here in production
  return {
    success: false,
    checkoutRequestId: null,
    amount,
    message: 'MPESA integration not configured',
  };
}

module.exports = { initiateSTKPush };
