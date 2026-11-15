'use client';

import { useState } from 'react';
import Link from 'next/link';
import { SERVICES, getServiceById } from '@/lib/pricing';
import { Calculator, ArrowRight, Info, Plus, Minus, CheckCircle } from 'lucide-react';

export default function PriceEstimator({ initialServiceId = 'wash-iron', onServiceChange }) {
  const [selectedServiceId, setSelectedServiceId] = useState(initialServiceId);
  const [quantity, setQuantity] = useState(() => {
    const s = getServiceById(initialServiceId);
    return s.defaultQty || 3;
  });

  const currentService = getServiceById(selectedServiceId);
  const unit = currentService.unit;
  const rate = currentService.rate;

  const validQty = Math.max(1, parseFloat(quantity) || 1);
  const estimatedTotal = Math.round(validQty * rate);

  const handleServiceSelect = (id) => {
    setSelectedServiceId(id);
    const s = getServiceById(id);
    setQuantity(s.defaultQty || 3);
    if (onServiceChange) onServiceChange(id);
  };

  const handleQtyChange = (e) => {
    const val = parseFloat(e.target.value);
    if (isNaN(val)) {
      setQuantity('');
    } else if (val < 1) {
      setQuantity(1);
    } else {
      setQuantity(val);
    }
  };

  const incrementQty = () => {
    setQuantity((prev) => (parseFloat(prev) || 1) + 1);
  };

  const decrementQty = () => {
    setQuantity((prev) => Math.max(1, (parseFloat(prev) || 1) - 1));
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-200/90 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/25">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Instant Price Estimator
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Select your service and quantity to get an instant cost calculation
            </p>
          </div>
        </div>
        <span className="self-start sm:self-auto px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-full border border-blue-100">
          Transparent Rates
        </span>
      </div>

      {/* Service Selector Tabs */}
      <div className="pt-6">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-3">
          1. Choose Laundry Service
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {SERVICES.map((s) => {
            const isSelected = s.id === selectedServiceId;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => handleServiceSelect(s.id)}
                className={`flex flex-col text-left p-4 rounded-2xl border transition-all ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50/60 ring-2 ring-blue-500/30'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1">
                  <span className={`text-sm font-bold ${isSelected ? 'text-blue-700' : 'text-slate-900'}`}>
                    {s.name}
                  </span>
                  {isSelected && <CheckCircle className="w-4 h-4 text-blue-600 shrink-0" />}
                </div>
                <div className="text-xs font-semibold text-slate-700">
                  ₹{s.rate} <span className="text-slate-500 font-normal">/{s.unit}</span>
                </div>
                <div className="text-[11px] text-slate-500 mt-1 line-clamp-1">
                  {s.tagline}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quantity & Calculation Section */}
      <div className="mt-8 pt-6 border-t border-slate-100 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Quantity Controls */}
        <div className="md:col-span-6 space-y-4">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
            2. Approximate Quantity ({currentService.unitLabel})
          </label>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={decrementQty}
              aria-label="Decrease quantity"
              className="w-12 h-12 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-700 font-bold active:scale-95 transition"
            >
              <Minus className="w-5 h-5" />
            </button>

            <div className="relative flex-1">
              <input
                type="number"
                min="1"
                step="1"
                value={quantity}
                onChange={handleQtyChange}
                aria-label="Quantity"
                className="w-full text-center text-2xl font-black text-slate-900 py-2.5 px-4 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-600 pointer-events-none">
                {unit}
              </span>
            </div>

            <button
              type="button"
              onClick={incrementQty}
              aria-label="Increase quantity"
              className="w-12 h-12 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-700 font-bold active:scale-95 transition"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>

          {/* Quick preset chips */}
          <div className="flex items-center gap-2 pt-1 text-xs">
            <span className="text-slate-600 font-medium">Quick presets:</span>
            {[2, 5, 8, 12].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setQuantity(num)}
                className={`px-2.5 py-1 rounded-lg border font-semibold transition ${
                  validQty === num
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {num} {unit}
              </button>
            ))}
          </div>
        </div>

        {/* Live Total Display */}
        <div className="md:col-span-6 bg-slate-50/80 rounded-2xl p-6 border border-slate-200">
          <div className="space-y-2.5 text-sm">
            <div className="flex justify-between text-slate-600">
              <span>Selected Service:</span>
              <span className="font-bold text-slate-900">{currentService.name}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Rate per {unit}:</span>
              <span className="font-bold text-slate-900">₹{rate}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Entered Quantity:</span>
              <span className="font-bold text-slate-900">{validQty} {unit}</span>
            </div>

            <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-slate-500 block">
                  Estimated Total
                </span>
                <span className="text-xs text-slate-500">Pay on Delivery</span>
              </div>
              <div className="text-3xl font-black text-blue-600">
                ₹{estimatedTotal.toLocaleString('en-IN')}
              </div>
            </div>
          </div>

          {/* Proceed CTA */}
          <div className="mt-5">
            <Link
              href={`/booking?service=${selectedServiceId}&qty=${validQty}`}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 active:scale-[0.98] shadow-md shadow-blue-600/25 transition"
            >
              <span>Proceed to Booking</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="mt-6 pt-4 border-t border-slate-100 flex items-start gap-2.5 text-xs text-slate-500">
        <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
        <p>
          Note: Final weight and price may slightly adjust after inspection by our pickup executive. Zero hidden charges. Payment is collected via Cash on Delivery after your approval.
        </p>
      </div>
    </div>
  );
}
