# Design: YouTube Search API Full-Stack

## Technical Approach

**Backend (Nest.js)**: Proxy seguro hacia YouTube Data API v3. Usa @nestjs/axios para llamadas HTTP, ConfigService para API Key (nunca expuesta al cliente), y class-validator para validación de DTOs.

**Frontend (Next.js 15)**: App Router con Server Actions. shadcn/ui para componentes UI. Tailwind para estilos con dark mode por defecto. IntersectionObserver para infinite scroll.

## Architecture Decisions

### Decision: Backend Proxy Pattern

**Choice**: Nest.js como backend proxy
**Alternatives considered**: Next.js API Routes directamente, cliente directamente con API key oculta
**Rationale**: Separa concerns, API Key nunca expuesta, permite cacheo/rate-limiting futuro

### Decision: Server Actions en Frontend

**Choice**: Next.js Server Actions para llamadas al backend
**Alternatives considered**: API Routes + fetch client-side, tRPC
**Rationale**: Más simple que tRPC, tipo-safe nativamente con Next.js, menos código boilerplate

### Decision: shadcn/ui Components

**Choice**: Componentes shadcn/ui en lugar de librería pre-armada
**Alternatives considered**: MUI, Chakra, raw Tailwind
**Rationale**: Tailwind nativo, customizable, liviano, moderno

### Decision: Infinite Scroll con IntersectionObserver

**Choice**: IntersectionObserver + nextPageToken
**Alternatives considered**: React Query infinite, scroll event listener
**Rationale**: Más performant que scroll events, integración nativa con React hooks

## Data Flow

```
┌─────────────────┐     Server Action      ┌─────────────────┐
│   Next.js UI    │ ──────────────────────→ │  Nest.js API    │
│                 │                          │                 │
│ SearchBar       │ ←────────────────────── │ SearchController│
│ VideoGrid       │    JSON Response        │ YoutubeService  │
│ VideoModal      │                          │ @nestjs/axios   │
└─────────────────┘                          └────────┬────────┘
                                                      │
                                                      ↓
                                              ┌─────────────────┐
                                              │ YouTube Data API│
                                              │ v3 (external)   │
                                              └─────────────────┘
```

## File Changes

### Backend (move src/ → backend/src/)

| File | Action | Description |
|------|--------|-------------|
| `backend/src/main.ts` | Modify | Add ValidationPipe, CORS |
| `backend/src/app.module.ts` | Delete | Remove old app module |
| `backend/src/app.controller.ts` | Delete | Remove old controller |
| `backend/src/app.service.ts` | Delete | Remove old service |
| `backend/src/youtube/youtube.module.ts` | Create | YouTube module |
| `backend/src/youtube/youtube.service.ts` | Create | YouTube API calls |
| `backend/src/youtube/dto/search.dto.ts` | Create | Validation DTOs |
| `backend/src/youtube/search.controller.ts` | Create | REST endpoints |
| `backend/.env.example` | Create | Environment variables |

### Frontend (new)

| File | Action | Description |
|------|--------|-------------|
| `frontend/package.json` | Create | Next.js 15 + deps |
| `frontend/app/layout.tsx` | Create | Root layout + dark mode |
| `frontend/app/page.tsx` | Create | Home page |
| `frontend/app/actions.ts` | Create | Server Actions |
| `frontend/components/ui/...` | Create | shadcn/ui components |
| `frontend/components/SearchBar.tsx` | Create | Search input |
| `frontend/components/VideoGrid.tsx` | Create | Video grid |
| `frontend/components/VideoCard.tsx` | Create | Video card |
| `frontend/components/VideoModal.tsx` | Create | YouTube embed modal |
| `frontend/components/FilterSelect.tsx` | Create | Order filter |
| `frontend/components/LoadingSkeleton.tsx` | Create | Loading state |

### Root Files

| File | Action | Description |
|------|--------|-------------|
| `.env.example` | Create | Shared env vars |
| `docker-compose.yml` | Create | Orchestration |

## Interfaces / Contracts

### Backend API Response

```typescript
interface SearchResponse {
  items: Video[];
  nextPageToken?: string;
  prevPageToken?: string;
  totalResults: number;
}

interface Video {
  id: string;
  title: string;
  channelTitle: string;
  publishedAt: string;
  thumbnail: string;
  duration?: string;
}
```

### Frontend Server Action

```typescript
'use server'
export async function searchVideos(
  query: string,
  order?: string,
  pageToken?: string
): Promise<SearchResponse>
```

## Testing Strategy

| Layer | What to Test | Approach |
|-------|-------------|----------|
| Unit | YoutubeService, DTO validation | Jest + mocks |
| Integration | SearchController endpoints | supertest |
| E2E | Full search flow | Playwright |

## Migration / Rollout

No migration required. New project creation.

## Open Questions

- [ ] None - all technical decisions resolved