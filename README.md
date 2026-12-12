# MediNest Pharmacy Store

A modern, bold pharmacy storefront and admin console built with React 18, Vite and React Router. Frontend-only demo: all data lives in the browser's localStorage.

## Live demo
https://medinest-pharmacystore.vercel.app

## Tech stack
- **Frontend:** React 18 (hooks and Context API)
- **Build tool:** Vite 5
- **Routing:** React Router 6
- **Styling:** custom CSS design system (no UI framework), Bootstrap Icons, Google Fonts (Fraunces, Instrument Sans)
- **Storage:** browser localStorage (no backend)
- **Security (demo level):** Web Crypto API, PBKDF2 salted password hashing
- **Testing:** Node.js built-in test runner (`node:test`)
- **Hosting:** Vercel, with automatic deploys from GitHub

## Run locally
```bash
git clone https://github.com/tejaswinigudiseva08/MediNest-PharmacyStore.git
cd MediNest-PharmacyStore
npm install
npm run dev      # http://localhost:5173
```

## Demo logins
One sign-in page for everyone; the email decides the role.

- **Admin:** `admin@medinest.com` or any `@admin.com` address, password `admin123`. You are taken to the admin dashboard.
- **Customer:** any other email (register first). You are taken to the store. Passwords are salted and hashed (PBKDF2). Accounts created by v1 (plain text) are upgraded automatically on first login.

## Features
**Storefront:** category and search filtering with sort, product details with ratings and reviews, per-account cart and wishlist, guest actions that resume after login.

**Checkout:** address and optional browser location, coupons (`FIRST25`, `HEALTH10`), reward points redemption, delivery fee under ₹499, stock re-validated at order time, simulated payments (no real money).

**Customer area:** order list and detail with a progress timeline, printable invoice (Print / save as PDF), prescription upload with review status, health dashboard (dose reminders, one-tap reorder), rewards (points, tiers, history).

**Admin console:** overview with revenue, open orders, pending prescriptions and low-stock alerts; order status management; inventory CRUD with image upload and quick restock; prescription approval; audit log of admin actions.

## Project structure
```
src/
  context/StoreContext.jsx   all state, persistence and actions
  lib/                       storage, auth (hashing), pricing rules, formatting, catalogue persistence
  components/                shared UI (navbar, cards, modal, timeline, toast, guards)
  pages/                     storefront and customer pages
  admin/                     admin console panels
  styles/app.css             design tokens and styles
tests/                       node:test unit tests
```

## Product photos
Place images in `src/assets/products/` named after the product (see the README there), or upload/paste a URL from the admin Inventory page. Missing images fall back to built-in illustrations. Use photos you own or that are licensed.

## Placeholders to replace
Search the code for `[YOUR LICENCE NO.]` and `[YOUR GSTIN]` and fill in your real details.

## Demo limitations (read before going live)
No backend, email verification, server-side authorisation, real payment gateway or real GST invoicing. Hashing in the browser does not secure an account because anyone can read localStorage. For production add: an API and database, server-side password hashing and sessions, role checks on every endpoint, a payment provider, pharmacist-verified prescription handling, and privacy-compliant storage of health and location data.
