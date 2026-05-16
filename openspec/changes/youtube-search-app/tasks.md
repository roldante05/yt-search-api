# Tasks: YouTube Search API Full-Stack

## Review Workload Forecast

| Field | Value |
|-------|-------|
| Estimated changed lines | ~1200-1500 |
| 400-line budget risk | High |
| Chained PRs recommended | Yes |
| Suggested split | 3 PRs: Backend → Frontend Setup → Frontend Components |

Decision needed before apply: No
Chained PRs recommended: Yes
Chain strategy: stacked-to-main
400-line budget risk: High

### Suggested Work Units

| Unit | Goal | Likely PR | Notes |
|------|------|-----------|-------|
| 1 | Backend Nest.js YouTube API | PR 1 | src → backend/ + YouTube module |
| 2 | Frontend base + shadcn/ui | PR 2 | Next.js init + UI components |
| 3 | Frontend features + Docker | PR 3 | SearchBar, VideoGrid, Modal, compose |

## Phase 1: Backend Infrastructure

- [x] 1.1 Create `backend/` directory structure
- [x] 1.2 Move `src/` contents to `backend/src/`
- [x] 1.3 Create `backend/.env.example` with `YOUTUBE_API_KEY`, `PORT=3001`
- [x] 1.4 Update `backend/package.json` scripts for new path (no changes needed)

## Phase 2: Backend YouTube Module

- [x] 2.1 Create `backend/src/youtube/youtube.module.ts`
- [x] 2.2 Create `backend/src/youtube/youtube.service.ts` with @nestjs/axios
- [x] 2.3 Create `backend/src/youtube/dto/search.dto.ts` with class-validator
- [x] 2.4 Create `backend/src/youtube/search.controller.ts` with `/search` endpoint
- [x] 2.5 Update `backend/src/main.ts` with ValidationPipe and CORS
- [x] 2.6 Delete old `backend/src/app.controller.ts`, `app.service.ts`, `app.controller.spec.ts`

## Phase 3: Frontend Base Setup

- [x] 3.1 Create `frontend/` with `npx create-next-app@latest` (TypeScript, Tailwind, App Router)
- [x] 3.2 Initialize shadcn/ui: componentes creados manualmente (button, input, card, dialog, skeleton)
- [x] 3.3 Add shadcn components: button, input, card, dialog, skeleton
- [x] 3.4 Create `frontend/.env.local` with `NEXT_PUBLIC_API_URL=http://localhost:3001`

## Phase 4: Frontend Server Actions

- [x] 4.1 Create `frontend/app/actions.ts` with `searchVideos()` Server Action
- [x] 4.2 Create `frontend/app/types.ts` with `Video`, `SearchResponse` interfaces

## Phase 5: Frontend Components

- [x] 5.1 Create `frontend/components/SearchBar.tsx` with debounce (300ms)
- [x] 5.2 Create `frontend/components/VideoCard.tsx` with thumbnail, title, channel, date, duration
- [x] 5.3 Create `frontend/components/VideoGrid.tsx` with responsive grid (4/3/2 cols)
- [x] 5.4 Create `frontend/components/FilterSelect.tsx` with order options
- [x] 5.5 Create `frontend/components/VideoModal.tsx` with YouTube embed iframe
- [x] 5.6 Create `frontend/components/LoadingSkeleton.tsx` for loading state

## Phase 6: Frontend Pages

- [x] 6.1 Update `frontend/app/layout.tsx` with dark mode and metadata
- [x] 6.2 Update `frontend/app/page.tsx` with search interface and infinite scroll
- [x] 6.3 Add `frontend/app/globals.css` with YouTube-style dark theme

## Phase 7: Docker & Documentation

- [x] 7.1 Create `docker-compose.yml` with backend and frontend services
- [x] 7.2 Create root `.env.example` with all variables
- [x] 7.3 Update root `README.md` with installation instructions

## Phase 8: Testing

- [ ] 8.1 Write unit tests for `youtube.service.ts` (mock axios)
- [ ] 8.2 Write integration tests for `search.controller.ts`
- [x] 8.3 Verify frontend builds without errors: `cd frontend && npm run build`