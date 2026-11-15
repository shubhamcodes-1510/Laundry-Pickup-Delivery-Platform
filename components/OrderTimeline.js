'use client';

import { ORDER_STATUSES, STATUS_COLORS } from '@/lib/pricing';
import { formatDate, formatCurrency } from '@/lib/bookingUtils';
import Link from 'next/link';
import {
  CheckCircle2,
  Clock,
  Truck,
  Sparkles,
  PackageCheck,
  FileText,
  MapPin,
  Calendar,
  AlertCircle
} from 'lucide-react';

const STAGE_ICONS = {
  'Booking Confirmed': Calendar,
  'Laundry Picked Up': Truck,
  'Washing / Processing': Sparkles,
  'Ready for Delivery': PackageCheck,
  'Delivered': CheckCircle2,
};

const STAGE_DESCRIPTIONS = {
  'Booking Confirmed': 'Pickup request registered. Delivery partner assigned.',
  'Laundry Picked Up': 'Laundry received and dispatched to our washing hub.',
  'Washing / Processing': 'Garments sorting, washing, drying, and steam press.',
  'Ready for Delivery': 'Freshly packed in protective covers & out for delivery.',
  'Delivered': 'Safely delivered to customer doorstep. Thank you!',
};

export default function OrderTimeline({ booking }) {
  if (!booking) return null;

  const currentStatusIndex = ORDER_STATUSES.indexOf(booking.status);
  const activeIndex = currentStatusIndex !== -1 ? currentStatusIndex : 0;
  const statusTheme = STATUS_COLORS[booking.status] || STATUS_COLORS['Booking Confirmed'];

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-200/90 max-w-4xl mx-auto">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 gap-4">
        <div>
          <span className="text-xs uppercase font-bold tracking-wider text-slate-500">
            Booking Tracking Details
          </span>
          <div className="flex items-center gap-3 mt-1">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {booking.id}
            </h2>
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${statusTheme.bg} ${statusTheme.text} ${statusTheme.border}`}
            >
              <span className={`w-2 h-2 rounded-full ${statusTheme.dot} animate-ping`} />
              {booking.status}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={`/invoice?id=${booking.id}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition"
          >
            <FileText className="w-4 h-4" />
            <span>View Invoice</span>
          </Link>
        </div>
      </div>

      {/* Visual Progress Stepper */}
      <div className="py-10">
        <div className="relative">
          {/* Connecting Background Line */}
          <div className="hidden md:block absolute top-1/2 left-8 right-8 h-1 bg-slate-100 -translate-y-1/2 -z-0" />

          {/* Active Connecting Colored Line */}
          <div
            className="hidden md:block absolute top-1/2 left-8 h-1 bg-blue-600 -translate-y-1/2 transition-all duration-500 -z-0"
            style={{
              width: `${(activeIndex / (ORDER_STATUSES.length - 1)) * 90}%`,
            }}
          />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative z-10">
            {ORDER_STATUSES.map((stage, idx) => {
              const Icon = STAGE_ICONS[stage] || Clock;
              const isPassed = idx < activeIndex;
              const isCurrent = idx === activeIndex;

              return (
                <div
                  key={stage}
                  className="flex md:flex-col items-center md:text-center gap-4 md:gap-3"
                >
                  {/* Step Bubble Icon */}
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center font-bold transition-all duration-300 shrink-0 ${
                      isCurrent
                        ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/30 ring-4 ring-blue-100 scale-110'
                        : isPassed
                        ? 'bg-emerald-500 text-white shadow-md'
                        : 'bg-slate-100 text-slate-400 border border-slate-200'
                    }`}
                  >
                    {isPassed ? (
                      <CheckCircle2 className="w-7 h-7" />
                    ) : (
                      <Icon className="w-6 h-6" />
                    )}
                  </div>

                  {/* Stage Text */}
                  <div className="flex-1 md:flex-initial">
                    <div
                      className={`text-xs font-bold ${
                        isCurrent
                          ? 'text-blue-600'
                          : isPassed
                          ? 'text-slate-900'
                          : 'text-slate-600'
                      }`}
                    >
                      Step {idx + 1}
                    </div>
                    <div
                      className={`text-sm font-bold ${
                        isCurrent
                          ? 'text-slate-900 font-black'
                          : isPassed
                          ? 'text-slate-800'
                          : 'text-slate-600'
                      }`}
                    >
                      {stage}
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-snug hidden md:block">
                      {STAGE_DESCRIPTIONS[stage]}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Order Details Grid */}
      <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div>
          <span className="text-xs uppercase font-bold text-slate-600 block">Customer</span>
          <div className="text-sm font-bold text-slate-900 mt-0.5">{booking.customerName || 'Customer'}</div>
          <div className="text-xs text-slate-600">
            {booking.mobile ? `+91 ${booking.mobile}` : 'Contact Provided'}
          </div>
        </div>

        <div>
          <span className="text-xs uppercase font-bold text-slate-600 block">Service & Quantity</span>
          <div className="text-sm font-bold text-slate-900 mt-0.5">{booking.serviceName || 'Laundry Service'}</div>
          <div className="text-xs text-slate-600">
            {booking.quantity || 1} {booking.unit || 'kg'} (@ ₹{booking.rate || 0}/{booking.unit || 'kg'})
          </div>
        </div>

        <div>
          <span className="text-xs uppercase font-bold text-slate-600 block">Pickup Date & Slot</span>
          <div className="text-sm font-bold text-slate-900 mt-0.5">{formatDate(booking.pickupDate)}</div>
          <div className="text-xs text-slate-600">{booking.timeSlot || 'Standard Slot'}</div>
        </div>

        <div>
          <span className="text-xs uppercase font-bold text-slate-600 block">Estimated Amount</span>
          <div className="text-lg font-black text-blue-600 mt-0.5">
            {formatCurrency(booking.totalAmount || 0)}
          </div>
          <div className="text-xs text-slate-600">Method: {booking.paymentMethod || 'Cash on Delivery'}</div>
        </div>
      </div>

      {/* Delivery Address & Note */}
      <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs text-slate-600">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-blue-500 shrink-0" />
          <span>
            Pickup: {booking.address || 'Address provided'}
            {booking.city ? `, ${booking.city}` : ''}
            {booking.pincode ? ` - ${booking.pincode}` : ''}
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-slate-600 italic">
          <AlertCircle className="w-3.5 h-3.5 text-blue-400" />
          <span>Demo simulation: Updates made in Admin Dashboard reflect here live.</span>
        </div>
      </div>
    </div>
  );
}
