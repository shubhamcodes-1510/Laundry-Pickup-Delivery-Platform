'use client';

import Link from 'next/link';
import PriceEstimator from '@/components/PriceEstimator';
import { SERVICES } from '@/lib/pricing';
import { Check, CalendarCheck, Sparkles, HelpCircle, Shield, ArrowRight } from 'lucide-react';

export default function PricingPage() {
  return (
    <div className="py-12 sm:py-16 space-y-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-xs uppercase font-bold tracking-widest text-blue-600 block mb-2">
          No Hidden Fees • Pay on Delivery
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
          Simple, Transparent Laundry Pricing
        </h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mt-3">
          No subscription traps. Pay only for what you wash. Doorstep collection and delivery included on every pickup.
        </p>
      </div>

      {/* Pricing Comparison Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {SERVICES.map((s) => (
            <div
              key={s.id}
              className={`rounded-3xl p-6 flex flex-col justify-between border transition-all ${
                s.popular
                  ? 'bg-white border-blue-500 shadow-xl ring-2 ring-blue-500/20'
                  : 'bg-white border-slate-200 shadow-sm hover:shadow-md'
              }`}
            >
              <div>
                {s.badge && (
                  <span
                    className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-3 ${
                      s.popular
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {s.badge}
                  </span>
                )}
                <h2 className="text-lg font-bold text-slate-900 leading-snug">{s.name}</h2>
                <div className="my-4">
                  <span className="text-3xl font-black text-slate-900">₹{s.rate}</span>
                  <span className="text-xs font-semibold text-slate-500">/{s.unit}</span>
                </div>
                <p className="text-xs text-slate-500 mb-4 line-clamp-2">{s.tagline}</p>

                <div className="space-y-2 pt-3 border-t border-slate-100 mb-6">
                  {s.features.slice(0, 3).map((f, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-600">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href={`/booking?service=${s.id}`}
                className={`w-full py-2.5 px-3 rounded-xl text-xs font-bold text-center transition ${
                  s.popular
                    ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                }`}
              >
                Select {s.name.split(' ')[0]}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Estimator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs uppercase font-bold tracking-widest text-blue-600 block mb-2">
            Calculate Total
          </span>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            Try The Price Estimator
          </h2>
        </div>

        <PriceEstimator />
      </section>
    </div>
  );
}
