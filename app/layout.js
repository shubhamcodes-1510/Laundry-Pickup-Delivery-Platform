import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'FreshFold – Laundry Pickup & Delivery | Freshness Delivered',
  description:
    'Book laundry pickup online, enjoy professional cleaning, and get crisp fresh clothes delivered to your doorstep. Transparent pricing, express turnaround, and live order tracking.',
  keywords: 'laundry service, dry cleaning, ironing, pickup delivery laundry, freshfold, Bangalore laundry',
  authors: [{ name: 'FreshFold Team' }],
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-slate-50 text-slate-900 antialiased min-h-screen flex flex-col selection:bg-blue-600 selection:text-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
