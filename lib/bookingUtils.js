// Booking helpers, validators, and ID generators

export function generateBookingId() {
  const randomNum = Math.floor(100000 + Math.random() * 900000);
  return `FF-${randomNum}`;
}

export function generateInvoiceNumber(bookingId) {
  return `INV-${bookingId}`;
}

export function validateMobile(mobile) {
  if (!mobile) return false;
  const cleaned = mobile.replace(/[\s-]/g, '');
  // Indian 10-digit mobile starting with 6, 7, 8, or 9
  return /^[6-9]\d{9}$/.test(cleaned);
}

export function validatePinCode(pin) {
  if (!pin) return false;
  return /^[1-9][0-9]{5}$/.test(pin.trim());
}

export function validateEmail(email) {
  if (!email) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function getTodayDateString() {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function formatDate(dateString) {
  if (!dateString) return 'N/A';
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  } catch (e) {
    return dateString;
  }
}

export function formatCurrency(amount) {
  const num = parseFloat(amount) || 0;
  return `₹${num.toLocaleString('en-IN')}`;
}
