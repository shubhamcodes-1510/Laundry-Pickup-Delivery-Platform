'use client';

// Central storage utility for FreshFold
// Safely wraps localStorage to prevent Next.js hydration mismatch and SSR crashes

import { normalizeMobile } from './bookingUtils.js';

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
    if (!Array.isArray(parsed)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_BOOKINGS));
      return SAMPLE_BOOKINGS;
    }
    // Filter out null, undefined, or malformed items
    const valid = parsed.filter(b => b && typeof b === 'object' && b.id);
    if (valid.length === 0 && parsed.length > 0) {
      // Corrupted items
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_BOOKINGS));
      return SAMPLE_BOOKINGS;
    }
    return valid;
  } catch (error) {
    console.error('Failed to read bookings from localStorage:', error);
    return SAMPLE_BOOKINGS;
  }
}

/**
 * Save new booking
 */
export function saveBooking(booking) {
  if (!isClient() || !booking) return false;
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
 * Get a single booking by ID with flexible, resilient matching
 */
export function getBookingById(bookingId) {
  if (!isClient() || !bookingId) return null;
  const bookings = getBookings();
  if (!Array.isArray(bookings)) return null;

  const rawSearch = String(bookingId).trim().toUpperCase();
  if (!rawSearch) return null;

  const strippedSearch = rawSearch.replace(/[^A-Z0-9]/g, ''); // e.g. 'FF804125' or '804125'

  return bookings.find(b => {
    if (!b || !b.id) return false;
    const bId = String(b.id).trim().toUpperCase();
    const bStripped = bId.replace(/[^A-Z0-9]/g, '');

    // 1. Exact string match (e.g. 'FF-804125' === 'FF-804125')
    if (bId === rawSearch) return true;

    // 2. Stripped match (e.g. 'FF804125' matches 'FF-804125')
    if (bStripped === strippedSearch) return true;

    // 3. User entered '804125' and booking is 'FF-804125'
    if (`FF-${strippedSearch}` === bId || `FF${strippedSearch}` === bStripped) return true;

    // 4. Suffix match if at least 5 alphanumeric characters provided
    if (strippedSearch.length >= 5 && bStripped.endsWith(strippedSearch)) return true;

    return false;
  }) || null;
}

/**
 * Search booking by ID and/or mobile number
 */
export function findBooking(bookingId, mobile) {
  if (!isClient()) return null;
  const bookings = getBookings();
  if (!Array.isArray(bookings) || bookings.length === 0) return null;

  const cleanId = bookingId ? String(bookingId).trim() : '';
  const cleanMobile = mobile ? normalizeMobile(mobile) : '';

  // 1. If Booking ID is provided, look it up first
  if (cleanId) {
    const matchById = getBookingById(cleanId);
    if (matchById) {
      return matchById;
    }
  }

  // 2. If mobile is provided, search by mobile
  if (cleanMobile) {
    return bookings.find(b => {
      if (!b || !b.mobile) return false;
      return normalizeMobile(b.mobile) === cleanMobile;
    }) || null;
  }

  return null;
}

/**
 * Update the status of an existing booking
 */
export function updateBookingStatus(bookingId, newStatus) {
  if (!isClient() || !bookingId) return false;
  try {
    const bookings = getBookings();
    const index = bookings.findIndex(b => b && b.id === bookingId);
    if (index === -1) return false;

    bookings[index] = {
      ...bookings[index],
      status: newStatus,
      paymentStatus: newStatus === 'Delivered' ? 'Paid' : (bookings[index].paymentStatus || 'Pending on Delivery'),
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
  if (!isClient() || !bookingId) return false;
  try {
    const bookings = getBookings();
    const filtered = bookings.filter(b => b && b.id !== bookingId);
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
