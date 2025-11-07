# Architecture & Component Diagram

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         User Browser                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    Next.js App Router                    │  │
│  │                                                          │  │
│  │  ┌────────────────┐         ┌───────────────────────┐  │  │
│  │  │  Landing Page  │         │   Results Page        │  │  │
│  │  │  (/)           │────────▶│   (/results)          │  │  │
│  │  │                │ Search  │                       │  │  │
│  │  └────────────────┘         └───────────────────────┘  │  │
│  │                                                          │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## Component Hierarchy

```
App
├── layout.tsx (Root Layout)
│   ├── Inter Font
│   ├── Global CSS
│   └── Metadata
│
├── page.tsx (Landing Page - Client Component)
│   ├── GlobeScene (Three.js)
│   │   ├── Wireframe Sphere
│   │   ├── Particle Field
│   │   └── Orbit Controls
│   │
│   ├── Hero Section
│   │   ├── Badge
│   │   ├── Title
│   │   └── Description
│   │
│   ├── SearchForm
│   │   ├── AutocompleteInput (Origin)
│   │   ├── Swap Button
│   │   ├── AutocompleteInput (Destination)
│   │   ├── DatePickerInput
│   │   ├── PassengerSelector
│   │   ├── CabinClassSelector
│   │   └── Search Button
│   │
│   ├── Feature Cards
│   │   ├── Global Coverage
│   │   ├── Best Value
│   │   └── Real-time Results
│   │
│   └── Footer
│
└── results/page.tsx (Results Page - Client Component)
    ├── Header Bar
    │   ├── Back Button
    │   └── Search Summary
    │
    ├── Results Controls
    │   ├── Flight Count
    │   └── Sort Dropdown
    │
    ├── Flight Grid
    │   └── FlightCard (×12)
    │       ├── Airline Info
    │       ├── Points Display
    │       ├── Flight Times
    │       ├── Flight Path Visual
    │       ├── Cabin Badge
    │       └── View Button
    │
    └── Loading/Empty States
```

## Component Details

### Core Components

```
┌────────────────────────────────────────────────────────────┐
│                     SearchForm                             │
├────────────────────────────────────────────────────────────┤
│ State:                                                     │
│  • origin, destination (strings)                           │
│  • departureDate (Date | null)                            │
│  • passengers (number)                                     │
│  • cabinClass (string)                                     │
│  • selectedOrigin, selectedDestination (Airport | null)   │
│                                                            │
│ Functions:                                                 │
│  • handleOriginChange()                                    │
│  • handleDestinationChange()                               │
│  • handleSwapLocations()                                   │
│  • handleSearch()                                          │
└────────────────────────────────────────────────────────────┘
```

```
┌────────────────────────────────────────────────────────────┐
│                  AutocompleteInput                         │
├────────────────────────────────────────────────────────────┤
│ Props:                                                     │
│  • label (string)                                          │
│  • placeholder (string)                                    │
│  • value (string)                                          │
│  • onChange (callback)                                     │
│  • onSearch (function)                                     │
│  • icon? (ReactNode)                                       │
│                                                            │
│ State:                                                     │
│  • isFocused (boolean)                                     │
│  • suggestions (Airport[])                                 │
│  • selectedIndex (number)                                  │
│                                                            │
│ Features:                                                  │
│  • Real-time search                                        │
│  • Keyboard navigation                                     │
│  • Click outside to close                                  │
└────────────────────────────────────────────────────────────┘
```

```
┌────────────────────────────────────────────────────────────┐
│                      FlightCard                            │
├────────────────────────────────────────────────────────────┤
│ Props:                                                     │
│  • flight (Flight)                                         │
│                                                            │
│ Display:                                                   │
│  • Airline name + logo                                     │
│  • Program name                                            │
│  • Points required (formatted)                             │
│  • Departure/arrival times                                 │
│  • Origin/destination codes                                │
│  • Duration                                                │
│  • Number of stops                                         │
│  • Cabin class badge                                       │
│  • Aircraft type                                           │
│  • Seat availability                                       │
│  • View details button                                     │
└────────────────────────────────────────────────────────────┘
```

```
┌────────────────────────────────────────────────────────────┐
│                      GlobeScene                            │
├────────────────────────────────────────────────────────────┤
│ Technology: React Three Fiber + Three.js                   │
│                                                            │
│ Components:                                                │
│  • Canvas (container)                                      │
│  • Sphere (wireframe, rotating)                            │
│  • Points (1000 particles)                                 │
│  • Lights (ambient + point)                                │
│  • OrbitControls (user interaction)                        │
│                                                            │
│ Features:                                                  │
│  • Auto-rotation                                           │
│  • 40% opacity                                             │
│  • Client-side only                                        │
│  • Performance optimized                                   │
└────────────────────────────────────────────────────────────┘
```

## Data Flow

```
┌─────────────┐
│    User     │
└──────┬──────┘
       │
       │ 1. Enters search criteria
       ▼
┌─────────────────────────┐
│     SearchForm          │
│  • Validates inputs     │
│  • Builds URL params    │
└──────┬──────────────────┘
       │
       │ 2. Navigates to /results
       ▼
┌─────────────────────────┐
│   Results Page          │
│  • Reads URL params     │
│  • Shows loading        │
└──────┬──────────────────┘
       │
       │ 3. Fetches flight data
       ▼
┌─────────────────────────┐
│  generateMockFlights()  │
│  • Origin               │
│  • Destination          │
│  • Cabin class          │
│  • Passengers           │
└──────┬──────────────────┘
       │
       │ 4. Returns Flight[]
       ▼
┌─────────────────────────┐
│   Results Display       │
│  • Maps to FlightCards  │
│  • Applies sorting      │
│  • Shows results        │
└─────────────────────────┘
```

## State Management

```
┌───────────────────────────────────────────────────────┐
│                   State Architecture                  │
├───────────────────────────────────────────────────────┤
│                                                       │
│  Local Component State (useState)                     │
│  ┌─────────────────────────────────────────────┐     │
│  │  SearchForm:                                │     │
│  │   • Form inputs                              │     │
│  │   • Selected airports                        │     │
│  │                                              │     │
│  │  AutocompleteInput:                          │     │
│  │   • Focus state                              │     │
│  │   • Suggestions                              │     │
│  │   • Selected index                           │     │
│  │                                              │     │
│  │  Results Page:                               │     │
│  │   • Flights list                             │     │
│  │   • Loading state                            │     │
│  │   • Sort preference                          │     │
│  └─────────────────────────────────────────────┘     │
│                                                       │
│  URL State (useSearchParams)                          │
│  ┌─────────────────────────────────────────────┐     │
│  │  • origin                                    │     │
│  │  • destination                               │     │
│  │  • date                                      │     │
│  │  • passengers                                │     │
│  │  • cabinClass                                │     │
│  └─────────────────────────────────────────────┘     │
│                                                       │
│  Browser State (localStorage)                         │
│  ┌─────────────────────────────────────────────┐     │
│  │  • hasSeenSearchTip                          │     │
│  └─────────────────────────────────────────────┘     │
│                                                       │
└───────────────────────────────────────────────────────┘
```

## Data Models

```typescript
┌────────────────────────────────────────┐
│            Airport                     │
├────────────────────────────────────────┤
│  code: string                          │
│  name: string                          │
│  city: string                          │
│  country: string                       │
└────────────────────────────────────────┘

┌────────────────────────────────────────┐
│            Flight                      │
├────────────────────────────────────────┤
│  id: string                            │
│  airline: string                       │
│  airlineLogo: string                   │
│  program: string                       │
│  origin: string                        │
│  destination: string                   │
│  departureTime: string                 │
│  arrivalTime: string                   │
│  duration: string                      │
│  stops: number                         │
│  cabinClass: 'economy' |               │
│             'premium-economy' |        │
│             'business'                 │
│  pointsRequired: number                │
│  availability: number                  │
│  aircraft: string                      │
└────────────────────────────────────────┘
```

## Routing Structure

```
/                    Landing Page
│
├─ /results          Results Page
│  └─ ?origin=XXX&destination=YYY&date=...&passengers=N&cabinClass=Z
│
├─ /_not-found       404 Page (automatic)
│
└─ /api              (Future API routes)
   ├─ /airports
   │  └─ /search     GET - Airport search
   │
   └─ /flights
      └─ /search     POST - Flight search
```

## Styling Architecture

```
┌──────────────────────────────────────────────┐
│            TailwindCSS Layers                │
├──────────────────────────────────────────────┤
│                                              │
│  Base Layer                                  │
│  • CSS Reset                                 │
│  • Global styles                             │
│  • Font imports                              │
│                                              │
│  Components Layer                            │
│  • (Currently empty - using utilities)       │
│                                              │
│  Utilities Layer                             │
│  • Custom animations (fadeIn, slideUp)       │
│  • Text balance                              │
│  • All Tailwind utilities                    │
│                                              │
│  Custom Styles (globals.css)                 │
│  • Date picker theming                       │
│  • Scrollbar styling                         │
│  • CSS variables                             │
│                                              │
└──────────────────────────────────────────────┘
```

## Performance Optimization

```
┌────────────────────────────────────────────────┐
│         Performance Strategies                 │
├────────────────────────────────────────────────┤
│                                                │
│  1. Code Splitting                             │
│     • Dynamic import for GlobeScene            │
│     • Route-based splitting (automatic)        │
│                                                │
│  2. Static Generation                          │
│     • Landing page pre-rendered                │
│     • HTML served from CDN                     │
│                                                │
│  3. Tree Shaking                               │
│     • Unused code removed                      │
│     • Import only needed components            │
│                                                │
│  4. Font Optimization                          │
│     • next/font for Google Fonts               │
│     • Self-hosted, optimized                   │
│                                                │
│  5. CSS Optimization                           │
│     • Purged unused Tailwind classes           │
│     • Minified CSS                             │
│                                                │
│  6. Three.js Optimization                      │
│     • Low polygon count                        │
│     • RequestAnimationFrame                    │
│     • Transparent background (no render)       │
│                                                │
└────────────────────────────────────────────────┘
```

## Build Process

```
┌─────────────────────────────────────────────┐
│         Build Pipeline                      │
├─────────────────────────────────────────────┤
│                                             │
│  1. TypeScript Compilation                  │
│     • Type checking                         │
│     • .ts/.tsx → .js                        │
│                                             │
│  2. Next.js Build                           │
│     • Route optimization                    │
│     • Static page generation                │
│     • API routes setup                      │
│                                             │
│  3. Webpack Bundling                        │
│     • Module bundling                       │
│     • Code splitting                        │
│     • Tree shaking                          │
│                                             │
│  4. CSS Processing                          │
│     • Tailwind compilation                  │
│     • PostCSS processing                    │
│     • Minification                          │
│                                             │
│  5. Asset Optimization                      │
│     • Image optimization (future)           │
│     • Font optimization                     │
│                                             │
│  6. Output Generation                       │
│     • .next/ directory                      │
│     • Static HTML                           │
│     • Chunks                                │
│     • Manifests                             │
│                                             │
└─────────────────────────────────────────────┘
```

## Deployment Architecture

```
┌───────────────────────────────────────────────────────┐
│                 Production Deployment                 │
├───────────────────────────────────────────────────────┤
│                                                       │
│  ┌─────────────┐                                      │
│  │   Git Repo  │                                      │
│  └──────┬──────┘                                      │
│         │                                             │
│         │ Push to branch                              │
│         ▼                                             │
│  ┌─────────────────┐                                  │
│  │  Vercel/Netlify │                                  │
│  │  • Auto build   │                                  │
│  │  • Deploy       │                                  │
│  └──────┬──────────┘                                  │
│         │                                             │
│         │ Distribute to                               │
│         ▼                                             │
│  ┌─────────────────────────────────────┐              │
│  │           CDN Edge Network          │              │
│  │  • Static assets                    │              │
│  │  • Pre-rendered pages               │              │
│  │  • Edge caching                     │              │
│  └──────┬──────────────────────────────┘              │
│         │                                             │
│         │ Serve to                                    │
│         ▼                                             │
│  ┌─────────────┐                                      │
│  │   Users     │                                      │
│  └─────────────┘                                      │
│                                                       │
└───────────────────────────────────────────────────────┘
```

## Technology Stack Visual

```
┌──────────────────────────────────────────────┐
│            Frontend Stack                    │
├──────────────────────────────────────────────┤
│                                              │
│  ┌────────────────────────────────────┐     │
│  │        React 18                    │     │
│  │  • Client components               │     │
│  │  • Hooks (useState, useEffect)     │     │
│  │  • Suspense                        │     │
│  └────────────────────────────────────┘     │
│                                              │
│  ┌────────────────────────────────────┐     │
│  │       Next.js 14                   │     │
│  │  • App Router                      │     │
│  │  • Server/Client Components        │     │
│  │  • Static Generation               │     │
│  │  • Dynamic Imports                 │     │
│  └────────────────────────────────────┘     │
│                                              │
│  ┌────────────────────────────────────┐     │
│  │       TypeScript 5                 │     │
│  │  • Type safety                     │     │
│  │  • Interfaces                      │     │
│  │  • Strict mode                     │     │
│  └────────────────────────────────────┘     │
│                                              │
│  ┌────────────────────────────────────┐     │
│  │       TailwindCSS 3                │     │
│  │  • Utility classes                 │     │
│  │  • Custom theme                    │     │
│  │  • Responsive design               │     │
│  └────────────────────────────────────┘     │
│                                              │
│  ┌────────────────────────────────────┐     │
│  │       Three.js                     │     │
│  │  • React Three Fiber               │     │
│  │  • Drei helpers                    │     │
│  │  • 3D animations                   │     │
│  └────────────────────────────────────┘     │
│                                              │
└──────────────────────────────────────────────┘
```

## Summary

This architecture provides:

1. **Scalability**: Easy to add new features and pages
2. **Maintainability**: Clean separation of concerns
3. **Performance**: Optimized build and runtime
4. **Type Safety**: Full TypeScript coverage
5. **Accessibility**: Built-in from the start
6. **Responsive**: Mobile-first design
7. **Modern**: Latest technologies and patterns
8. **Extensible**: Ready for API integration

The modular component structure allows for easy testing, reuse, and future enhancements.
