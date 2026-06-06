# TaskFlow Pro — Advanced Productivity Suite

> **Month 5 Project: Advanced Topics & Specialization**
> A full-stack productivity management application built with TypeScript, GraphQL, PWA, Serverless Functions, and Performance Optimizations.

## 🚀 Technologies Used

| Technology | Implementation |
|------------|---------------|
| **TypeScript** | Both frontend (React) and backend (Node.js) — strict mode |
| **GraphQL** | Apollo Server 4 + Apollo Client with queries, mutations, subscriptions |
| **PWA** | Service worker, web app manifest, offline support, installable |
| **Serverless Functions** | Analytics computation, daily digest, push notifications |
| **Performance** | Code splitting, lazy loading, caching (Apollo + service worker) |
| **Responsive Design** | Mobile-first CSS with glassmorphism dark theme |

## 🎯 Features

- **Dashboard** — Stats overview, productivity charts, activity feed
- **Projects** — CRUD, filtering, progress tracking, team members
- **Tasks** — Kanban board with drag-and-drop, priorities, due dates
- **Team** — Member profiles, roles, per-user performance stats
- **Analytics** — Deep productivity metrics, status/priority breakdowns
- **Auth** — JWT-based login/register with role-based access

## 📋 Architecture

```
advanced-specialized-app/
├── client/              # React + TypeScript + PWA (Vite)
│   ├── src/
│   │   ├── context/     # Auth context provider
│   │   ├── graphql/     # All GraphQL operations
│   │   ├── pages/       # Lazy-loaded page components
│   │   ├── types/       # TypeScript type definitions
│   │   ├── App.tsx      # Main app with routing
│   │   └── main.tsx     # Entry point + SW registration
│   ├── public/          # PWA manifest + icons
│   └── vite.config.ts   # Vite + PWA plugin config
├── server/              # Node.js + GraphQL + TypeScript
│   └── src/
│       ├── data/        # In-memory data store
│       ├── graphql/     # Schema + resolvers
│       ├── serverless/  # Cloud functions
│       ├── types/       # TypeScript types
│       └── index.ts     # Apollo Server entry
└── README.md
```

## 🛠️ How to Run

### Prerequisites
- Node.js 18+
- npm 9+

### Install & Start

```bash
# Install server dependencies
cd server && npm install

# Install client dependencies
cd ../client && npm install

# Start GraphQL server (terminal 1)
cd server && npm run dev

# Start React app (terminal 2)
cd client && npm run dev
```

### Demo Credentials
- **Email:** admin@taskflow.pro
- **Password:** password123

## 📊 Performance Metrics

- **Code Splitting:** All pages lazy-loaded with `React.lazy()`
- **Caching:** Apollo Client cache + Service Worker runtime caching
- **Bundle Optimization:** Vite tree-shaking + minification
- **PWA Score:** Installable, offline-capable, responsive

## 📦 GraphQL API

**Endpoint:** `http://localhost:4000/graphql`

### Queries
- `dashboardStats` — Overview metrics
- `analytics` — Full analytics data
- `projects` — Paginated, filterable projects
- `tasks` — Filterable tasks with pagination
- `users` — Team members
- `recentActivities` — Activity feed

### Mutations
- `login` / `register` — Authentication
- `createProject` / `updateProject` / `deleteProject`
- `createTask` / `updateTask` / `deleteTask` / `moveTask`

### Subscriptions
- `taskCreated` / `taskUpdated` / `projectUpdated`

## 🔧 Serverless Functions

| Endpoint | Description |
|----------|-------------|
| `GET /api/analytics` | Compute productivity metrics |
| `GET /api/digest` | Generate daily task digest |
| `GET /api/health` | Server health check |

## 📱 PWA Features

- ✅ Web App Manifest for installability
- ✅ Service Worker with Workbox
- ✅ Runtime caching for GraphQL
- ✅ Offline asset caching
- ✅ Responsive mobile design

## 🎨 Design System

- Dark glassmorphism theme
- Inter font family (Google Fonts)
- CSS custom properties design tokens
- Smooth micro-animations
- Responsive grid layouts

## 📝 What I Learned

### TypeScript Benefits
- Catches errors at compile time instead of runtime
- Self-documenting code with type annotations
- Safer refactoring with IDE support

### GraphQL vs REST
- Fetch exactly the data you need (no over/under-fetching)
- Single endpoint for all operations
- Strongly typed schema serves as API documentation
- Real-time updates via subscriptions

### PWA Implementation
- Service workers enable offline functionality
- Web app manifest enables installability
- Workbox simplifies caching strategies

### Performance Optimization
- Code splitting reduces initial bundle size
- Lazy loading defers non-critical resources
- Apollo cache prevents redundant network requests

---

**Built for Month 5: Advanced Topics & Specialization**
