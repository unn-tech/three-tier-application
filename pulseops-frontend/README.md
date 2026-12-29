# PulseOps — Enterprise Incident Management Frontend

A dark, responsive React + TypeScript frontend for an SRE incident management platform.

## Requirements
- Node.js 20.19+ or 22.12+
- npm 10+

## Run locally
```bash
npm install
npm run dev
```
Open the URL printed by Vite (normally http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Included functionality
- Responsive dark operations dashboard
- Incident KPI cards and request/error trend chart
- Service health and service inventory summary
- Incident table with status filtering and text search
- Incident detail drawer with activity timeline
- Create incident modal (local in-memory state)
- Resolve incident action (local in-memory state)

## Project structure
```text
src/
  components/
    IncidentDrawer.tsx
    IncidentTable.tsx
    Sidebar.tsx
    StatCard.tsx
    Topbar.tsx
  App.tsx
  data.ts
  main.tsx
  styles.css
  types.ts
```

## Important implementation note
This is the frontend foundation. The current incident and service records are mock data in `src/data.ts`; create/resolve actions update React state only and are not persisted. No authentication or backend API is connected yet. The next engineering phase is to define API contracts and connect the UI to a FastAPI service and PostgreSQL database.

## Suggested next steps
1. Extract reusable API client and typed response models.
2. Add React Router routes for incidents, services, reports and settings.
3. Add authentication, role-based access and protected routes.
4. Connect incident CRUD to FastAPI.
5. Add unit/component tests and end-to-end tests.
6. Add Dockerfile, CI checks and Kubernetes deployment manifests.
