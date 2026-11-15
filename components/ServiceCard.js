import Link from 'next/link';
import { Waves, Sparkles, Shirt, ShieldCheck, Crown, Check, ArrowRight, Clock } from 'lucide-react';

const ICON_MAP = {
  Waves: Waves,
  Sparkles: Sparkles,
  Shirt: Shirt,
  ShieldCheck: ShieldCheck,
  Crown: Crown,
};

export default function ServiceCard({ service, onEstimate }) {
  const IconComponent = ICON_MAP[service.icon] || Sparkles;

  return (
    <div
      id={service.id}
      className={`relative flex flex-col justify-between bg-white rounded-3xl p-7 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border ${
        service.popular
          ? 'border-blue-500 shadow-lg shadow-blue-500/10 ring-2 ring-blue-500/20'
          : 'border-slate-200/90 shadow-sm'
      }`}
    >
      {/* Popular / Special Badge */}
      {service.badge && (
        <div className="absolute -top-3.5 left-7">
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm ${
              service.popular
                ? 'bg-blue-600 text-white'
                : 'bg-slate-900 text-sky-300'
            }`}
          >
            {service.badge}
          </span>
        </div>
      )}

      <div>
        {/* Header: Icon + Pricing */}
        <div className="flex items-start justify-between gap-4 mb-5 pt-2">
          <div
            className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
              service.popular
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30'
                : 'bg-blue-50 text-blue-600 border border-blue-100'
            }`}
          >
            <IconComponent className="w-7 h-7" />
          </div>

          <div className="text-right">
            <div className="flex items-baseline justify-end gap-1">
              <span className="text-3xl font-black text-slate-900">₹{service.rate}</span>
              <span className="text-sm font-semibold text-slate-500">/{service.unit}</span>
            </div>
            <div className="flex items-center justify-end gap-1 text-xs text-slate-500 mt-1">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>{service.turnaround}</span>
            </div>
          </div>
        </div>

        {/* Title & Description */}
        <h3 className="text-xl font-bold text-slate-900 mb-1">{service.name}</h3>
        <p className="text-xs font-medium text-blue-600 mb-3">{service.tagline}</p>
        <p className="text-sm text-slate-600 mb-6 leading-relaxed">
          {service.description}
        </p>

        {/* Feature List */}
        <div className="space-y-2.5 pt-4 border-t border-slate-100 mb-6">
          <span className="text-xs font-bold text-slate-900 uppercase tracking-wider block">
            What's Included:
          </span>
          {service.features.map((feature, idx) => (
            <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-600">
              <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-3 h-3 stroke-[3]" />
              </div>
              <span className="leading-snug">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-4 border-t border-slate-100 flex flex-col gap-2.5">
        <Link
          href={`/booking?service=${service.id}`}
          className={`w-full py-3 px-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all ${
            service.popular
              ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/25'
              : 'bg-slate-900 hover:bg-slate-800 text-white'
          }`}
        >
          <span>Book This Service</span>
          <ArrowRight className="w-4 h-4" />
        </Link>

        {onEstimate && (
          <button
            type="button"
            onClick={() => onEstimate(service.id)}
            className="w-full py-2 px-3 text-xs font-semibold text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          >
            Calculate Estimated Cost
          </button>
        )}
      </div>
    </div>
  );
}
