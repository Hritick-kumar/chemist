# Gupta Medical Store — Pharmacy Web Platform

A modern, responsive pharmacy website, public transparency portal, medicine availability directory, and store owner admin dashboard built for **Gupta Medical Store** (Nizamgarh, Uttar Pradesh, India) as a live business proposal by **HillsBuzz Private Limited**.

## Key Features

- **Public Pharmacy Website (`/`)**: Hero section, About Us, Pharmacy Information card, Registered Pharmacist profile, Medicine Availability preview, Pharmacy Services, Transparency & QR section, Contact & Map card.
- **Pharmacy Transparency & Public Information (`/pharmacy-information`)**: Dedicated public disclosure page with configurable drug licence details, licence holder, registered pharmacist credentials, address, stock summary, and a **printable & downloadable PNG counter QR code poster** (`Scan for Pharmacy Information`).
- **Medicine Availability Directory (`/medicines`)**: Search, category filter, availability status filter, sorting, and pagination. Clearly marks sample demo records and does not permit unrestricted online purchase of prescription-only medicines.
- **Owner Admin Dashboard (`/admin`)**: JWT-authenticated portal to edit pharmacy & licence info, upload pharmacist photo, add/edit/delete medicines, perform bulk stock updates, download/print QR poster, and view inventory history.

## Project Structure

```text
/client   # React + Vite + TypeScript + Tailwind CSS + Lucide Icons
/server   # Node.js + Express.js + MongoDB (Mongoose) + JWT + Multer
```

## Prerequisites

- Node.js v18+ (tested on v22.14.0)
- MongoDB Community Server (tested on v8.0.9)

## Local Setup & Installation

### 1. Configure Environment Variables

Copy the example environment files and update secrets before production:

- `server/.env.example` -> `server/.env`
- `client/.env.example` -> `client/.env`

### 2. Install Dependencies

```bash
cd server && npm install
cd ../client && npm install
```

### 3. Start MongoDB, Backend, and Frontend

1. Ensure MongoDB is running on `mongodb://127.0.0.1:27017` (or update `MONGODB_URI` in `server/.env`).
2. Start the backend API:
   ```bash
   cd server
   npm run dev
   ```
   On first startup, the server automatically seeds the initial admin user (from `server/.env`), placeholder pharmacy profile, and clearly marked sample demo medicines.
3. Start the frontend:
   ```bash
   cd client
   npm run dev
   ```
4. Open `http://localhost:5173` in your browser.

## Default Local Demo Admin Credentials

Configured via `server/.env`:
- **Email**: `admin@guptamedicalstore.example`
- **Password**: `ChangeMe@2026!`

> **Important**: Change `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `JWT_SECRET` in `server/.env` before deploying to production.

## Legal & Compliance Notice

- All drug licence numbers, pharmacist registration numbers, addresses, and stock records in this demo are clearly marked placeholders / sample records.
- Displaying these fields does not by itself establish legal compliance. All fields are configurable by the store owner and must be verified and aligned with the applicable Uttar Pradesh Food Safety & Drug Administration (UPFSDA) order before going live.
- Sensitive internal supplier notes and exact stock quantities are restricted to `/admin` and never exposed on public endpoints.

## Production Deployment Notes

1. Set `NODE_ENV=production`, a strong random `JWT_SECRET`, and your production `MONGODB_URI` in `server/.env`.
2. Set `CLIENT_URL` and `PUBLIC_SITE_URL` in `server/.env` and `VITE_PUBLIC_SITE_URL` + `VITE_API_BASE_URL` in `client/.env` so the generated QR code points to your live domain's `/pharmacy-information` route.
3. Build the frontend with `cd client && npm run build`.
