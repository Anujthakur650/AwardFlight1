# Developer Guide

## 🏗️ Architecture Overview

### Tech Stack
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript 5.3
- **Styling**: TailwindCSS 3.4
- **3D Graphics**: Three.js 0.160 + React Three Fiber 8.15
- **UI Icons**: Lucide React 0.300
- **Date Picker**: React DatePicker 4.25

### Design Patterns
- **Server Components**: Default for better performance
- **Client Components**: Marked with 'use client' for interactivity
- **Composition**: Small, reusable components
- **Type Safety**: Full TypeScript coverage
- **Accessibility**: ARIA labels and keyboard navigation

## 📁 File Structure

```
award-flight-search/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with metadata
│   ├── page.tsx                 # Landing page (client component)
│   ├── globals.css              # Global styles + Tailwind
│   └── results/
│       └── page.tsx             # Results page (client component)
│
├── components/                   # React Components
│   ├── SearchForm.tsx           # Main search form with state
│   ├── AutocompleteInput.tsx    # Reusable autocomplete
│   ├── DatePickerInput.tsx      # Date selection wrapper
│   ├── PassengerSelector.tsx    # Passenger stepper control
│   ├── CabinClassSelector.tsx   # Cabin class toggle
│   ├── FlightCard.tsx           # Flight result card
│   └── GlobeScene.tsx           # 3D Three.js scene
│
├── data/                        # Data & Utilities
│   ├── airports.ts              # Airport database + search
│   └── mockFlights.ts           # Mock flight generator
│
├── public/                      # Static assets (empty for now)
│
└── [Config Files]
    ├── tsconfig.json            # TypeScript config
    ├── tailwind.config.ts       # Tailwind customization
    ├── next.config.js           # Next.js config
    ├── postcss.config.js        # PostCSS for Tailwind
    ├── .eslintrc.json           # ESLint rules
    ├── .gitignore               # Git ignore rules
    └── package.json             # Dependencies
```

## 🔧 Component Details

### SearchForm.tsx
**Purpose**: Main search interface on landing page

**State Management**:
- `origin` - Origin airport text
- `destination` - Destination airport text
- `departureDate` - Selected date
- `passengers` - Number of passengers
- `cabinClass` - Selected cabin class
- `selectedOrigin` - Full airport object
- `selectedDestination` - Full airport object

**Key Features**:
- Form validation before search
- URL parameter construction
- Navigation to results page
- Location swap functionality

### AutocompleteInput.tsx
**Purpose**: Reusable airport search with autocomplete

**Props**:
- `label` - Field label
- `placeholder` - Input placeholder
- `value` - Current input value
- `onChange` - Callback with value and selected airport
- `onSearch` - Function to get suggestions
- `icon` - Optional custom icon

**Features**:
- Real-time suggestions
- Keyboard navigation (arrows, enter, escape)
- Click-outside to close
- Highlighted selection

### FlightCard.tsx
**Purpose**: Display individual flight result

**Props**:
- `flight` - Flight object with all details

**Features**:
- Formatted points display
- Visual flight path
- Cabin class badge
- Hover animations
- View details button

### GlobeScene.tsx
**Purpose**: 3D animated globe background

**Implementation**:
- React Three Fiber for React integration
- Wireframe sphere with rotation
- Particle field (1000 particles)
- Orbit controls for interaction
- Dynamic import (client-side only)

**Performance**:
- Optimized geometry
- RequestAnimationFrame for smooth 60fps
- Low opacity to avoid distraction

## 🎨 Styling Approach

### TailwindCSS Usage
- **Utility-first**: Classes in JSX
- **Responsive**: Mobile-first breakpoints
- **Custom Colors**: Primary blue palette
- **Shadows**: Custom soft shadows
- **Animations**: Custom fadeIn and slideUp

### Custom CSS
Located in `app/globals.css`:
- Date picker styling
- Scrollbar customization
- Animation keyframes
- Global resets

### Design Tokens
```typescript
// Colors
primary-500: #0ea5e9
primary-600: #0284c7
slate-900: #0f172a
slate-600: #475569

// Shadows
shadow-soft: subtle elevation
shadow-soft-lg: higher elevation

// Radius
rounded-xl: 0.75rem
rounded-2xl: 1rem
rounded-3xl: 1.5rem
```

## 🔌 API Integration Points

### Current Mock Implementation

#### Airport Search
```typescript
// data/airports.ts
export const searchAirports = (query: string): Airport[] => {
  // Filter airports array
  return airports.filter(/* ... */);
};
```

**To Replace With Real API**:
```typescript
export const searchAirports = async (query: string): Promise<Airport[]> => {
  const response = await fetch(`/api/airports/search?q=${query}`);
  return response.json();
};
```

#### Flight Search
```typescript
// data/mockFlights.ts
export const generateMockFlights = (
  origin: string,
  destination: string,
  cabinClass: string,
  passengers: number
): Flight[] => {
  // Generate mock data
  return flights;
};
```

**To Replace With Real API**:
```typescript
export const searchFlights = async (params: SearchParams): Promise<Flight[]> => {
  const response = await fetch('/api/flights/search', {
    method: 'POST',
    body: JSON.stringify(params),
  });
  return response.json();
};
```

### Creating API Routes

Create `app/api/airports/search/route.ts`:
```typescript
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get('q');
  // Call external API
  const airports = await externalAirportAPI(query);
  return NextResponse.json(airports);
}
```

## 🧪 Testing Strategy

### Unit Tests (Recommended)
```typescript
// __tests__/components/AutocompleteInput.test.tsx
import { render, fireEvent } from '@testing-library/react';
import AutocompleteInput from '@/components/AutocompleteInput';

test('shows suggestions on input', () => {
  const { getByPlaceholderText, getByText } = render(
    <AutocompleteInput {...props} />
  );
  // Test implementation
});
```

### Integration Tests
- Test complete search flow
- Test navigation between pages
- Test form validation
- Test data formatting

### E2E Tests (Cypress/Playwright)
```typescript
test('user can search for flights', async ({ page }) => {
  await page.goto('/');
  await page.fill('[placeholder="City or airport"]', 'JFK');
  await page.click('text=New York');
  // Continue test
});
```

## 🚀 Performance Optimization

### Current Optimizations
1. **Static Generation**: Landing page pre-rendered
2. **Code Splitting**: Dynamic imports for Three.js
3. **Tree Shaking**: Unused code removed
4. **Image Optimization**: Next.js Image component ready
5. **Font Optimization**: Google Fonts via next/font

### Recommended Additions
1. **Caching**: Add Redis for API responses
2. **CDN**: Use Vercel Edge Network
3. **Lazy Loading**: Images and heavy components
4. **Prefetching**: Links on hover
5. **Service Worker**: Offline support

### Bundle Analysis
```bash
npm install @next/bundle-analyzer
# Update next.config.js
ANALYZE=true npm run build
```

## 🔐 Security Considerations

### Current Implementation
- **No Sensitive Data**: All mock data
- **Client-side Only**: No server secrets
- **HTTPS Ready**: For production deployment

### When Adding APIs
1. **Environment Variables**: Use `.env.local`
2. **API Keys**: Never expose in client code
3. **Rate Limiting**: Implement on API routes
4. **Input Validation**: Validate all user inputs
5. **CORS**: Configure properly for APIs

### Example Secure API Route
```typescript
// app/api/flights/search/route.ts
import { rateLimit } from '@/lib/rate-limit';

const limiter = rateLimit({ interval: 60000, uniqueTokenPerInterval: 500 });

export async function POST(request: NextRequest) {
  try {
    await limiter.check(10, 'CACHE_TOKEN');
    // Process request
  } catch {
    return new NextResponse('Rate limit exceeded', { status: 429 });
  }
}
```

## 🐛 Debugging Tips

### Next.js Debugging
```json
// .vscode/launch.json
{
  "type": "node",
  "request": "launch",
  "name": "Next.js: debug server-side",
  "runtimeExecutable": "npm",
  "runtimeArgs": ["run", "dev"],
  "console": "integratedTerminal"
}
```

### Common Issues

#### Three.js Not Rendering
- Check browser console for WebGL errors
- Ensure component is client-side only
- Verify Canvas is in viewport

#### Tailwind Classes Not Applied
- Run `npm run dev` to rebuild
- Check `tailwind.config.ts` content paths
- Verify class names are not dynamic

#### TypeScript Errors
- Run `npm run build` to see all errors
- Check `tsconfig.json` strict mode
- Ensure all imports have type definitions

## 📊 Monitoring & Analytics

### Recommended Tools
1. **Vercel Analytics**: Built-in performance monitoring
2. **Sentry**: Error tracking and reporting
3. **Google Analytics**: User behavior tracking
4. **LogRocket**: Session replay
5. **Lighthouse**: Performance audits

### Adding Vercel Analytics
```typescript
// app/layout.tsx
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

## 🔄 State Management

### Current Approach
- **Local State**: useState for component state
- **URL State**: Search params for results page
- **No Global State**: Not needed for current scope

### Future Considerations
If the app grows, consider:
1. **React Context**: For theme, user preferences
2. **Zustand**: Lightweight global state
3. **TanStack Query**: For server state caching
4. **Jotai**: Atomic state management

## 📝 Code Style Guide

### Naming Conventions
- **Components**: PascalCase (SearchForm.tsx)
- **Functions**: camelCase (searchAirports)
- **Constants**: UPPER_CASE (API_URL)
- **Types/Interfaces**: PascalCase (Airport, Flight)

### File Organization
```typescript
// 1. Imports
import { useState } from 'react';
import { Airport } from '@/data/airports';

// 2. Types/Interfaces
interface ComponentProps {
  // ...
}

// 3. Constants
const MAX_PASSENGERS = 9;

// 4. Component
export default function Component(props: ComponentProps) {
  // State
  const [state, setState] = useState();
  
  // Handlers
  const handleClick = () => {};
  
  // Render
  return <div>...</div>;
}
```

### Best Practices
1. **Small Components**: Single responsibility
2. **Type Everything**: Avoid `any`
3. **Extract Logic**: Custom hooks when needed
4. **Memoization**: Use useMemo/useCallback sparingly
5. **Comments**: Only for complex logic

## 🚢 Deployment Checklist

- [ ] Run `npm run build` successfully
- [ ] Run `npm run lint` with no errors
- [ ] Test on mobile devices
- [ ] Check accessibility with screen reader
- [ ] Test with keyboard navigation
- [ ] Verify environment variables set
- [ ] Test with production build locally
- [ ] Check bundle size is reasonable
- [ ] Verify all images have alt text
- [ ] Test error boundaries
- [ ] Check loading states work
- [ ] Verify SEO metadata
- [ ] Test in multiple browsers

## 🔧 Common Development Tasks

### Add New Component
```bash
# Create file
touch components/NewComponent.tsx

# Template
export default function NewComponent() {
  return <div>New Component</div>;
}
```

### Add New Page
```bash
# Create directory and file
mkdir -p app/new-page
touch app/new-page/page.tsx

# Template
export default function NewPage() {
  return <div>New Page</div>;
}
```

### Update Dependencies
```bash
# Check outdated
npm outdated

# Update specific
npm update next

# Update all (carefully!)
npm update
```

### Clean Build
```bash
rm -rf .next node_modules
npm install
npm run build
```

## 📚 Learning Resources

- [Next.js Docs](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- [Three.js Fundamentals](https://threejs.org/manual/)

## 💬 Contributing

When adding features:
1. Create feature branch from main
2. Follow existing code style
3. Add TypeScript types
4. Test thoroughly
5. Update documentation
6. Create pull request

## 📞 Support

For questions or issues:
- Check existing documentation
- Review code comments
- Test in isolation
- Check browser console
- Review Next.js/React docs

---

Happy developing! 🚀
