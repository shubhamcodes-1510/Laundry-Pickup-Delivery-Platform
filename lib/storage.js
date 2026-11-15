'use client';

// Central storage utility for FreshFold
// Safely wraps localStorage to prevent Next.js hydration mismatch and SSR crashes

const STORAGE_KEY = 'freshfold_bookings';
const ADMIN_AUTH_KEY = 'freshfold_admin_auth';

export const SAMPLE_BOOKINGS = [
  {
    id: 'FF-804125',
    customerName: 'Aarav Sharma',
    mobile: '9876543210',
    email: 'aarav.sharma@example.com',
    address: 'Flat 402, Sunshine Heights, MG Road',
    city: 'Bengaluru',
    pincode: '560001',
    serviceId: 'wash-iron',
    serviceName: 'Washing + Ironing',
    quantity: 5,
    unit: 'kg',
    rate: 90,
    totalAmount: 450,
    pickupDate: '2026-11-16',
    timeSlot: '9 AM – 12 PM',
    status: 'Washing / Processing',
    paymentMethod: 'Cash on Delivery',
    paymentStatus: 'Pending on Delivery',
    specialInstructions: 'Please use extra fabric softener on formal shirts.',
    createdAt: '2026-11-14T10:30:00.000Z',
    invoiceNumber: 'INV-FF-804125'
  },
  {
    id: 'FF-804201',
    customerName: 'Priya Patel',
    mobile: '9123456780',
    email: 'priya.patel@gmail.com',
    address: 'B-12, Green Glen Layout, Bellandur',
    city: 'Bengaluru',
    pincode: '560103',
    serviceId: 'dry-clean',
    serviceName: 'Dry Cleaning',
    quantity: 3,
    unit: 'item',
    rate: 120,
    totalAmount: 360,
    pickupDate: '2026-11-15',
    timeSlot: '12 PM – 3 PM',
    status: 'Laundry Picked Up',
    paymentMethod: 'Cash on Delivery',
    paymentStatus: 'Pending on Delivery',
    specialInstructions: 'Silk saree with gold border, handle with delicate solvent.',
    createdAt: '2026-11-15T08:15:00.000Z',
    invoiceNumber: 'INV-FF-804201'
  },
  {
    id: 'FF-803890',
    customerName: 'Rohan Verma',
    mobile: '9845123456',
    email: 'rohan.v@techcorp.in',
    address: 'Villa 18, Palm Meadows, Whitefield',
    city: 'Bengaluru',
    pincode: '560066',
    serviceId: 'premium',
    serviceName: 'Premium Laundry Package',
    quantity: 4,
    unit: 'kg',
    rate: 149,
    totalAmount: 596,
    pickupDate: '2026-11-13',
    timeSlot: '3 PM – 6 PM',
    status: 'Delivered',
    paymentMethod: 'Cash on Delivery',
    paymentStatus: 'Paid',
    specialInstructions: 'Delivered to security guard with customer sign-off.',
    createdAt: '2026-11-13T09:00:00.000Z',
    invoiceNumber: 'INV-FF-803890'
  },
  {
    id: 'FF-804344',
    customerName: 'Ananya Deshmukh',
    mobile: '9988776655',
    email: 'ananya.d@outlook.com',
    address: 'Tower 3, Apt 1104, Prestige Lakeside Habitat',
    city: 'Bengaluru',
    pincode: '560087',
    serviceId: 'ironing',
    serviceName: 'Ironing Only',
    quantity: 15,
    unit: 'item',
    rate: 10,
    totalAmount: 150,
    pickupDate: '2026-11-17',
    timeSlot: '6 PM – 9 PM',
    status: 'Booking Confirmed',
    paymentMethod: 'Cash on Delivery',
    paymentStatus: 'Pending on Delivery',
    specialInstructions: 'Crisp crease on business formal trousers.',
    createdAt: '2026-11-15T11:45:00.000Z',
    invoiceNumber: 'INV-FF-804344'
  }
];

function isClient() {
  return typeof window !== 'undefined';
}

/**
 * Get all bookings from localStorage or initialize with sample bookings
 */
export function getBookings() {
  if (!isClient()) return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // First time initialization
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_BOOKINGS));
      return SAMPLE_BOOKINGS;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_BOOKINGS));
      return SAMPLE_BOOKINGS;
    }
    return parsed;
  } catch (error) {
    console.error('Failed to read bookings from localStorage:', error);
    return SAMPLE_BOOKINGS;
  }
}

function notifyStorageChange() {
  if (isClient()) {
    try {
      window.dispatchEvent(new Event('storage'));
    } catch (e) {
      // Ignore event dispatch errors in restricted environments
    }
  }
}

/**
 * Save new booking
 */
export function saveBooking(booking) {
  if (!isClient()) return false;
  try {
    const bookings = getBookings();
    const updated = [booking, ...bookings];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    notifyStorageChange();
    return true;
  } catch (error) {
    console.error('Failed to save booking:', error);
    return false;
  }
}

/**
 * Get a single booking by ID
 */
export function getBookingById(bookingId) {
  if (!isClient() || !bookingId) return null;
  const bookings = getBookings();
  const normalizedSearch = bookingId.trim().toUpperCase();
  return bookings.find(b => b.id.toUpperCase() === normalizedSearch) || null;
}

/**
 * Search booking by ID and/or mobile number
 */
export function findBooking(bookingId, mobile) {
  if (!isClient()) return null;
  const bookings = getBookings();
  const cleanId = bookingId ? bookingId.trim().toUpperCase() : '';
  const cleanMobile = mobile ? mobile.trim().replace(/\D/g, '') : '';

  return bookings.find(b => {
    const idMatch = cleanId ? b.id.toUpperCase() === cleanId : false;
    const mobileMatch = cleanMobile ? b.mobile.replace(/\D/g, '') === cleanMobile : false;

    if (cleanId && cleanMobile) {
      return idMatch && mobileMatch;
    }
    return idMatch || mobileMatch;
  }) || null;
}

/**
 * Update the status of an existing booking
 */
export function updateBookingStatus(bookingId, newStatus) {
  if (!isClient()) return false;
  try {
    const bookings = getBookings();
    const index = bookings.findIndex(b => b.id === bookingId);
    if (index === -1) return false;

    bookings[index] = {
      ...bookings[index],
      status: newStatus,
      paymentStatus: newStatus === 'Delivered' ? 'Paid' : bookings[index].paymentStatus,
      updatedAt: new Date().toISOString()
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    notifyStorageChange();
    return true;
  } catch (error) {
    console.error('Failed to update booking status:', error);
    return false;
  }
}

/**
 * Delete a booking (admin action)
 */
export function deleteBooking(bookingId) {
  if (!isClient()) return false;
  try {
    const bookings = getBookings();
    const filtered = bookings.filter(b => b.id !== bookingId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    notifyStorageChange();
    return true;
  } catch (error) {
    console.error('Failed to delete booking:', error);
    return false;
  }
}

/**
 * Reset bookings to initial sample data
 */
export function resetToSampleBookings() {
  if (!isClient()) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_BOOKINGS));
    notifyStorageChange();
  } catch (error) {
    console.error('Failed to reset bookings:', error);
  }
}

/**
 * Admin demo authentication helpers
 */
export function isAdminAuthenticated() {
  if (!isClient()) return false;
  return (
    localStorage.getItem(ADMIN_AUTH_KEY) === 'true' ||
    sessionStorage.getItem(ADMIN_AUTH_KEY) === 'true'
  );
}

export function setAdminAuthenticated(val) {
  if (!isClient()) return;
  if (val) {
    localStorage.setItem(ADMIN_AUTH_KEY, 'true');
    sessionStorage.setItem(ADMIN_AUTH_KEY, 'true');
  } else {
    localStorage.removeItem(ADMIN_AUTH_KEY);
    sessionStorage.removeItem(ADMIN_AUTH_KEY);
  }
}
