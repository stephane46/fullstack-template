# MEMOPYK Website

A full-stack, bilingual (French/English) productivity and note-taking platform with comprehensive admin dashboard.

## 🚀 Features

- **Bilingual Interface**: Full French/English support with i18n integration
- **React 18 + TypeScript**: Modern, type-safe frontend
- **Responsive Design**: shadcn/ui + Tailwind CSS for beautiful, accessible UI
- **Express.js Backend**: Scalable Node.js server with TypeScript
- **PostgreSQL Database**: Drizzle ORM for type-safe queries
- **Admin Dashboard**: Full administrative control panel
- **Rich Content**: Markdown support, rich text editing, media management
- **Analytics Ready**: Google Analytics 4 + BigQuery integration
- **Media Management**: Image processing (Sharp), video streaming, CDN integration
- **Authentication**: Express sessions with PostgreSQL store
- **CMS Integration**: Headless CMS support via Directus

## 📋 Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast builds
- **shadcn/ui** + **Radix UI** for component primitives
- **Tailwind CSS** with custom properties
- **Wouter** for routing
- **TanStack Query (v5)** for state management
- **React Hook Form** + **Zod** for form handling
- **Framer Motion** for animations
- **Recharts** for data visualization
- **Leaflet** + **react-leaflet** for maps
- **React-Quill** + **marked** for rich text/markdown
- **DOMPurify** for HTML sanitization

### Backend
- **Node.js** runtime
- **Express.js** framework
- **TypeScript** with ES modules
- **Drizzle ORM** for PostgreSQL
- **Multer** for file uploads
- **Sharp** for image processing
- **Supabase** for PostgreSQL + Storage (CDN)
- **Express Sessions** with PostgreSQL store

### External Services
- **Supabase**: Database (PostgreSQL) + Storage (CDN)
- **Neon Database**: Dev/staging environment
- **Directus**: Headless CMS
- **Google Analytics 4**: Analytics with BigQuery export
- **OpenReplay**: Session replay analytics
- **Resend**: Email service
- **Zoho CRM**: Partner intake integration

## 📁 Project Structure

```
fullstack-template/
├── frontend/
│   ├── src/
│   │   ├── components/          # Component library
│   │   ├── pages/               # Page components
│   │   ├── hooks/               # Custom React hooks
│   │   ├── types/               # TypeScript types
│   │   ├── lib/                 # Utilities
│   │   ├── styles/              # Global styles
│   │   └── i18n/                # Translations
│   ├── public/
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── routes/              # API routes
│   │   ├── controllers/         # Business logic
│   │   ├── middleware/          # Middleware
│   │   ├── models/              # Database models
│   │   ├── services/            # Services
│   │   ├── config/              # Configuration
│   │   └── server.ts            # Entry point
│   ├── tsconfig.json
│   ├── .env.example
│   └── package.json
├── docs/
│   ├── SETUP.md
│   ├── ARCHITECTURE.md
│   └── GIT_SETUP.md
├── .gitignore
├── package.json (root)
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- PostgreSQL 14+ (or Supabase account)
- Git

### Installation

1. **Install dependencies**
   ```bash
   npm install
   cd frontend && npm install && cd ..
   cd backend && npm install && cd ..
   ```

2. **Setup environment variables**
   ```bash
   cp backend/.env.example backend/.env.local
   # Edit backend/.env.local with your configuration
   ```

3. **Start development servers**
   ```bash
   # Terminal 1
   cd backend && npm run dev
   
   # Terminal 2
   cd frontend && npm run dev
   ```

## 📖 Documentation

- **[Setup Guide](./docs/SETUP.md)** - Development setup
- **[Architecture](./docs/ARCHITECTURE.md)** - System design
- **[Git Workflow](./docs/GIT_SETUP.md)** - Git usage

## 🌍 Bilingual Support

Full support for French and English throughout application.

## 🔒 Security

- Environment variables for sensitive data
- Session-based authentication
- Input validation with Zod
- HTML sanitization with DOMPurify
- CORS configuration
- Secure file upload handling

## 📊 Analytics

- Google Analytics 4 integration
- BigQuery data export
- OpenReplay session recording
- Custom event tracking

## 👨‍💻 Author

**Stéphane Eloit**

---

**Status**: Production Ready ✅
