import Link from 'next/link';
import { CalendarCheck, Search, Sparkles, Clock, ShieldCheck, CheckCircle2, ArrowRight, Truck } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/70 via-white to-slate-50 pt-12 pb-20 lg:pt-20 lg:pb-28">
      {/* Decorative background blurs */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-sky-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-blue-200/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 border border-blue-200 text-blue-700 text-xs sm:text-sm font-semibold tracking-wide">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span>Smart On-Demand Laundry Service</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12]">
              Laundry Day? <br />
              <span className="bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700 bg-clip-text text-transparent">
                Leave It To Us!
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Book your laundry pickup online, enjoy professional cleaning, and get crisp, fresh clothes delivered directly to your doorstep with real-time status tracking.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                href="/booking"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-base font-bold text-white bg-blue-600 hover:bg-blue-700 active:scale-[0.98] shadow-lg shadow-blue-600/30 transition-all duration-200 group"
              >
                <CalendarCheck className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>Book a Pickup</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/tracking"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-base font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 hover:border-slate-400 active:scale-[0.98] shadow-sm transition-all duration-200"
              >
                <Search className="w-5 h-5 text-blue-600" />
                <span>Track Your Order</span>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="pt-6 border-t border-slate-200/80 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0">
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-2xl font-black text-slate-900">₹60<span className="text-sm font-semibold text-slate-500">/kg</span></span>
                <span className="text-xs text-slate-600 mt-0.5">Starting price</span>
              </div>
              <div className="flex flex-col items-center lg:items-start border-x border-slate-200 px-4">
                <span className="text-2xl font-black text-slate-900">24h</span>
                <span className="text-xs text-slate-600 mt-0.5">Express delivery</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-2xl font-black text-slate-900">4.9 ★</span>
                <span className="text-xs text-slate-600 mt-0.5">Top-rated service</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Showcase Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Card */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl shadow-blue-900/10 border border-slate-200/80 relative">
                {/* Header inside card */}
                <div className="flex items-center justify-between pb-5 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
                      <Truck className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-sm font-bold text-slate-900">Doorstep Pickup</h2>
                      <p className="text-xs text-slate-500">Today, Slot: 12 PM – 3 PM</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-100 text-emerald-700">
                    Active Driver
                  </span>
                </div>

                {/* Simulated Order Items */}
                <div className="py-5 space-y-3.5">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">
                        W+I
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-800">Washing + Ironing</div>
                        <div className="text-xs text-slate-500">4 kg • Formal & Casuals</div>
                      </div>
                    </div>
                    <div className="text-sm font-bold text-slate-900">₹360</div>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center font-bold text-xs">
                        DC
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-800">Dry Cleaning</div>
                        <div className="text-xs text-slate-500">2 Items • Blazers & Sarees</div>
                      </div>
                    </div>
                    <div className="text-sm font-bold text-slate-900">₹240</div>
                  </div>
                </div>

                {/* Progress bar visual */}
                <div className="pt-2 pb-4">
                  <div className="flex justify-between text-xs font-semibold text-slate-600 mb-2">
                    <span className="flex items-center gap-1 text-blue-600">
                      <Sparkles className="w-3.5 h-3.5" /> Washing / Processing
                    </span>
                    <span>Step 3 of 5</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-600 to-sky-400 h-2.5 rounded-full w-3/5 animate-pulse" />
                  </div>
                </div>

                {/* Bottom details */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-slate-600">
                    <Clock className="w-4 h-4 text-blue-500" />
                    <span>Est. Delivery: Tomorrow 5 PM</span>
                  </div>
                  <div className="font-bold text-slate-900">
                    Total: <span className="text-blue-600 text-sm">₹600</span>
                  </div>
                </div>
              </div>

              {/* Floating Testimonial/Badge */}
              <div className="absolute -bottom-5 -left-4 sm:-left-6 bg-white rounded-2xl p-4 shadow-xl border border-slate-200/90 flex items-center gap-3 max-w-xs">
                <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">100% Quality Guaranteed</div>
                  <div className="text-[11px] text-slate-500">Antiseptic wash & steam press</div>
                </div>
              </div>

              {/* Floating Top Badge */}
              <div className="absolute -top-4 -right-3 sm:-right-4 bg-slate-900 text-white rounded-2xl px-4 py-2.5 shadow-xl flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sky-400" />
                <span className="text-xs font-semibold">Zero Contact Pickup</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
