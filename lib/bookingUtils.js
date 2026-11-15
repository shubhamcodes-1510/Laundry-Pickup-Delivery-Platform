// Booking helpers, validators, and ID generators

export function generateBookingId() {
  const randomNum = Math.floor(100000 + Math.random() * 900000);
  return `FF-${randomNum}`;
}

export function generateInvoiceNumber(bookingId) {
  return `INV-${bookingId}`;
}

export function normalizeMobile(mobile) {
  if (!mobile) return '';
  let digits = String(mobile).replace(/\D/g, '');
  // Strip leading 91 from Indian numbers (+91)
  if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  return digits;
}

export function validateMobile(mobile) {
  if (!mobile) return false;
  const cleaned = normalizeMobile(mobile);
  // Indian 10-digit mobile starting with 6, 7, 8, or 9
  return /^[6-9]\d{9}$/.test(cleaned);
}

export function validatePinCode(pin) {
  if (!pin) return false;
  return /^[1-9][0-9]{5}$/.test(String(pin).trim());
}

export function validateEmail(email) {
  if (!email) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
}

export function getTodayDateString() {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatDate(dateString) {
  if (!dateString) return 'N/A';
  try {
    if (typeof dateString === 'string' && /^\d{4}-\d{2}-\d{2}/.test(dateString)) {
      const parts = dateString.split('T')[0].split('-');
      const yyyy = parts[0];
      const mm = parseInt(parts[1], 10) - 1;
      const dd = parseInt(parts[2], 10);
      if (mm >= 0 && mm < 12 && !isNaN(dd)) {
        return `${dd} ${MONTH_NAMES[mm]} ${yyyy}`;
      }
    }
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return String(dateString);
    return `${date.getDate()} ${MONTH_NAMES[date.getMonth()]} ${date.getFullYear()}`;
  } catch (e) {
    return String(dateString);
  }
}

export function formatCurrency(amount) {
  const num = Math.round(parseFloat(amount) || 0);
  return `₹${num.toLocaleString('en-IN')}`;
}
