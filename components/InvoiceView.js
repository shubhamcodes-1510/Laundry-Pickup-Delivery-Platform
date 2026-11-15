'use client';

import Link from 'next/link';
import { formatDate, formatCurrency } from '@/lib/bookingUtils';
import {
  Sparkles,
  Printer,
  ArrowLeft,
  Search,
  CheckCircle,
  Clock,
  ShieldCheck,
  MapPin,
  Phone,
  Mail
} from 'lucide-react';

export default function InvoiceView({ booking }) {
  if (!booking) {
    return (
      <div className="max-w-2xl mx-auto py-16 px-4 text-center">
        <div className="bg-white rounded-3xl p-10 border border-slate-200 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-2">Invoice Not Found</h2>
          <p className="text-sm text-slate-500 mb-6">
            The booking ID provided does not match any records in our system.
          </p>
          <Link
            href="/tracking"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700"
          >
            <Search className="w-4 h-4" />
            <span>Search Bookings</span>
          </Link>
        </div>
      </div>
    );
  }

  const isPaid = booking.status === 'Delivered' || booking.paymentStatus === 'Paid';

  return (
    <div className="max-w-3xl mx-auto py-8 px-4 sm:px-6">
      {/* Top Action Bar (Hidden in Print) */}
      <div className="no-print flex items-center justify-between mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            href={`/tracking?id=${booking.id}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 transition"
          >
            <Search className="w-3.5 h-3.5 text-blue-600" />
            <span>Track Order</span>
          </Link>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/20 transition"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      {/* INVOICE CARD */}
      <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-200 print-shadow-none relative">
        {/* Invoice Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between pb-8 border-b-2 border-slate-100 gap-6">
          {/* Company Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-md shadow-blue-500/20">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-2xl font-black text-slate-900 tracking-tight">
                Fresh<span className="text-blue-600">Fold</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium max-w-xs">
              Laundry Made Easy. Freshness Delivered.
            </p>
            <div className="text-[11px] text-slate-400 mt-2 space-y-0.5">
              <p>Indiranagar Central Hub, Bengaluru 560038</p>
              <p>Phone: +91 98765 43210 • GSTIN: 29AAAAA0000A1Z5</p>
            </div>
          </div>

          {/* Invoice Meta */}
          <div className="sm:text-right">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-1">
              Tax Invoice / Receipt
            </span>
            <div className="text-xl font-black text-slate-900 font-mono">
              {booking.invoiceNumber || `INV-${booking.id}`}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              Booking Ref: <span className="font-mono font-bold text-slate-700">{booking.id}</span>
            </div>
            <div className="text-xs text-slate-500">
              Invoice Date: <span className="font-semibold text-slate-700">{formatDate(booking.createdAt || booking.pickupDate)}</span>
            </div>

            {/* Payment Badge */}
            <div className="mt-3 inline-block">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                  isPaid
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                    : 'bg-amber-100 text-amber-800 border border-amber-300'
                }`}
              >
                {isPaid ? <CheckCircle className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                <span>{isPaid ? 'Payment Received' : 'Pay on Delivery'}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Billed To & Pickup Details Grid */}
        <div className="py-6 border-b border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
          <div>
            <span className="uppercase font-bold tracking-wider text-slate-400 block mb-1.5">
              Customer Details (Billed To):
            </span>
            <div className="text-sm font-bold text-slate-900">{booking.customerName}</div>
            <div className="text-slate-600 mt-1 space-y-0.5">
              <p className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                <span>+91 {booking.mobile}</span>
              </p>
              {booking.email && (
                <p className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span>{booking.email}</span>
                </p>
              )}
            </div>
          </div>

          <div>
            <span className="uppercase font-bold tracking-wider text-slate-400 block mb-1.5">
              Pickup & Delivery Schedule:
            </span>
            <div className="text-slate-700 space-y-1">
              <p>
                <span className="font-semibold text-slate-900">Pickup Date:</span>{' '}
                {formatDate(booking.pickupDate)} ({booking.timeSlot})
              </p>
              <p className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400 mt-0.5 shrink-0" />
                <span>
                  {booking.address}, {booking.city} - {booking.pincode}
                </span>
              </p>
              {booking.specialInstructions && booking.specialInstructions !== 'None' && (
                <p className="italic text-slate-500">
                  Note: "{booking.specialInstructions}"
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Line Items Table */}
        <div className="py-6">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b-2 border-slate-100 text-slate-500 font-bold uppercase tracking-wider">
                <th className="pb-3">Item Description</th>
                <th className="pb-3 text-center">Unit</th>
                <th className="pb-3 text-right">Unit Rate</th>
                <th className="pb-3 text-right">Qty</th>
                <th className="pb-3 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-4">
                  <div className="font-bold text-slate-900 text-sm">{booking.serviceName}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    Doorstep pickup, commercial wash & sanitized packing
                  </div>
                </td>
                <td className="py-4 text-center text-slate-600 uppercase font-semibold">
                  {booking.unit}
                </td>
                <td className="py-4 text-right font-medium text-slate-700">
                  ₹{booking.rate}
                </td>
                <td className="py-4 text-right font-bold text-slate-900">
                  {booking.quantity}
                </td>
                <td className="py-4 text-right font-black text-slate-900 text-sm">
                  {formatCurrency(booking.totalAmount)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Financial Calculation Totals */}
        <div className="pt-4 border-t-2 border-slate-100 flex flex-col sm:flex-row justify-between gap-6">
          <div className="text-xs text-slate-500 max-w-sm space-y-1">
            <span className="font-bold uppercase tracking-wider text-slate-700 block">
              Payment Terms & Notice:
            </span>
            <p>• Payment mode: Cash on Delivery / UPI upon laundry delivery.</p>
            <p>• Final billing is calculated based on weighed load during hub sorting.</p>
            <p>• 100% fabric care guarantee. For queries, contact support@freshfold.in.</p>
          </div>

          <div className="sm:text-right space-y-1.5 text-xs min-w-[200px]">
            <div className="flex justify-between sm:justify-end gap-6 text-slate-600">
              <span>Subtotal:</span>
              <span className="font-semibold text-slate-900">{formatCurrency(booking.totalAmount)}</span>
            </div>
            <div className="flex justify-between sm:justify-end gap-6 text-slate-600">
              <span>Doorstep Pickup & Delivery:</span>
              <span className="font-bold text-emerald-600">FREE</span>
            </div>
            <div className="flex justify-between sm:justify-end gap-6 text-slate-600">
              <span>Taxes (GST Inclusive):</span>
              <span className="font-semibold text-slate-900">₹0.00</span>
            </div>

            <div className="pt-2 border-t border-slate-200 flex justify-between sm:justify-end gap-6 items-baseline">
              <span className="text-sm font-bold text-slate-900">Total Due:</span>
              <span className="text-2xl font-black text-blue-600">
                {formatCurrency(booking.totalAmount)}
              </span>
            </div>
          </div>
        </div>

        {/* Invoice Footer Seal */}
        <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 gap-3">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-blue-600" />
            <span>Authorized FreshFold Computer Generated Invoice. No signature required.</span>
          </div>
          <span>Page 1 of 1</span>
        </div>
      </div>
    </div>
  );
}
