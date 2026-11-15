'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import OrderTimeline from '@/components/OrderTimeline';
import { findBooking, getBookings } from '@/lib/storage';
import { Search, Package, AlertCircle, Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

function TrackingContent() {
  const searchParams = useSearchParams();
  const initialId = searchParams.get('id') || '';
  const initialMobile = searchParams.get('mobile') || '';

  const [bookingId, setBookingId] = useState(initialId);
  const [mobile, setMobile] = useState(initialMobile);
  const [searchedBooking, setSearchedBooking] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [sampleList, setSampleList] = useState([]);

  useEffect(() => {
    // Load sample bookings for demonstration chips
    const all = getBookings();
    setSampleList(all.slice(0, 4));

    if (initialId || initialMobile) {
      handleSearchWithValues(initialId, initialMobile);
    }

    // Live update when admin updates status in another tab
    const handleStorageChange = () => {
      const updatedAll = getBookings();
      setSampleList(updatedAll.slice(0, 4));
      if (bookingId || mobile) {
        const refreshed = findBooking(bookingId, mobile);
        if (refreshed) {
          setSearchedBooking(refreshed);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [initialId, initialMobile, bookingId, mobile]);

  const handleSearchWithValues = (idVal, mobVal) => {
    setHasSearched(true);
    const result = findBooking(idVal, mobVal);
    setSearchedBooking(result);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!bookingId.trim() && !mobile.trim()) return;
    handleSearchWithValues(bookingId, mobile);
  };

  const handleSampleClick = (sample) => {
    setBookingId(sample.id);
    setMobile(sample.mobile);
    handleSearchWithValues(sample.id, sample.mobile);
  };

  return (
    <div className="space-y-12">
      {/* Search Box Card */}
      <div className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-200">
        <div className="flex items-center gap-3 pb-6 border-b border-slate-100">
          <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/25">
            <Search className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Track Your Laundry Order
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Enter your Booking ID or registered 10-digit mobile number
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="pt-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="track-bookingId" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Booking ID
              </label>
              <input
                type="text"
                id="track-bookingId"
                value={bookingId}
                onChange={(e) => setBookingId(e.target.value)}
                placeholder="e.g. FF-804125"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 font-mono text-sm uppercase tracking-wide focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-600"
              />
            </div>

            <div>
              <label htmlFor="track-mobile" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Registered Mobile Number
              </label>
              <input
                type="tel"
                id="track-mobile"
                maxLength="10"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="e.g. 9876543210"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-600"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <div className="text-xs text-slate-600">
              * Enter either Booking ID or Mobile (or both)
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 active:scale-95 shadow-md shadow-blue-600/25 transition"
            >
              <Search className="w-4 h-4" />
              <span>Track Order</span>
            </button>
          </div>
        </form>

        {/* Quick Demo Pre-fill Chips */}
        {sampleList.length > 0 && (
          <div className="mt-8 pt-6 border-t border-slate-100">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600 block mb-2.5">
              💡 Quick Demo Samples (Click to Test):
            </span>
            <div className="flex flex-wrap gap-2">
              {sampleList.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleSampleClick(s)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-blue-50 hover:text-blue-600 border border-slate-200 text-xs font-semibold text-slate-700 transition"
                >
                  <span className="font-mono">{s.id}</span>
                  <span className="text-[10px] text-slate-600">({s.status.split(' ')[0]})</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* RESULT SECTION */}
      {hasSearched && (
        <div className="animate-in fade-in duration-300">
          {searchedBooking ? (
            <OrderTimeline booking={searchedBooking} />
          ) : (
            <div className="max-w-2xl mx-auto bg-white rounded-3xl p-10 text-center border border-slate-200 shadow-sm">
              <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-500 mx-auto flex items-center justify-center mb-4">
                <AlertCircle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-2">Order Not Found</h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto mb-6">
                We couldn't find any booking matching{' '}
                <span className="font-bold text-slate-700">{bookingId || mobile}</span> in our local database. Please double check the ID or contact support.
              </p>

              <div className="flex items-center justify-center gap-3">
                <Link
                  href="/booking"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md"
                >
                  <span>Book a New Pickup</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function TrackingPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase font-bold tracking-widest text-blue-600 block mb-2">
            Real-Time Stage Updates
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Order Status Tracking
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-3">
            Track your laundry journey from doorstep pickup and wash cycle to final delivery.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="text-center py-20 text-slate-500 text-sm">
              Loading tracker...
            </div>
          }
        >
          <TrackingContent />
        </Suspense>
      </div>
    </div>
  );
}
