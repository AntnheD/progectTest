# Medical Prescription Connection App (MedConnect)

## Project Overview
This application connects patients with pharmacies to locate prescribed drugs, facilitates delivery, and manages pharmacy inventory. It features OCR for prescription reading, geolocation for finding nearest pharmacies, and a comprehensive role-based system (User, Pharmacy, Delivery Man, Admin).

## Tech Stack
- **Frontend**: Next.js 15 (React), TypeScript, Tailwind CSS
- **Backend**: Express.js, TypeScript
- **Database**: MySQL with Prisma ORM
- **Maps**: Leaflet / Google Maps API
- **OCR**: Tesseract.js / Google Vision API (Mocked for prototype)

## File Structure

```
med-connect-monorepo/
├── package.json                 # Root dependencies (concurrently)
├── .github/
│   └── workflows/
│       └── ci-cd.yml            # GitHub Actions Workflow
├── client/                      # Next.js Frontend
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   ├── public/
│   └── src/
│       ├── app/
│       │   ├── page.tsx         # Landing Page
│       │   ├── layout.tsx       # Root Layout
│       │   ├── (auth)/          # Auth Routes Group
│       │   │   ├── login/
│       │   │   └── register/
│       │   └── dashboard/       # Dashboard Routes Group
│       │       ├── user/
│       │       ├── pharmacy/
│       │       ├── delivery/
│       │       └── admin/
│       ├── components/
│       │   ├── ui/              # Reusable UI Components (Buttons, Inputs)
│       │   ├── maps/            # Map Components
│       │   ├── ocr/             # Camera & OCR Components
│       │   └── shared/          # Shared Layouts/Navbars
│       ├── lib/                 # Utilities (API clients, helpers)
│       └── types/               # Frontend Types
└── server/                      # Express Backend
    ├── package.json
    ├── tsconfig.json
    ├── prisma/
    │   └── schema.prisma        # Database Schema (MySQL)
    └── src/
        ├── index.ts             # Server Entry Point
        ├── config/              # Configuration (DB, Env)
        ├── controllers/         # Route Logic
        │   ├── authController.ts
        │   ├── drugController.ts
        │   ├── orderController.ts
        │   └── pharmacyController.ts
        ├── middleware/          # Auth & Error Middleware
        │   ├── authMiddleware.ts
        │   └── errorMiddleware.ts
        ├── routes/              # API Routes
        │   ├── authRoutes.ts
        │   ├── drugRoutes.ts
        │   ├── orderRoutes.ts
        │   └── pharmacyRoutes.ts
        ├── services/            # Business Logic (OCR, Maps)
        └── utils/               # Helpers (JWT, Validation)
```

## Workflow Description

```mermaid
graph TD
    User[User] -->|Upload Prescription| OCR[OCR Service]
    OCR -->|Extract Text| App[App Logic]
    App -->|Search Drug| DB[(Database)]
    DB -->|Return Pharmacies| Map[Map Interface]
    User -->|Select Pharmacy| Order[Place Order]
    Order -->|Notify| Pharm[Pharmacy Portal]
    Pharm -->|Prepare| Delivery[Delivery Service]
    Delivery -->|Assign| Driver[Delivery Man]
    Driver -->|Deliver| User
```

1.  **User Registration/Login**:
    *   Users, Pharmacies, and Delivery personnel register via specific forms.
    *   JWT tokens are issued upon login with role-based claims.

2.  **Prescription Upload (User)**:
    *   User takes a photo of the prescription.
    *   App uploads image to server -> OCR service extracts text (Drug Name, Dosage).
    *   User confirms extracted details.

3.  **Drug Search & Location**:
    *   App queries database for pharmacies having the drug in stock.
    *   Results are filtered by location (nearest first) using geospatial queries.
    *   Map displays pharmacy pins.

4.  **Ordering**:
    *   User selects a pharmacy and places an order (Pickup or Delivery).
    *   **Pickup**: Pharmacy gets notified, prepares order, user collects.
    *   **Delivery**:
        *   Pharmacy accepts order -> Request sent to nearby Delivery Men.
        *   Delivery Man accepts -> Picks up -> Delivers to User.

5.  **Pharmacy Portal**:
    *   Pharmacies manage inventory (Add/Update/Delete drugs).
    *   View incoming orders and update status.

6.  **Admin Dashboard**:
    *   Overview of system stats (Total Orders, Active Users).
    *   Manage verifications for Pharmacies and Delivery Men.
```
