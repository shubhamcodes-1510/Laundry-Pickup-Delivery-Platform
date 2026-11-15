'use client';

import { useRef } from 'react';
import Link from 'next/link';
import ServiceCard from '@/components/ServiceCard';
import PriceEstimator from '@/components/PriceEstimator';
import { SERVICES } from '@/lib/pricing';
import { Sparkles, CalendarCheck, HelpCircle, ArrowRight, ShieldCheck, CheckCircle } from 'lucide-react';

export default function ServicesPage() {
  const estimatorRef = useRef(null);

  const handleEstimateService = (serviceId) => {
    if (estimatorRef.current) {
      estimatorRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const faqs = [
    {
      q: 'How does FreshFold calculate laundry weight?',
      a: 'For per-kg packages (Regular Washing, Washing + Ironing, Premium Package), our pickup executive brings a calibrated digital weighing scale right to your doorstep, or our hub weighs the load upon check-in and sends an SMS/app confirmation.',
    },
    {
      q: 'What is the standard turnaround time?',
      a: 'Washing, Ironing, and Wash+Iron orders are processed and delivered within 24 to 48 hours. Dry cleaning typically takes 48 to 72 hours due to specialized garment treatment cycles.',
    },
    {
      q: 'Do you separate whites and colored garments?',
      a: 'Yes, 100%. We rigorously sort all garments by fabric type, darks, coloreds, and delicate whites to prevent color bleeding and fabric degradation.',
    },
    {
      q: 'When do I have to pay for my laundry order?',
      a: 'We use Pay on Delivery / Cash on Delivery. You only pay after our delivery executive delivers your clean, inspected clothes back to your doorstep.',
    },
    {
      q: 'What if an item needs special stain treatment?',
      a: 'You can write notes in the Special Instructions field during booking. Our fabric specialists inspect stains before washing and apply targeted, safe spotting agents.',
    },
  ];

  return (
    <div className="py-12 sm:py-16 space-y-20">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-xs uppercase font-bold tracking-widest text-blue-600 block mb-2">
          Transparent Pricing & Specialized Care
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
          Laundry Services & Pricing
        </h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mt-3">
          Choose from our 5 customized laundry packages with transparent per-kilo or per-item pricing. Doorstep pickup and delivery included!
        </p>
      </div>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onEstimate={handleEstimateService}
            />
          ))}
        </div>
      </section>

      {/* Embedded Price Estimator */}
      <section ref={estimatorRef} id="estimator" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs uppercase font-bold tracking-widest text-blue-600 block mb-2">
            Calculate Your Bill
          </span>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            Instant Laundry Cost Calculator
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Select any service above or test different weights and clothing quantities below.
          </p>
        </div>

        <PriceEstimator />
      </section>

      {/* Quality Promise Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-blue-50 border border-blue-200 rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
              <ShieldCheck className="w-4 h-4" /> FreshFold Quality Guarantee
            </div>
            <h3 className="text-2xl font-black text-slate-900">
              Not Satisfied With The Wash? We Re-wash For Free.
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              If any stain remains or you are not completely satisfied with our steam press, report it within 24 hours of delivery and we will re-clean your garment with zero extra charges.
            </p>
          </div>

          <Link
            href="/booking"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/25 shrink-0 transition"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>Book Your Pickup</span>
          </Link>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs uppercase font-bold tracking-widest text-blue-600 block mb-2">
            Common Questions
          </span>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm"
            >
              <h3 className="text-base font-bold text-slate-900 flex items-start gap-2 mb-2">
                <HelpCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <span>{faq.q}</span>
              </h3>
              <p className="text-sm text-slate-600 pl-7 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
