// Simple in-memory store
const otpStore = new Map();

// Save OTP for 30 seconds
function saveOtp(email, otp) {
  otpStore.set(email, { otp, expiresAt: Date.now() + 30 * 1000 });
  // Auto-delete after 30 seconds
  setTimeout(() => otpStore.delete(email), 30 * 1000);
}

// Verify OTP
function verifyOtp(email, otp) {
  const record = otpStore.get(email);
  if (!record) return { valid: false, message: "OTP expired or not found" };
  if (record.expiresAt < Date.now()) {
    otpStore.delete(email);
    return { valid: false, message: "OTP expired" };
  }
  if (record.otp !== otp) return { valid: false, message: "Invalid OTP" };
  // OTP valid → delete it after use
  otpStore.delete(email);
  return { valid: true };
}

module.exports = { saveOtp, verifyOtp };
