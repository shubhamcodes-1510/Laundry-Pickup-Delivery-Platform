# FreshFold – Laundry Pickup & Delivery Platform

> "Laundry Made Easy. Freshness Delivered."

FreshFold is a full-stack, responsive, and modern on-demand laundry pickup and delivery web application built using **Next.js (App Router)**, **JavaScript**, **Tailwind CSS**, and **Lucide React**.

Built as a college demonstration project, FreshFold showcases commercial-grade UI/UX design, real-world utility, local state persistence via `localStorage`, zero paid external dependencies, and seamless deployment on Vercel.

---

## 🚀 Key Features

### 1. Modern Commercial Brand Experience
- Clean, aesthetic color palette:
  - **Primary**: `#2563EB` (Royal Blue)
  - **Secondary**: `#0F172A` (Navy/Slate)
  - **Background**: `#F8FAFC` (Off-white)
  - **Accent**: `#38BDF8` (Sky Blue)
- Fully responsive design tested across mobile, tablet, and widescreen desktop layouts.
- Dynamic interactive hero section, trust badges, customer reviews, and clear 4-step workflow.

### 2. Dedicated Services & Centralized Pricing
- Pricing is managed in a single central configuration file (`lib/pricing.js`):
  - **Regular Washing**: ₹60/kg (Turnaround: 24h)
  - **Washing + Ironing**: ₹90/kg (Turnaround: 24-48h)
  - **Ironing Only**: ₹10/item (Turnaround: 24h)
  - **Dry Cleaning**: ₹120/item (Turnaround: 48-72h)
  - **Premium Laundry Package**: ₹149/kg (Turnaround: 24h Priority)

### 3. Real-Time Laundry Price Estimator
- Instant interactive cost calculator:
  - Select any service.
  - Increment/decrement or type approximate weight/quantity.
  - Automatically updates estimated totals (`Quantity × Rate`).
  - Pre-fills booking parameters upon clicking **"Proceed to Booking"**.
  - Enforces minimum quantities and warns about inspection adjustments.

### 4. Complete Booking System
- Input fields with robust validation:
  - Customer Full Name
  - 10-digit Indian Mobile Number (`^[6-9]\d{9}$`)
  - Email Address
  - Complete Street Address, City, 6-digit Indian PIN Code
  - Laundry Service selector & load quantity
  - Pickup Date (prevents booking dates in the past)
  - 4 Standard Pickup Time Slots:
    - 9 AM – 12 PM
    - 12 PM – 3 PM
    - 3 PM – 6 PM
    - 6 PM – 9 PM
  - Special Instructions (optional)
- Pre-submission **Booking Summary Modal** for user verification.
- Generates a unique tracking ID (`FF-XXXXXX`) and tax invoice reference.
- Saves orders to `localStorage` immediately.
- Confirmation screen with direct links to view invoice, track order, and print confirmation.
- Payment method: **Cash on Delivery / Pay on Delivery (Demo)**.

### 5. Order Tracking System (`/tracking`)
- Search by **Booking ID** and/or **Registered Mobile Number**.
- Visual 5-stage progress timeline:
  1. `Booking Confirmed`
  2. `Laundry Picked Up`
  3. `Washing / Processing`
  4. `Ready for Delivery`
  5. `Delivered`
- Color-coded status indicators with animated pulses.
- Direct demo test chips to immediately inspect sample active orders.

### 6. Admin Operations Dashboard (`/admin`)
- Demonstration authentication gate (`/admin/login`).
- **Real-Time KPI Cards**:
  - Total Bookings
  - Pending Orders
  - In Processing
  - Completed Deliveries
  - Total Estimated Revenue
- **Orders Management Table**:
  - Search by Booking ID, customer name, or phone.
  - Filter orders by status.
  - Change order status via an interactive dropdown; **instantly updates `localStorage` and reflects on the customer's live tracking page!**
  - View invoices directly.
  - Delete demo bookings with a confirmation modal.
  - **Reset Demo Data** button to quickly restore sample bookings during classroom presentations.

### 7. Tax Invoice Generation & Printing (`/invoice`)
- Professional computer-generated invoice for any booking ID.
- Includes FreshFold branding, invoice ID, booking reference, customer address, line-item rate, quantity, and GST-inclusive totals.
- Clean browser print styling (`@media print`) allowing one-click export to PDF or physical printer.

---

## 🛠️ Technology Stack

| Technology | Purpose |
| :--- | :--- |
| **Next.js (App Router)** | Modern React framework with file-based routing |
| **JavaScript (ES6+)** | Pure JavaScript without TypeScript complexity |
| **React 19** | Modern UI component rendering |
| **Tailwind CSS** | Clean utility-first responsive styling |
| **Lucide React** | Lightweight, modern icon set |
| **LocalStorage** | Client-side database for persistence across sessions |

---

## 🔐 Demo Admin Credentials

For evaluation and classroom presentation, sign in with:

- **Login URL**: `/admin/login`
- **Username**: `admin`
- **Password**: `admin123`

*(A one-click "Auto-fill" button is also provided on the login screen for quick access).*

---

## 📂 Project Structure

```
├── app/
│   ├── layout.js          # Root layout with Navbar and Footer
│   ├── page.js            # Homepage (Hero, Steps, Services, Estimator, Reviews)
│   ├── globals.css        # Tailwind directives and print styles
│   ├── services/
│   │   └── page.js        # Detailed services catalog & FAQs
│   ├── pricing/
│   │   └── page.js        # Pricing plans & comparison table
│   ├── booking/
│   │   └── page.js        # Complete booking flow & confirmation
│   ├── tracking/
│   │   └── page.js        # Real-time order timeline & search
│   ├── invoice/
│   │   └── page.js        # Printable tax invoice view
│   └── admin/
│       ├── page.js        # Protected admin management dashboard
│       └── login/
│           └── page.js    # Demo authentication screen
├── components/
│   ├── Navbar.js          # Responsive navigation bar with mobile drawer
│   ├── Footer.js          # Brand footer, links, and contact info
│   ├── Hero.js            # Visual hero banner with badges & CTAs
│   ├── ServiceCard.js     # Reusable service pricing card
│   ├── PriceEstimator.js  # Interactive live laundry calculator
│   ├── BookingForm.js     # Validated booking form & summary modal
│   ├── OrderTimeline.js   # 5-step visual tracking timeline
│   ├── AdminDashboard.js  # Orders table, KPI counters, and status editor
│   └── InvoiceView.js     # Print-optimized tax invoice layout
├── lib/
│   ├── pricing.js         # Central config for services, rates, & units
│   ├── storage.js         # Centralized LocalStorage wrapper & demo data
│   └── bookingUtils.js    # Validators, ID generators, and formatters
├── public/                # Static assets
├── tailwind.config.js     # Custom brand color definitions
├── postcss.config.js      # PostCSS Tailwind plugins
├── jsconfig.json          # Root path aliases (@/*)
└── package.json           # Dependencies and build scripts
```

---

## 💻 How to Run Locally

### Prerequisites
- Node.js (version 18+ or 20+ recommended)
- npm or yarn

### 1. Clone or Open the Repository
```bash
cd Laundry-Pickup-Delivery-Platform
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## 🌐 How to Deploy to Vercel

1. Push your code to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of FreshFold platform"
   git branch -M main
   git remote add origin https://github.com/<your-username>/FreshFold.git
   git push -u origin main
   ```
2. Go to [Vercel Dashboard](https://vercel.com).
3. Click **"Add New"** > **"Project"**.
4. Import your `FreshFold` GitHub repository.
5. Keep default settings (Framework preset: `Next.js`).
6. Click **"Deploy"**.
7. Vercel will build and deploy your project with a live production URL in under a minute!

---

## 🎓 College Demonstration Guide

When presenting FreshFold:
1. **Show the Homepage**: Scroll through the Hero, 4-step process, service cards, and testimonials.
2. **Demonstrate the Price Estimator**: Select different services (e.g. Ironing @ ₹10/item vs. Wash+Iron @ ₹90/kg) and change quantities to show live calculation. Click **"Proceed to Booking"**.
3. **Submit a Booking**: Notice how the selected service and quantity pre-populate. Fill out name, phone, address, and date. Submit to see the **Review Summary Modal**, followed by the **Booking Success Page** with a newly generated Booking ID (e.g. `FF-XXXXXX`).
4. **Inspect the Invoice**: Click **"View & Print Invoice"** to show the professional tax receipt and trigger `Print / Save PDF`.
5. **Track the Order**: Click **"Track Live Status"** to view the 5-step visual tracking timeline.
6. **Open the Admin Dashboard**: Go to `/admin/login`, click **"Auto-fill"**, and sign in.
7. **Change Order Status**: Find your newly placed order in the table, change the status dropdown from `Booking Confirmed` to `Washing / Processing`.
8. **Verify Persistence**: Refresh the customer tracking page (or observe live multi-tab sync) to show that the status immediately changed to `Washing / Processing` without any server lag or paid APIs!

---

## 📋 Comprehensive Technical Record

For a full breakdown of production-ready vs. demonstration-only features, architecture, and verification checklists, refer to [PROJECT-RECORD.md](./PROJECT-RECORD.md).
