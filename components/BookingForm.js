'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { SERVICES, TIME_SLOTS, getServiceById } from '@/lib/pricing';
import { saveBooking } from '@/lib/storage';
import {
  generateBookingId,
  generateInvoiceNumber,
  validateMobile,
  validatePinCode,
  validateEmail,
  getTodayDateString,
  formatDate,
  formatCurrency,
} from '@/lib/bookingUtils';
import {
  CalendarCheck,
  CheckCircle2,
  AlertCircle,
  FileText,
  Printer,
  Search,
  ArrowRight,
  ShieldCheck,
  Clock,
  Sparkles,
  MapPin,
  User,
  Phone,
  Mail
} from 'lucide-react';

export default function BookingForm({ initialServiceId = 'wash-iron', initialQty = '' }) {
  const router = useRouter();
  const todayStr = getTodayDateString();

  // Form State
  const [formData, setFormData] = useState({
    customerName: '',
    mobile: '',
    email: '',
    address: '',
    city: 'Bengaluru',
    pincode: '',
    serviceId: initialServiceId,
    quantity: initialQty || getServiceById(initialServiceId).defaultQty || 3,
    pickupDate: todayStr,
    timeSlot: TIME_SLOTS[0],
    specialInstructions: '',
  });

  // Validation errors
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSummaryModal, setShowSummaryModal] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  // Synchronize when initial params change
  useEffect(() => {
    if (initialServiceId) {
      setFormData((prev) => ({
        ...prev,
        serviceId: initialServiceId,
        quantity: initialQty || getServiceById(initialServiceId).defaultQty || 3,
      }));
    }
  }, [initialServiceId, initialQty]);

  const currentService = getServiceById(formData.serviceId);
  const validQty = Math.max(1, parseFloat(formData.quantity) || 1);
  const calculatedTotal = Math.round(validQty * currentService.rate);

  const validate = () => {
    const errs = {};

    if (!formData.customerName.trim()) {
      errs.customerName = 'Customer name is required';
    } else if (formData.customerName.trim().length < 2) {
      errs.customerName = 'Name must be at least 2 characters';
    }

    if (!formData.mobile.trim()) {
      errs.mobile = 'Mobile number is required';
    } else if (!validateMobile(formData.mobile)) {
      errs.mobile = 'Enter a valid 10-digit Indian mobile number (e.g. 9876543210)';
    }

    if (!formData.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!validateEmail(formData.email)) {
      errs.email = 'Enter a valid email address';
    }

    if (!formData.address.trim()) {
      errs.address = 'Pickup address is required';
    } else if (formData.address.trim().length < 6) {
      errs.address = 'Please provide a complete door/building/street address';
    }

    if (!formData.city.trim()) {
      errs.city = 'City is required';
    }

    if (!formData.pincode.trim()) {
      errs.pincode = 'PIN code is required';
    } else if (!validatePinCode(formData.pincode)) {
      errs.pincode = 'Enter a valid 6-digit Indian PIN code';
    }

    if (!formData.pickupDate) {
      errs.pickupDate = 'Pickup date is required';
    } else if (formData.pickupDate < todayStr) {
      errs.pickupDate = 'Pickup date cannot be in the past';
    }

    if (!formData.timeSlot) {
      errs.timeSlot = 'Please select a pickup time slot';
    }

    if (!formData.quantity || parseFloat(formData.quantity) <= 0) {
      errs.quantity = `Quantity must be at least 1 ${currentService.unit}`;
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleServiceChange = (e) => {
    const newServiceId = e.target.value;
    const s = getServiceById(newServiceId);
    setFormData((prev) => ({
      ...prev,
      serviceId: newServiceId,
      quantity: s.defaultQty || 3,
    }));
  };

  const handlePreSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setShowSummaryModal(true);
    } else {
      // Scroll to first error
      const firstError = document.querySelector('.form-error-msg');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  const handleFinalConfirmBooking = () => {
    setIsSubmitting(true);

    const bookingId = generateBookingId();
    const invoiceNumber = generateInvoiceNumber(bookingId);

    const newBooking = {
      id: bookingId,
      customerName: formData.customerName.trim(),
      mobile: formData.mobile.trim(),
      email: formData.email.trim(),
      address: formData.address.trim(),
      city: formData.city.trim(),
      pincode: formData.pincode.trim(),
      serviceId: currentService.id,
      serviceName: currentService.name,
      quantity: validQty,
      unit: currentService.unit,
      rate: currentService.rate,
      totalAmount: calculatedTotal,
      pickupDate: formData.pickupDate,
      timeSlot: formData.timeSlot,
      specialInstructions: formData.specialInstructions.trim() || 'None',
      status: 'Booking Confirmed',
      paymentMethod: 'Cash on Delivery',
      paymentStatus: 'Pending on Delivery',
      createdAt: new Date().toISOString(),
      invoiceNumber: invoiceNumber,
    };

    saveBooking(newBooking);

    setTimeout(() => {
      setIsSubmitting(false);
      setShowSummaryModal(false);
      setConfirmedBooking(newBooking);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 400);
  };

  // SUCCESS VIEW AFTER BOOKING
  if (confirmedBooking) {
    return (
      <div className="max-w-3xl mx-auto py-10 px-4 sm:px-6">
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-slate-200/90 text-center relative overflow-hidden">
          {/* Top celebratory stripe */}
          <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-blue-600 via-sky-400 to-emerald-400" />

          {/* Success Icon */}
          <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center mb-6 shadow-inner ring-8 ring-emerald-50">
            <CheckCircle2 className="w-12 h-12" />
          </div>

          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 mb-2">
            Order Successfully Placed
          </span>

          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-2 tracking-tight">
            Thank You, {confirmedBooking.customerName}!
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-md mx-auto mb-8">
            Your pickup request has been scheduled. Our executive will arrive during your selected time slot.
          </p>

          {/* Booking Summary Box */}
          <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200 text-left mb-8 max-w-xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 gap-2">
              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-slate-500">
                  Booking Reference ID
                </span>
                <div className="text-2xl font-black text-blue-600 tracking-wider">
                  {confirmedBooking.id}
                </div>
              </div>
              <span className="self-start sm:self-auto px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800">
                {confirmedBooking.status}
              </span>
            </div>

            <div className="py-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm border-b border-slate-200">
              <div>
                <span className="text-xs text-slate-500 font-semibold block">Service</span>
                <span className="font-bold text-slate-800">{confirmedBooking.serviceName}</span>
              </div>
              <div>
                <span className="text-xs text-slate-500 font-semibold block">Est. Weight/Quantity</span>
                <span className="font-bold text-slate-800">
                  {confirmedBooking.quantity} {confirmedBooking.unit}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-500 font-semibold block">Pickup Date & Slot</span>
                <span className="font-bold text-slate-800">
                  {formatDate(confirmedBooking.pickupDate)} ({confirmedBooking.timeSlot})
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-500 font-semibold block">Pickup Address</span>
                <span className="font-semibold text-slate-700 text-xs line-clamp-2">
                  {confirmedBooking.address}, {confirmedBooking.city} - {confirmedBooking.pincode}
                </span>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-500 font-semibold block">Estimated Total Amount</span>
                <span className="text-xs text-slate-500">Payment: Cash on Delivery</span>
              </div>
              <div className="text-2xl font-black text-slate-900">
                {formatCurrency(confirmedBooking.totalAmount)}
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-xl mx-auto">
            <Link
              href={`/invoice?id=${confirmedBooking.id}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/25 transition"
            >
              <FileText className="w-4 h-4" />
              <span>View & Print Invoice</span>
            </Link>

            <Link
              href={`/tracking?id=${confirmedBooking.id}&mobile=${confirmedBooking.mobile}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition"
            >
              <Search className="w-4 h-4 text-blue-600" />
              <span>Track Live Status</span>
            </Link>

            <button
              type="button"
              onClick={() => window.print()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-slate-600 bg-white border border-slate-300 hover:bg-slate-50 transition"
            >
              <Printer className="w-4 h-4" />
              <span>Print</span>
            </button>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                setConfirmedBooking(null);
                setFormData({
                  customerName: '',
                  mobile: '',
                  email: '',
                  address: '',
                  city: 'Bengaluru',
                  pincode: '',
                  serviceId: 'wash-iron',
                  quantity: 3,
                  pickupDate: todayStr,
                  timeSlot: TIME_SLOTS[0],
                  specialInstructions: '',
                });
              }}
              className="text-xs font-semibold text-blue-600 hover:underline"
            >
              + Book another pickup
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <form onSubmit={handlePreSubmit} className="space-y-8" noValidate>
        {/* Step 1: Customer Contact Info */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
          <div className="flex items-center gap-3 pb-5 mb-6 border-b border-slate-100">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">1. Customer Information</h2>
              <p className="text-xs text-slate-500">Provide your contact info for order updates and pickup alerts</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Customer Name */}
            <div>
              <label htmlFor="customerName" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Full Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                id="customerName"
                name="customerName"
                value={formData.customerName}
                onChange={handleInputChange}
                placeholder="e.g. Aarav Sharma"
                className={`w-full px-4 py-3 rounded-xl border text-sm transition focus:outline-none focus:ring-2 ${
                  errors.customerName
                    ? 'border-rose-400 focus:ring-rose-200 bg-rose-50/30'
                    : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
                }`}
              />
              {errors.customerName && (
                <p className="form-error-msg flex items-center gap-1 text-xs text-rose-600 mt-1.5 font-medium">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.customerName}</span>
                </p>
              )}
            </div>

            {/* Mobile Number */}
            <div>
              <label htmlFor="mobile" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Mobile Number (10 Digits) <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500 pointer-events-none">
                  +91
                </span>
                <input
                  type="tel"
                  id="mobile"
                  name="mobile"
                  maxLength="10"
                  value={formData.mobile}
                  onChange={handleInputChange}
                  placeholder="9876543210"
                  className={`w-full pl-12 pr-4 py-3 rounded-xl border text-sm transition focus:outline-none focus:ring-2 ${
                    errors.mobile
                      ? 'border-rose-400 focus:ring-rose-200 bg-rose-50/30'
                      : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
                  }`}
                />
              </div>
              {errors.mobile && (
                <p className="form-error-msg flex items-center gap-1 text-xs text-rose-600 mt-1.5 font-medium">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.mobile}</span>
                </p>
              )}
            </div>

            {/* Email Address */}
            <div className="sm:col-span-2">
              <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Email Address <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="name@example.com"
                  className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm transition focus:outline-none focus:ring-2 ${
                    errors.email
                      ? 'border-rose-400 focus:ring-rose-200 bg-rose-50/30'
                      : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
                  }`}
                />
              </div>
              {errors.email && (
                <p className="form-error-msg flex items-center gap-1 text-xs text-rose-600 mt-1.5 font-medium">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Step 2: Pickup Address */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
          <div className="flex items-center gap-3 pb-5 mb-6 border-b border-slate-100">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">2. Pickup & Delivery Address</h2>
              <p className="text-xs text-slate-500">Where should our executive collect and return your clothes?</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
            {/* Street Address */}
            <div className="sm:col-span-12">
              <label htmlFor="address" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Complete Street / Apartment Address <span className="text-rose-500">*</span>
              </label>
              <textarea
                id="address"
                name="address"
                rows="2"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="House / Flat No., Building Name, Street, Landmark"
                className={`w-full px-4 py-3 rounded-xl border text-sm transition focus:outline-none focus:ring-2 ${
                  errors.address
                    ? 'border-rose-400 focus:ring-rose-200 bg-rose-50/30'
                    : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
                }`}
              />
              {errors.address && (
                <p className="form-error-msg flex items-center gap-1 text-xs text-rose-600 mt-1.5 font-medium">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.address}</span>
                </p>
              )}
            </div>

            {/* City */}
            <div className="sm:col-span-6">
              <label htmlFor="city" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                City <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                placeholder="Bengaluru"
                className={`w-full px-4 py-3 rounded-xl border text-sm transition focus:outline-none focus:ring-2 ${
                  errors.city
                    ? 'border-rose-400 focus:ring-rose-200 bg-rose-50/30'
                    : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
                }`}
              />
              {errors.city && (
                <p className="form-error-msg flex items-center gap-1 text-xs text-rose-600 mt-1.5 font-medium">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.city}</span>
                </p>
              )}
            </div>

            {/* PIN Code */}
            <div className="sm:col-span-6">
              <label htmlFor="pincode" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                PIN Code <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                id="pincode"
                name="pincode"
                maxLength="6"
                value={formData.pincode}
                onChange={handleInputChange}
                placeholder="e.g. 560038"
                className={`w-full px-4 py-3 rounded-xl border text-sm transition focus:outline-none focus:ring-2 ${
                  errors.pincode
                    ? 'border-rose-400 focus:ring-rose-200 bg-rose-50/30'
                    : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
                }`}
              />
              {errors.pincode && (
                <p className="form-error-msg flex items-center gap-1 text-xs text-rose-600 mt-1.5 font-medium">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.pincode}</span>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Step 3: Service & Scheduling Details */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
          <div className="flex items-center gap-3 pb-5 mb-6 border-b border-slate-100">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <CalendarCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">3. Service & Schedule</h2>
              <p className="text-xs text-slate-500">Select laundry type, estimated load, and preferred pickup window</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
            {/* Service Selection */}
            <div className="sm:col-span-7">
              <label htmlFor="serviceId" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Select Laundry Service <span className="text-rose-500">*</span>
              </label>
              <select
                id="serviceId"
                name="serviceId"
                value={formData.serviceId}
                onChange={handleServiceChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-semibold text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-600"
              >
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} – ₹{s.rate}/{s.unit} ({s.turnaround})
                  </option>
                ))}
              </select>
              <span className="text-xs text-slate-500 mt-1 block">
                {currentService.tagline}
              </span>
            </div>

            {/* Quantity / Weight Input */}
            <div className="sm:col-span-5">
              <label htmlFor="quantity" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Quantity / Load ({currentService.unitLabel}) <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="number"
                  id="quantity"
                  name="quantity"
                  min="1"
                  step="1"
                  value={formData.quantity}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-xl border text-sm font-bold text-slate-800 transition focus:outline-none focus:ring-2 ${
                    errors.quantity
                      ? 'border-rose-400 focus:ring-rose-200 bg-rose-50/30'
                      : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
                  }`}
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500 pointer-events-none">
                  {currentService.unit}
                </span>
              </div>
              {errors.quantity && (
                <p className="form-error-msg flex items-center gap-1 text-xs text-rose-600 mt-1.5 font-medium">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.quantity}</span>
                </p>
              )}
            </div>

            {/* Pickup Date */}
            <div className="sm:col-span-6">
              <label htmlFor="pickupDate" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Pickup Date <span className="text-rose-500">*</span>
              </label>
              <input
                type="date"
                id="pickupDate"
                name="pickupDate"
                min={todayStr}
                value={formData.pickupDate}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 rounded-xl border text-sm font-semibold text-slate-800 bg-white transition focus:outline-none focus:ring-2 ${
                  errors.pickupDate
                    ? 'border-rose-400 focus:ring-rose-200 bg-rose-50/30'
                    : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
                }`}
              />
              {errors.pickupDate && (
                <p className="form-error-msg flex items-center gap-1 text-xs text-rose-600 mt-1.5 font-medium">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.pickupDate}</span>
                </p>
              )}
            </div>

            {/* Pickup Time Slot */}
            <div className="sm:col-span-6">
              <label htmlFor="timeSlot" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Pickup Time Slot <span className="text-rose-500">*</span>
              </label>
              <select
                id="timeSlot"
                name="timeSlot"
                value={formData.timeSlot}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-semibold text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-600"
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>

            {/* Special Instructions */}
            <div className="sm:col-span-12">
              <label htmlFor="specialInstructions" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Special Fabric / Washing Instructions (Optional)
              </label>
              <input
                type="text"
                id="specialInstructions"
                name="specialInstructions"
                value={formData.specialInstructions}
                onChange={handleInputChange}
                placeholder="e.g. Please separate colored linens; extra starch on shirt collars"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-600"
              />
            </div>
          </div>
        </div>

        {/* Live Cost Summary Bar */}
        <div className="bg-gradient-to-r from-blue-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <div className="text-xs uppercase font-bold tracking-wider text-sky-400">
              Estimated Order Total
            </div>
            <div className="text-3xl sm:text-4xl font-black mt-1">
              {formatCurrency(calculatedTotal)}
            </div>
            <div className="text-xs text-slate-300 mt-1 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Demo Payment: Cash on Delivery (Zero Advance Required)</span>
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-bold text-white bg-blue-600 hover:bg-blue-500 active:scale-95 shadow-lg shadow-blue-500/30 transition"
          >
            <span>Review & Confirm Pickup</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </form>

      {/* SUMMARY MODAL BEFORE CONFIRMATION */}
      {showSummaryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                <CalendarCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-900">Review Booking Summary</h3>
                <p className="text-xs text-slate-500">Please review your pickup details before scheduling</p>
              </div>
            </div>

            <div className="py-5 space-y-3.5 text-sm">
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Customer Name:</span>
                <span className="font-bold text-slate-900">{formData.customerName}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Contact Number:</span>
                <span className="font-bold text-slate-900">+91 {formData.mobile}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Email:</span>
                <span className="font-bold text-slate-900">{formData.email}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Pickup Address:</span>
                <span className="font-semibold text-slate-800 text-right max-w-xs text-xs">
                  {formData.address}, {formData.city} - {formData.pincode}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Service:</span>
                <span className="font-bold text-blue-600">{currentService.name}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Estimated Quantity:</span>
                <span className="font-bold text-slate-900">
                  {validQty} {currentService.unit} @ ₹{currentService.rate}/{currentService.unit}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Scheduled Date & Slot:</span>
                <span className="font-bold text-slate-900">
                  {formatDate(formData.pickupDate)} • {formData.timeSlot}
                </span>
              </div>
              {formData.specialInstructions && (
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Special Notes:</span>
                  <span className="italic text-slate-700 text-xs text-right max-w-xs">
                    "{formData.specialInstructions}"
                  </span>
                </div>
              )}
              <div className="flex justify-between items-baseline pt-2">
                <div>
                  <span className="text-xs uppercase font-bold text-slate-500 block">Total Payable</span>
                  <span className="text-xs text-slate-400">Cash on Delivery</span>
                </div>
                <div className="text-2xl font-black text-blue-600">
                  {formatCurrency(calculatedTotal)}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowSummaryModal(false)}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 transition"
              >
                Edit Details
              </button>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleFinalConfirmBooking}
                className="px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/25 disabled:opacity-50 transition"
              >
                {isSubmitting ? 'Confirming...' : 'Confirm Pickup'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
