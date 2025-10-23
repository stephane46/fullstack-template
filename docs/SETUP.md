# Development Setup Guide

## Quick Start

```bash
# Install all dependencies
npm run install:all

# Setup environment
cd backend
cp .env.example .env.local
# Edit .env.local with your configuration

# Start development
npm run dev
```

## Development

### Start Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# Runs on http://localhost:3000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
# Runs on http://localhost:5173
```

### Build Production

```bash
npm run build
npm start
```

## Database Setup

Edit `backend/.env.local` with your PostgreSQL connection string, then:

```bash
cd backend
npm run db:push
npm run db:studio
```

## Type Checking

```bash
npm run type-check
npm run lint
```
