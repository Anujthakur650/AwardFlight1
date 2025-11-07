# AwardFlight1 Architecture Documentation

## Overview

AwardFlight1 is built with Next.js 16 using the App Router architecture, TypeScript for type safety, and Tailwind CSS for styling. The application follows modern React best practices with a focus on performance, maintainability, and user experience.

## Technology Decisions

### Framework: Next.js 16 (App Router)
- **Why**: Server-side rendering, excellent performance, built-in routing
- **Benefits**: SEO optimization, fast page loads, automatic code splitting
- **Trade-offs**: Larger learning curve than plain React

### Language: TypeScript
- **Why**: Type safety, better developer experience, catch errors at compile time
- **Benefits**: Autocomplete, refactoring support, self-documenting code
- **Trade-offs**: Slightly longer development time, build step required

### Styling: Tailwind CSS v4
- **Why**: Utility-first CSS, rapid development, consistent design system
- **Benefits**: Small bundle size (purged), responsive design out of the box
- **Trade-offs**: HTML can get verbose, learning curve for new developers

### 3D Graphics: Three.js + React Three Fiber
- **Why**: Industry-standard 3D library, React-friendly wrapper
- **Benefits**: Powerful 3D capabilities, good documentation
- **Trade-offs**: Large bundle size, requires WebGL support
- **Optimization**: Dynamic imports, SSR disabled for globe component

### State Management: Zustand
- **Why**: Lightweight, simple API, no boilerplate
- **Benefits**: Easy to learn, good TypeScript support, minimal re-renders
- **Trade-offs**: Less ecosystem than Redux
- **Why not Context API**: Better performance for frequent updates
- **Why not Redux**: Too much boilerplate for our needs

## Architecture Patterns

### Component Architecture

```
Components are organized by feature:

components/
  globe/           - Three.js globe visualization
  search/          - Search form and airport autocomplete
  results/         - Flight cards and result sorting
  filters/         - Advanced filtering UI
  calendar/        - Flexible date calendar
  alerts/          - Price alert modal
  ui/              - Shared, reusable UI components
```

**Principles:**
- **Single Responsibility**: Each component does one thing well
- **Composition**: Small components combined into larger features
- **Props over Context**: Pass data explicitly when possible
- **Client vs Server**: Mark client components explicitly with 'use client'

### State Management Strategy

**Global State (Zustand)**
- Search parameters
- Filter selections
- Flight results
- Saved searches and price alerts
- Loading states

**Local State (useState)**
- UI state (expanded/collapsed)
- Form inputs
- Modal visibility
- Component-specific state

**Server State**
- None currently (using mock data)
- Future: React Query for API data

### Data Flow

```
User Input → Component → Zustand Store → Re-render

1. User interacts with search form
2. Form submits, updates Zustand store
3. Store triggers navigation to /search
4. Search page reads from store
5. Calls API (mock) to get results
6. Updates store with results
7. Components re-render with new data
```

### File Organization

```
/app                    - Next.js pages and routes
  /page.tsx            - Homepage (client component)
  /search/             - Search results route
    /page.tsx          - Results page (client component)
  /layout.tsx          - Root layout with metadata
  /sitemap.ts          - Dynamic sitemap generation
  /robots.ts           - Robots.txt generation
  /globals.css         - Global styles

/components            - React components
  /[feature]/          - Feature-specific components
    /Component.tsx     - Individual components

/lib                   - Business logic and utilities
  /api/               - Mock API and data fetching
    /airports.ts      - Airport data and search
    /mock-flights.ts  - Flight search mock data
  /utils/             - Helper functions
    /format.ts        - Formatting utilities
    /storage.ts       - localStorage helpers
  /store.ts           - Zustand store definition

/types                 - TypeScript type definitions
  /index.ts           - Shared types

/__tests__            - Test files
  /[feature].test.ts  - Jest tests
```

## Performance Optimizations

### Bundle Size
- **Dynamic Imports**: Globe component loaded on-demand
- **Tree Shaking**: Unused code automatically removed
- **Code Splitting**: Automatic per-route splitting by Next.js

### Rendering
- **Server Components**: Default for non-interactive components
- **Client Components**: Only when needed (forms, interactivity)
- **Suspense Boundaries**: Loading states for async components
- **Memoization**: React.memo for expensive components (not overused)

### 3D Globe
- **Dynamic Import**: Loaded only on homepage
- **SSR Disabled**: Rendered client-side only
- **Low Poly**: Simplified geometry for performance
- **Texture Optimization**: Generated canvas texture, not loaded image

### Loading States
- **Skeleton Loaders**: Better UX than spinners
- **Optimistic Updates**: Immediate feedback for user actions
- **Stale-While-Revalidate**: Show cached data while fetching (future)

## Data Persistence

### LocalStorage
- **Saved Searches**: Last 10 searches
- **Price Alerts**: User-set price alerts
- **Implementation**: `lib/utils/storage.ts`
- **Sync**: Load on mount, save on changes

**Why localStorage:**
- No backend required for MVP
- Fast access
- Survives page refresh
- No authentication needed

**Limitations:**
- Lost if user clears browser data
- Not synced across devices
- ~5-10MB storage limit

**Future:** Replace with database + authentication for production

## API Design

### Current: Mock API

```typescript
// lib/api/mock-flights.ts
export async function searchFlights(
  searchData: SearchFormData
): Promise<FlightResult[]>

export async function getFlexibleDates(
  origin: string,
  destination: string,
  centerDate: string
): Promise<DatePriceInfo[]>
```

**Mock Data Strategy:**
- Realistic flight times and durations
- Randomized availability
- Distance-based pricing
- Multiple airlines and alliances

### Future: Real API Integration

**Planned Structure:**
```typescript
// lib/api/flights.ts
export async function searchFlights(
  searchData: SearchFormData,
  options?: RequestOptions
): Promise<FlightResult[]> {
  const response = await fetch('/api/search', {
    method: 'POST',
    body: JSON.stringify(searchData),
    headers: { 'Content-Type': 'application/json' }
  })
  return response.json()
}
```

**API Requirements:**
- RESTful or GraphQL endpoint
- Authentication via API key
- Rate limiting
- Error handling
- Caching strategy

## Type System

### Type Organization

```typescript
// types/index.ts - Single source of truth for types

// Enums as union types (safer than enums)
export type SearchType = 'one-way' | 'round-trip' | 'multi-city'

// Interfaces for data structures
export interface Airport {
  code: string
  name: string
  // ...
}

// Discriminated unions for variants
export interface SearchFormData {
  searchType: SearchType
  segments: FlightSegment[]
  // ...
}
```

**Benefits:**
- Autocomplete in IDE
- Compile-time error catching
- Self-documenting code
- Refactoring safety

## Error Handling

### Current Implementation

**UI Level:**
- Form validation with required fields
- Airport search validation
- Date validation (must be future)

**API Level:**
- Try-catch in async functions
- Console error logging
- Fallback to empty results

**User Feedback:**
- "No results found" message
- "No flights match filters" message
- Loading indicators

### Future Improvements

- **Error Boundaries**: Catch React errors
- **Toast Notifications**: Better user feedback
- **Retry Logic**: Automatic retry on failure
- **Error Tracking**: Sentry or similar
- **Offline Support**: Service worker + cache

## Testing Strategy

### Current Tests

```typescript
// __tests__/airports.test.ts
- Airport search by code
- Airport search by city
- Get airport by code
- Handle invalid codes
```

### Test Coverage Goals

- **Unit Tests**: Utilities, API functions
- **Component Tests**: Render, interactions
- **Integration Tests**: User flows
- **E2E Tests**: (Future) Full user journeys

### Testing Tools

- **Jest**: Test runner
- **React Testing Library**: Component testing
- **jest-dom**: DOM matchers

## Security Considerations

### Current

- **XSS Protection**: React escapes by default
- **CSRF**: Not applicable (no backend)
- **Input Validation**: Client-side validation

### Future

- **API Authentication**: Secure API keys
- **Rate Limiting**: Prevent abuse
- **Input Sanitization**: Server-side validation
- **HTTPS Only**: Force secure connections
- **Content Security Policy**: XSS protection

## Deployment Architecture

### Vercel (Recommended)

```
GitHub → Vercel → CDN → User

- Push to main branch
- Automatic build and deploy
- Edge network (fast globally)
- Preview deployments for PRs
- Automatic HTTPS
```

**Environment Variables:**
- `NEXT_PUBLIC_BASE_URL`: Site URL
- `NEXT_PUBLIC_GA_ID`: Analytics ID (optional)

**Build Configuration:**
- Node version: 18+
- Build command: `npm run build`
- Output directory: `.next`

### Alternative: Netlify

Similar setup to Vercel, slightly different build config.

## Scalability Considerations

### Current Architecture
- **Good for**: 0-10k users
- **Limitations**: Mock data, no caching, no real API

### Future Scaling

**Frontend:**
- CDN caching
- Service workers
- Code splitting
- Image optimization

**Backend (when added):**
- Database indexing
- Query optimization
- Caching layer (Redis)
- Load balancing
- Rate limiting

**Data:**
- Flight data cached
- Real-time updates via WebSockets
- Background job processing

## Accessibility

### Current Implementation

- **Semantic HTML**: Proper heading structure
- **ARIA Labels**: Form inputs labeled
- **Keyboard Navigation**: All interactive elements accessible
- **Focus Styles**: Visible focus indicators
- **Color Contrast**: WCAG AA compliant

### Future Improvements

- Screen reader testing
- Keyboard shortcut guide
- High contrast mode
- Text scaling support
- Motion reduction support

## Monitoring & Analytics

### Future Implementation

**Performance:**
- Core Web Vitals tracking
- Lighthouse CI in build pipeline
- Real User Monitoring (RUM)

**Usage:**
- Google Analytics / Plausible
- Event tracking (searches, clicks)
- Conversion tracking
- Error tracking

**Infrastructure:**
- Uptime monitoring
- API latency tracking
- Error rate alerts

## Development Workflow

### Local Development

```bash
npm run dev      # Start dev server
npm run lint     # Check code style
npm run test     # Run tests
npm run build    # Test production build
```

### Code Quality

- **ESLint**: Code linting
- **TypeScript**: Type checking
- **Prettier**: Code formatting (future)
- **Husky**: Git hooks (future)

### Git Workflow

- Feature branches
- Pull request reviews
- Automated checks
- Squash and merge

## Future Architecture Plans

### Phase 3 (Backend)
- User authentication
- Database for saved searches/alerts
- Real flight API integration
- Email/SMS notifications

### Phase 4 (Advanced)
- Historical price tracking
- Machine learning price predictions
- Mobile app (React Native)
- Booking integration

### Phase 5 (Scale)
- Microservices architecture
- GraphQL API
- Real-time collaboration
- Advanced caching strategies

## Maintenance

### Regular Tasks

- **Dependencies**: Update monthly
- **Security**: Run `npm audit` weekly
- **Performance**: Lighthouse checks per release
- **Types**: Keep TypeScript strict
- **Tests**: Maintain >80% coverage

### Breaking Changes

- Next.js updates: Review migration guides
- React updates: Test thoroughly
- Tailwind updates: Check for breaking changes
- TypeScript updates: Fix type errors

## Conclusion

This architecture balances:
- **Simplicity**: Easy to understand and modify
- **Performance**: Fast, responsive, optimized
- **Scalability**: Ready for growth
- **Maintainability**: Clear structure, good types
- **User Experience**: Fast, beautiful, accessible

The architecture is designed to evolve as the application grows while maintaining these core principles.
