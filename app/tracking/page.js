'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import OrderTimeline from '@/components/OrderTimeline';
import { findBooking, getBookings } from '@/lib/storage';
import { Search, Package, AlertCircle, ArrowRight, Info, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

function TrackingContent() {
  const searchParams = useSearchParams();
  const urlId = searchParams.get('id') || '';
  const urlMobile = searchParams.get('mobile') || '';

  const [bookingId, setBookingId] = useState(urlId);
  const [mobile, setMobile] = useState(urlMobile);
  const [searchedBooking, setSearchedBooking] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [searchedQuery, setSearchedQuery] = useState('');
  const [inputError, setInputError] = useState('');
  const [sampleList, setSampleList] = useState([]);
  const [mounted, setMounted] = useState(false);

  // Active search reference for real-time storage event updates
  const activeSearchRef = useRef({ id: '', mobile: '' });
  const detailsRef = useRef(null);

  // Smooth scroll to tracking details upon successful order lookup
  useEffect(() => {
    if (searchedBooking && detailsRef.current) {
      const frameId = requestAnimationFrame(() => {
        detailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      return () => cancelAnimationFrame(frameId);
    }
  }, [searchedBooking]);

  // Initial client-side mount & URL search
  useEffect(() => {
    setMounted(true);
    const all = getBookings();
    setSampleList(all.slice(0, 4));

    if (urlId || urlMobile) {
      setBookingId(urlId);
      setMobile(urlMobile);
      executeSearch(urlId, urlMobile);
    }
  }, [urlId, urlMobile]);

  // Real-time synchronization when Admin updates status in another tab
  useEffect(() => {
    const handleStorageChange = () => {
      const updatedAll = getBookings();
      setSampleList(updatedAll.slice(0, 4));

      const { id: currentId, mobile: currentMobile } = activeSearchRef.current;
      if (currentId || currentMobile) {
        const refreshed = findBooking(currentId, currentMobile);
        if (refreshed) {
          setSearchedBooking(refreshed);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const executeSearch = (idVal, mobVal) => {
    setInputError('');
    const cleanId = (idVal || '').trim();
    const cleanMob = (mobVal || '').trim();

    if (!cleanId && !cleanMob) {
      setInputError('Please enter a Booking ID (e.g. FF-804125) or your registered 10-digit mobile number.');
      setHasSearched(false);
      setSearchedBooking(null);
      return;
    }

    setSearchedQuery(cleanId || cleanMob);
    activeSearchRef.current = { id: cleanId, mobile: cleanMob };

    const result = findBooking(cleanId, cleanMob);
    setSearchedBooking(result);
    setHasSearched(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executeSearch(bookingId, mobile);
  };

  const handleSampleClick = (sample) => {
    setInputError('');
    setBookingId(sample.id);
    setMobile(sample.mobile || '');
    executeSearch(sample.id, sample.mobile || '');
  };

  const handleIdChange = (e) => {
    setBookingId(e.target.value);
    if (inputError) setInputError('');
  };

  const handleMobileChange = (e) => {
    setMobile(e.target.value);
    if (inputError) setInputError('');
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

        <form onSubmit={handleSubmit} className="pt-6 space-y-5" noValidate>
          {/* Validation Alert */}
          {inputError && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm font-medium flex items-center gap-2 animate-in fade-in duration-150">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{inputError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="track-bookingId" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Booking ID
              </label>
              <input
                type="text"
                id="track-bookingId"
                value={bookingId}
                onChange={handleIdChange}
                placeholder="e.g. FF-804125"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 font-mono text-sm uppercase tracking-wide focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-600 transition"
              />
              <span className="text-[11px] text-slate-400 mt-1 block">
                Format: FF-XXXXXX (or enter 6-digit number)
              </span>
            </div>

            <div>
              <label htmlFor="track-mobile" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Registered Mobile Number
              </label>
              <input
                type="tel"
                id="track-mobile"
                maxLength="13"
                value={mobile}
                onChange={handleMobileChange}
                placeholder="e.g. 9876543210"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-600 transition"
              />
              <span className="text-[11px] text-slate-400 mt-1 block">
                10-digit number used during booking
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <div className="text-xs text-slate-500 flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-blue-500 shrink-0" />
              <span>Enter either Booking ID or Mobile (or both)</span>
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
        {mounted && sampleList.length > 0 && (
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
                  <span className="text-[10px] text-slate-500">({(s.status || '').split(' ')[0]})</span>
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
            <div ref={detailsRef} className="scroll-mt-24">
              <OrderTimeline booking={searchedBooking} />
            </div>
          ) : (
            <div className="max-w-2xl mx-auto bg-white rounded-3xl p-8 sm:p-10 text-center border border-slate-200 shadow-sm">
              <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-500 mx-auto flex items-center justify-center mb-4">
                <AlertCircle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-2">No Matching Order Found</h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto mb-6">
                We couldn&apos;t find any booking matching{' '}
                <span className="font-bold text-slate-900 font-mono">&ldquo;{searchedQuery}&rdquo;</span>. Please verify that the Booking ID was typed correctly or try searching with your 10-digit mobile number.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    if (sampleList[0]) handleSampleClick(sampleList[0]);
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                  <span>Try Sample Order ({sampleList[0]?.id || 'FF-804125'})</span>
                </button>

                <Link
                  href="/booking"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md transition"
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
            <div className="max-w-3xl mx-auto bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm text-slate-500 text-sm">
              <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <span>Loading order tracking...</span>
            </div>
          }
        >
          <TrackingContent />
        </Suspense>
      </div>
    </div>
  );
}
