import Link from 'next/link';
import { Sparkles, Phone, Mail, MapPin, Clock, Heart, Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-sky-400 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                Fresh<span className="text-sky-400">Fold</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Laundry Made Easy. Freshness Delivered. We provide doorstep pickup, commercial-grade fabric care, eco-friendly detergents, and rapid doorstep delivery for busy individuals and households.
            </p>
            <div className="pt-2 flex items-center gap-3 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800 text-sky-400 font-medium">
                <Shield className="w-3.5 h-3.5" /> 100% Fabric Safe
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800 text-emerald-400 font-medium">
                ⚡ 24h Turnaround
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-sky-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-sky-400 transition-colors">
                  All Services
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-sky-400 transition-colors">
                  Pricing Plans
                </Link>
              </li>
              <li>
                <Link href="/booking" className="hover:text-sky-400 transition-colors">
                  Schedule Pickup
                </Link>
              </li>
              <li>
                <Link href="/tracking" className="hover:text-sky-400 transition-colors">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-sky-400/80 hover:text-sky-300 transition-colors flex items-center gap-1">
                  <span>Admin Portal</span>
                  <span className="text-[10px] bg-slate-800 px-1.5 py-0.5 rounded">Demo</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider">Our Services</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/services#washing" className="hover:text-sky-400 transition-colors">
                  Regular Washing (₹60/kg)
                </Link>
              </li>
              <li>
                <Link href="/services#wash-iron" className="hover:text-sky-400 transition-colors">
                  Washing + Ironing (₹90/kg)
                </Link>
              </li>
              <li>
                <Link href="/services#ironing" className="hover:text-sky-400 transition-colors">
                  Ironing Only (₹10/item)
                </Link>
              </li>
              <li>
                <Link href="/services#dry-clean" className="hover:text-sky-400 transition-colors">
                  Dry Cleaning (₹120/item)
                </Link>
              </li>
              <li>
                <Link href="/services#premium" className="hover:text-sky-400 transition-colors">
                  Premium Package (₹149/kg)
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider">Contact & Hub</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                <span>Indiranagar Central Hub, Bengaluru, KA 560038</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <span>support@freshfold.in</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Mon – Sun: 7:00 AM – 10:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} FreshFold Platform. Built for College Academic Demonstration.</p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>for seamless laundry pickup & delivery</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
