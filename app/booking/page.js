'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import BookingForm from '@/components/BookingForm';
import { CalendarCheck, ShieldCheck, Clock, Sparkles } from 'lucide-react';

function BookingContent() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get('service') || 'wash-iron';
  const qtyParam = searchParams.get('qty') || '';

  return <BookingForm initialServiceId={serviceParam} initialQty={qtyParam} />;
}

export default function BookingPage() {
  return (
    <div className="py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Doorstep Pickup & Delivery
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Schedule Your Laundry Pickup
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-3">
            Fill in your details below. Our driver will collect your laundry at your selected time slot. No advance payment required!
          </p>
        </div>

        {/* Benefits bar */}
        <div className="max-w-4xl mx-auto mb-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold shrink-0">
              <CalendarCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900">Flexible Time Slots</div>
              <div className="text-[11px] text-slate-500">Pick any 3-hour window</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900">Pay on Delivery</div>
              <div className="text-[11px] text-slate-500">Zero upfront cost required</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900">Live Status Updates</div>
              <div className="text-[11px] text-slate-500">Track stages from hub to door</div>
            </div>
          </div>
        </div>

        {/* Form Container */}
        <Suspense
          fallback={
            <div className="text-center py-20 text-slate-500 text-sm">
              Loading booking options...
            </div>
          }
        >
          <BookingContent />
        </Suspense>
      </div>
    </div>
  );
}
