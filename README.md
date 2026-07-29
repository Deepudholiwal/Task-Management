# Nexus Work

Nexus Work is an enterprise-grade AI project management platform foundation built with Next.js 15, React 19, TypeScript, Tailwind CSS, Prisma, Auth.js, Zustand, TanStack Query, Recharts, Framer Motion, Radix UI, TipTap, UploadThing, and Socket.io.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Architecture

The product blueprint, information architecture, database design, API contracts, and module plan live in [docs/PRODUCT_BLUEPRINT.md](docs/PRODUCT_BLUEPRINT.md).

## Environment

Create `.env.local` for production integrations:

```bash
DATABASE_URL="postgresql://user:password@localhost:5432/nexus_work"
AUTH_SECRET="replace-with-a-secure-secret"
AUTH_TRUST_HOST=true
```
