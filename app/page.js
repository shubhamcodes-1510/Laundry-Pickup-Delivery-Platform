'use client';

import { useRef } from 'react';
import Link from 'next/link';
import Hero from '@/components/Hero';
import ServiceCard from '@/components/ServiceCard';
import PriceEstimator from '@/components/PriceEstimator';
import { SERVICES } from '@/lib/pricing';
import {
  CalendarCheck,
  Truck,
  Sparkles,
  PackageCheck,
  ShieldCheck,
  Clock,
  BadgePercent,
  Search,
  Star,
  Quote,
  ArrowRight,
  CheckCircle2,
  ThumbsUp
} from 'lucide-react';

export default function HomePage() {
  const estimatorRef = useRef(null);

  const scrollToEstimator = (serviceId) => {
    if (estimatorRef.current) {
      estimatorRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const steps = [
    {
      step: '01',
      title: 'Schedule Pickup',
      desc: 'Pick your preferred date, time slot, and address in less than 60 seconds.',
      icon: CalendarCheck,
      color: 'bg-blue-50 text-blue-600 border-blue-200',
    },
    {
      step: '02',
      title: 'We Collect Your Laundry',
      desc: 'Our courteous executive arrives at your doorstep with sealed, labeled laundry bags.',
      icon: Truck,
      color: 'bg-sky-50 text-sky-600 border-sky-200',
    },
    {
      step: '03',
      title: 'Professional Cleaning',
      desc: 'Sorted by fabric, washed with eco-friendly detergents, and crisp steam pressed.',
      icon: Sparkles,
      color: 'bg-indigo-50 text-indigo-600 border-indigo-200',
    },
    {
      step: '04',
      title: 'Fresh Clothes Delivered',
      desc: 'Clean, fragrant, wrinkle-free garments delivered back to you within 24-48 hours.',
      icon: PackageCheck,
      color: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    },
  ];

  const whyChooseUs = [
    {
      title: 'Convenient Doorstep Pickup',
      desc: 'Zero effort laundry runs. Schedule around your busy routine with flexible morning & evening slots.',
      icon: Truck,
    },
    {
      title: 'Affordable & Transparent Pricing',
      desc: 'Honest rates from ₹60/kg. No hidden delivery fees, no surprise surcharges, pay upon delivery.',
      icon: BadgePercent,
    },
    {
      title: 'Professional Fabric Care',
      desc: 'Commercial European washers, custom detergent dosing, and steam pressing preserve garment lifespan.',
      icon: ShieldCheck,
    },
    {
      title: 'Live Order Tracking',
      desc: 'Always stay informed. Track your order status in real time from confirmation to delivery.',
      icon: Search,
    },
    {
      title: 'Guaranteed Timely Delivery',
      desc: 'Express 24-hour turnaround commitments so your essential clothes are never delayed.',
      icon: Clock,
    },
    {
      title: '100% Hygienic & Sanitized',
      desc: 'Every load is treated with antimicrobial disinfectants and packaged in dust-proof recyclable covers.',
      icon: Sparkles,
    },
  ];

  const testimonials = [
    {
      name: 'Aditi Deshpande',
      role: 'Software Architect, Bengaluru',
      initials: 'AD',
      rating: 5,
      comment:
        'FreshFold has been a lifesaver for my weekdays! Their pickup guy was prompt, my silk shirts were perfectly steam-pressed on hangers, and the tracking showed every step clearly.',
      serviceUsed: 'Washing + Ironing',
    },
    {
      name: 'Vikram Sengupta',
      role: 'Startup Founder',
      initials: 'VS',
      rating: 5,
      comment:
        'I gave them two expensive blazers for dry cleaning. Zero chemical odor, crisp finish, and delivered right on time. Outstanding quality at very reasonable college-budget rates!',
      serviceUsed: 'Dry Cleaning',
    },
    {
      name: 'Sneha & Rahul Roy',
      role: 'Working Couple',
      initials: 'SR',
      rating: 5,
      comment:
        'The instant price calculator gives exact estimates before booking. No hidden charges and pay-on-delivery made us totally trust FreshFold. Truly 5 stars!',
      serviceUsed: 'Premium Laundry Package',
    },
  ];

  return (
    <div className="space-y-20 lg:space-y-28">
      {/* 1. HERO SECTION */}
      <Hero />

      {/* 2. HOW IT WORKS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase font-bold tracking-widest text-blue-600 block mb-2">
            Simple 4-Step Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            How FreshFold Works
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3">
            Getting your laundry washed, ironed, and delivered has never been this effortless.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative bg-white rounded-3xl p-7 border border-slate-200/80 shadow-sm hover:shadow-lg transition-all duration-300 group"
              >
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`w-14 h-14 rounded-2xl border flex items-center justify-center transition-transform group-hover:scale-110 ${item.color}`}
                  >
                    <Icon className="w-7 h-7" />
                  </div>
                  <span className="text-3xl font-black text-slate-200 group-hover:text-blue-200 transition-colors">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. POPULAR SERVICES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-blue-600 block mb-2">
              Our Professional Services
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Fabric Care Tailored For You
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-xl">
              From everyday t-shirts to delicate wedding silks, our certified laundry experts treat every garment with maximum care.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700 group"
          >
            <span>View All Services & Pricing</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.slice(0, 3).map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onEstimate={scrollToEstimator}
            />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 transition shadow-sm"
          >
            <span>Explore All 5 Specialized Laundry Packages</span>
            <ArrowRight className="w-4 h-4 text-blue-600" />
          </Link>
        </div>
      </section>

      {/* 4. LAUNDRY PRICE ESTIMATOR SECTION */}
      <section ref={estimatorRef} id="estimator" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs uppercase font-bold tracking-widest text-blue-600 block mb-2">
            Cost Calculator
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Estimate Your Laundry Cost
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            No guessing or surprise bills. Calculate the exact estimated price for your laundry load in seconds.
          </p>
        </div>

        <PriceEstimator />
      </section>

      {/* 5. WHY CHOOSE FRESHFOLD */}
      <section className="bg-slate-900 text-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase font-bold tracking-widest text-sky-400 block mb-2">
              The FreshFold Advantage
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Why Customers Love FreshFold
            </h2>
            <p className="text-sm sm:text-base text-slate-400 mt-3">
              We combine cutting-edge laundry tech with white-glove doorstep delivery to redefine convenience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-slate-800/80 rounded-3xl p-7 border border-slate-700/80 hover:border-sky-500/50 hover:bg-slate-800 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-400/20 text-sky-400 flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CUSTOMER REVIEWS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase font-bold tracking-widest text-blue-600 block mb-2">
            Social Proof
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Loved By Over 2,500+ Homes
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Here is what our regular subscribers say about FreshFold's fabric care and punctual deliveries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Rating stars */}
                <div className="flex items-center gap-1 mb-4 text-amber-400">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <Quote className="w-8 h-8 text-blue-100 mb-3" />
                <p className="text-sm text-slate-700 leading-relaxed italic mb-6">
                  "{t.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-sky-400 text-white font-bold text-xs flex items-center justify-center">
                    {t.initials}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{t.name}</h4>
                    <span className="text-[11px] text-slate-500 block">{t.role}</span>
                  </div>
                </div>
                <span className="text-[10px] font-semibold bg-blue-50 text-blue-700 px-2 py-0.5 rounded">
                  {t.serviceUsed}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. BOTTOM CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="relative rounded-3xl bg-gradient-to-r from-blue-600 via-blue-700 to-slate-900 p-8 sm:p-14 text-white shadow-2xl overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-80 h-80 bg-sky-400/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-sky-200 text-xs font-bold tracking-wide backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5" /> Book in 60 Seconds
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Ready For Sparkling Clean Clothes?
            </h2>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              Schedule your first laundry pickup today. Pay upon delivery with zero hassle and 100% satisfaction guarantee.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center gap-3">
              <Link
                href="/booking"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-bold text-blue-900 bg-white hover:bg-blue-50 active:scale-95 shadow-lg transition"
              >
                <CalendarCheck className="w-5 h-5 text-blue-600" />
                <span>Book a Pickup Now</span>
              </Link>

              <Link
                href="/tracking"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-base font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 transition"
              >
                <Search className="w-5 h-5" />
                <span>Track Existing Order</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
