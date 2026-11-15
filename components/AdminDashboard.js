'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  getBookings,
  updateBookingStatus,
  deleteBooking,
  resetToSampleBookings,
  setAdminAuthenticated
} from '@/lib/storage';
import { ORDER_STATUSES, STATUS_COLORS } from '@/lib/pricing';
import { formatDate, formatCurrency } from '@/lib/bookingUtils';
import {
  Package,
  Clock,
  RotateCcw,
  CheckCircle2,
  IndianRupee,
  Search,
  Filter,
  Trash2,
  FileText,
  ExternalLink,
  LogOut,
  RefreshCw,
  Sparkles,
  AlertTriangle
} from 'lucide-react';

export default function AdminDashboard() {
  const router = useRouter();
  const [bookings, setBookings] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  // Safe client-side loading to prevent hydration mismatch
  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = () => {
    const list = getBookings();
    setBookings(list);
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  const handleStatusChange = (bookingId, newStatus) => {
    const success = updateBookingStatus(bookingId, newStatus);
    if (success) {
      loadBookings();
      showToast(`Status updated to "${newStatus}" for ${bookingId}`);
    }
  };

  const confirmDelete = () => {
    if (!deleteTargetId) return;
    deleteBooking(deleteTargetId);
    setDeleteTargetId(null);
    loadBookings();
    showToast(`Order ${deleteTargetId} removed successfully`);
  };

  const handleResetData = () => {
    if (confirm('Reset orders to initial demo sample bookings?')) {
      resetToSampleBookings();
      loadBookings();
      showToast('Reset to demo sample bookings');
    }
  };

  const handleLogout = () => {
    setAdminAuthenticated(false);
    router.push('/admin/login');
  };

  // KPI Calculations
  const totalBookingsCount = bookings.length;
  const pendingOrdersCount = bookings.filter(
    (b) => b.status === 'Booking Confirmed' || b.status === 'Laundry Picked Up'
  ).length;
  const processingCount = bookings.filter((b) => b.status === 'Washing / Processing').length;
  const completedDeliveriesCount = bookings.filter((b) => b.status === 'Delivered').length;
  const totalEstimatedRevenue = bookings.reduce(
    (acc, curr) => acc + (parseFloat(curr.totalAmount) || 0),
    0
  );

  // Filtered List
  const filteredBookings = bookings.filter((b) => {
    const matchSearch =
      b.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.mobile.includes(searchTerm);

    const matchStatus = statusFilter === 'ALL' || b.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-8">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2.5 text-sm animate-in fade-in slide-in-from-bottom duration-200">
          <Sparkles className="w-4 h-4 text-sky-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Banner & Quick Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-200 gap-4">
        <div>
          <span className="text-xs uppercase font-bold tracking-wider text-blue-600">
            Administrative Management Portal
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            FreshFold Operations Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Monitor orders, update live delivery statuses, and manage customer pickups
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleResetData}
            title="Reset to default demo data"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 transition"
          >
            <RefreshCw className="w-3.5 h-3.5 text-slate-500" />
            <span>Reset Demo Data</span>
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Total Bookings */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500">Total Bookings</div>
            <div className="text-2xl font-black text-slate-900">{totalBookingsCount}</div>
          </div>
        </div>

        {/* Pending Orders */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500">Pending Orders</div>
            <div className="text-2xl font-black text-amber-600">{pendingOrdersCount}</div>
          </div>
        </div>

        {/* Orders In Processing */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
            <RotateCcw className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500">In Processing</div>
            <div className="text-2xl font-black text-purple-600">{processingCount}</div>
          </div>
        </div>

        {/* Completed Deliveries */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500">Completed</div>
            <div className="text-2xl font-black text-emerald-600">{completedDeliveriesCount}</div>
          </div>
        </div>

        {/* Total Estimated Revenue */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
            <IndianRupee className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500">Est. Revenue</div>
            <div className="text-2xl font-black text-slate-900">
              {formatCurrency(totalEstimatedRevenue)}
            </div>
          </div>
        </div>
      </div>

      {/* Orders Filter & Search Controls */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by Booking ID, customer name, or mobile..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-600"
          />
        </div>

        {/* Status Filter */}
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          <span className="text-xs font-bold text-slate-600 uppercase">Status:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-600"
          >
            <option value="ALL">All Statuses ({totalBookingsCount})</option>
            {ORDER_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Orders Management Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 text-xs font-bold uppercase tracking-wider">
                <th className="py-3.5 px-4">Booking ID</th>
                <th className="py-3.5 px-4">Customer Details</th>
                <th className="py-3.5 px-4">Service & Qty</th>
                <th className="py-3.5 px-4">Est. Amount</th>
                <th className="py-3.5 px-4">Pickup Date</th>
                <th className="py-3.5 px-4">Status & Update</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredBookings.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-12 text-slate-400">
                    <Package className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                    <p className="text-sm font-semibold">No bookings found</p>
                    <p className="text-xs text-slate-400 mt-1">
                      {searchTerm || statusFilter !== 'ALL'
                        ? 'Try clearing your search query or status filter.'
                        : 'Bookings created by customers will appear here.'}
                    </p>
                  </td>
                </tr>
              ) : (
                filteredBookings.map((b) => {
                  const statusStyle = STATUS_COLORS[b.status] || STATUS_COLORS['Booking Confirmed'];
                  return (
                    <tr key={b.id} className="hover:bg-slate-50/70 transition-colors">
                      {/* Booking ID */}
                      <td className="py-4 px-4 font-mono font-bold text-blue-600 whitespace-nowrap">
                        <Link
                          href={`/tracking?id=${b.id}`}
                          className="hover:underline flex items-center gap-1"
                          title="Track this order"
                        >
                          <span>{b.id}</span>
                          <ExternalLink className="w-3 h-3 text-slate-400" />
                        </Link>
                      </td>

                      {/* Customer Info */}
                      <td className="py-4 px-4">
                        <div className="font-bold text-slate-900">{b.customerName}</div>
                        <div className="text-xs text-slate-500">+91 {b.mobile}</div>
                        <div className="text-[11px] text-slate-400 truncate max-w-[180px]">
                          {b.city} • {b.pincode}
                        </div>
                      </td>

                      {/* Service & Qty */}
                      <td className="py-4 px-4 whitespace-nowrap">
                        <div className="font-semibold text-slate-800">{b.serviceName}</div>
                        <div className="text-xs text-slate-500">
                          {b.quantity} {b.unit} (@ ₹{b.rate})
                        </div>
                      </td>

                      {/* Amount */}
                      <td className="py-4 px-4 whitespace-nowrap">
                        <div className="font-bold text-slate-900">
                          {formatCurrency(b.totalAmount)}
                        </div>
                        <div className="text-[11px] text-slate-500">{b.paymentStatus || 'Pending'}</div>
                      </td>

                      {/* Pickup Date & Slot */}
                      <td className="py-4 px-4 whitespace-nowrap">
                        <div className="font-medium text-slate-800">{formatDate(b.pickupDate)}</div>
                        <div className="text-xs text-slate-500">{b.timeSlot}</div>
                      </td>

                      {/* Status Dropdown */}
                      <td className="py-4 px-4">
                        <select
                          value={b.status}
                          onChange={(e) => handleStatusChange(b.id, e.target.value)}
                          className={`text-xs font-bold py-1.5 px-2.5 rounded-lg border cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-200 transition ${statusStyle.bg} ${statusStyle.text} ${statusStyle.border}`}
                        >
                          {ORDER_STATUSES.map((st) => (
                            <option key={st} value={st} className="bg-white text-slate-900">
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-4 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/invoice?id=${b.id}`}
                            title="View / Print Invoice"
                            className="p-2 rounded-lg text-slate-600 hover:text-blue-600 hover:bg-blue-50 transition"
                          >
                            <FileText className="w-4 h-4" />
                          </Link>

                          <button
                            type="button"
                            onClick={() => setDeleteTargetId(b.id)}
                            title="Delete Booking"
                            className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteTargetId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-100 text-center">
            <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 mx-auto flex items-center justify-center mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1">Delete Booking?</h3>
            <p className="text-xs text-slate-500 mb-6">
              Are you sure you want to delete order <span className="font-mono font-bold text-slate-800">{deleteTargetId}</span>? This action cannot be undone.
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setDeleteTargetId(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 shadow-md transition"
              >
                Delete Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
