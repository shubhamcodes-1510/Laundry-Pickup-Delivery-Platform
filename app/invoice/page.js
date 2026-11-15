'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import InvoiceView from '@/components/InvoiceView';
import { getBookingById, getBookings } from '@/lib/storage';

function InvoiceContent() {
  const searchParams = useSearchParams();
  const idParam = searchParams.get('id');
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (idParam) {
      const match = getBookingById(idParam);
      setBooking(match);
    } else {
      // Default to the most recent booking if available
      const all = getBookings();
      if (all && all.length > 0) {
        setBooking(all[0]);
      }
    }
    setLoading(false);
  }, [idParam]);

  if (loading) {
    return (
      <div className="text-center py-24 text-slate-500 text-sm">
        Generating invoice...
      </div>
    );
  }

  return <InvoiceView booking={booking} />;
}

export default function InvoicePage() {
  return (
    <div className="py-6 sm:py-10">
      <Suspense
        fallback={
          <div className="text-center py-24 text-slate-500 text-sm">
            Loading invoice details...
          </div>
        }
      >
        <InvoiceContent />
      </Suspense>
    </div>
  );
}
