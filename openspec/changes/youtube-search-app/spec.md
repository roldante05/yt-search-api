# YouTube Search API - Delta Spec

## ADDED Requirements

### Requirement: YouTube Video Search

The backend MUST expose a search endpoint that proxies requests to YouTube Data API v3 without exposing the API key to the client.

The system SHALL accept query parameters:
- `q` (string, required): Search query
- `order` (string, optional): Sort order - `relevance`, `date`, `viewCount`, `rating`
- `pageToken` (string, optional): Pagination token from previous response
- `maxResults` (number, optional, default: 20): Results per page

The response MUST include:
- `items`: Array of video objects
- `nextPageToken`: Token for next page (if available)
- `prevPageToken`: Token for previous page (if available)
- `totalResults`: Total number of results

#### Scenario: Basic search

- GIVEN a valid search query
- WHEN the client calls GET /search?q={query}
- THEN the backend returns up to 20 video results from YouTube API
- AND includes nextPageToken for pagination

#### Scenario: Search with order filter

- GIVEN a valid search query and order parameter
- WHEN the client calls GET /search?q={query}&order=date
- THEN results are sorted by upload date (newest first)

#### Scenario: Paginated search

- GIVEN a previous search response with nextPageToken
- WHEN the client calls GET /search?q={query}&pageToken={token}
- THEN the backend returns the next page of results
- AND the response includes updated pagination tokens

### Requirement: Video Details

The backend MUST expose an endpoint to fetch detailed information for a specific video.

The system SHALL accept:
- `id` (string, required): YouTube video ID

The response MUST include:
- `id`: Video ID
- `title`: Video title
- `description`: Video description
- `channelTitle`: Channel name
- `publishedAt`: Upload date
- `duration`: ISO 8601 duration
- `viewCount`: Number of views
- `likeCount`: Number of likes (if available)

#### Scenario: Get video details

- GIVEN a valid YouTube video ID
- WHEN the client calls GET /videos/{id}
- THEN the backend returns detailed video information

### Requirement: Frontend Search Interface

The frontend MUST provide a search interface that displays YouTube videos in a responsive grid.

The system SHALL display:
- Search bar centered on page (like YouTube)
- Video grid: 4 columns on desktop, 2 columns on mobile
- Each video card shows: thumbnail, title, channel name, date, duration

The grid MUST be responsive:
- Desktop (≥1024px): 4 columns
- Tablet (768px-1023px): 3 columns
- Mobile (<768px): 2 columns

#### Scenario: Display search results

- GIVEN user enters a search query
- WHEN the search returns results
- THEN display video cards in a responsive grid
- AND show loading skeleton while fetching

#### Scenario: Empty search results

- GIVEN user enters a query that returns no results
- THEN display a friendly empty state message

### Requirement: Infinite Scroll

The frontend MUST implement infinite scroll to load more results automatically.

The system SHALL:
- Use IntersectionObserver to detect when user scrolls near bottom
- Fetch next page when trigger element is visible
- Append new results to existing grid
- Show loading indicator during fetch

#### Scenario: Load more on scroll

- GIVEN user has viewed initial search results
- WHEN user scrolls near bottom of results
- THEN automatically fetch and append next page
- AND display loading indicator during fetch

### Requirement: Video Modal

The frontend MUST display an embedded YouTube player when a video is clicked.

The system SHALL:
- Open a modal/dialog on video click
- Display YouTube iframe with autoplay
- Close modal on backdrop click or escape key

#### Scenario: Play video in modal

- GIVEN user clicks on a video card
- THEN open modal with embedded YouTube player
- AND video plays automatically

---

## MODIFIED Requirements

None - all requirements are new for this project.

## REMOVED Requirements

None - this is a new project.