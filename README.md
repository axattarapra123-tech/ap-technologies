# AP Technologies Website & CMS Workspace

A production-ready website and administration CMS dashboard for **AP Technologies**, a premium software development company helping startups, SMEs, and enterprises build fast, scalable, secure, and beautiful digital products.

## Architecture Diagram

```
ap-technologies/
├── frontend/                  # Next.js 15 App Router (client portal & admin dashboard)
│   ├── src/app/               # App Router pages (Home, Services, Portfolio, Admin, etc.)
│   ├── src/components/        # Visual components (Particle canvas, Custom cursor, Mega menu)
│   └── src/lib/api.ts         # Frontend HTTP fetching client
└── backend/                   # Node.js + Express.js API (CRUD engine & leads pipeline)
    ├── src/index.ts           # Express entry file with security configurations
    ├── src/routes/            # Route bundles (Auth, Public queries, Admin CRUD)
    └── prisma/                # Schema database definitions & seeding scripts
```

## Features

- **Luxury Visual Aesthetics:** Dark theme by default (`#050505`) with custom grids, 3D HTML5 Canvas interactive particle animations, responsive mega menus, loading progress status overlays, and a custom mouse tracking cursor.
- **28 Services & 15 Case Studies:** Completely mapped and organized in grids.
- **Secure Admin Panel:** Handles JWT credentials, traffic metrics logs, and full database CRUD (create, read, update, delete) for Blogs, Portfolios, Careers, FAQs, Team, and Pricing.
- **Dual-Database Layer:** Prisma schema defaults to SQLite for zero-config local runs, allowing instant testing. Easily swap the provider configuration in `prisma/schema.prisma` to PostgreSQL for production.
- **Hardened Security Middleware:** Rate limiter, Helmet header settings, input XSS filters sanitizers, and parameterized Prisma query safeguards.

## How to Start Locally

### Step 1: Initialize the Backend DB
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Set up the local SQLite database and sync schemas (Prisma Client will compile automatically):
   ```bash
   npx prisma db push
   ```
3. Seed the database with initial portfolios, services, team members, pricing tiers, and default admin credentials:
   ```bash
   npm run seed
   ```
   *Note: This creates the administrator login:*
   - **Email:** `admin@aptech.com`
   - **Password:** `adminpassword123`

4. Launch the API development server (listens on `http://localhost:5000`):
   ```bash
   npm run dev
   ```

### Step 2: Start the Frontend Portal
1. Open a second terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Start the Next.js development client (runs on `http://localhost:3000`):
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000` in your browser. Navigating to `http://localhost:3000/admin` will load the secure portal workspace!
