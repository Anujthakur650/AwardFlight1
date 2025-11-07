# Award Flight Search

A modern, elegant, and minimalistic website for searching award travel flights using points or miles. Built with Next.js, TailwindCSS, and Three.js.

## Features

### Search Functionality
- **Flexible Origin & Destination Input**: Accept both city names and airport codes with real-time autocomplete suggestions
- **Date Selection**: Modern calendar component for one-way trip planning
- **Passenger Count**: Easy-to-use stepper control (1-9 passengers)
- **Cabin Class Selection**: Toggle between Economy, Premium Economy, and Business class
- **Location Swap**: Quick button to swap origin and destination

### Results Display
- **Comprehensive Flight Information**: View departure/arrival times, airlines, points required, and availability
- **Visual Recognition**: Airline logos and program identification
- **Flight Details**: Number of stops, aircraft type, and cabin class
- **Smart Sorting**: Sort results by points, duration, or number of stops
- **Responsive Layout**: Optimized for all device sizes

### Design Features
- **Minimalistic & Modern**: Clean, elegant design inspired by contemporary travel search platforms
- **3D Globe Animation**: Subtle Three.js-powered animated globe in the hero section
- **Smooth Transitions**: Fluid animations and hover effects throughout
- **Accessible**: Keyboard navigation, ARIA labels, and proper contrast ratios
- **Responsive**: Fully responsive design for desktop, tablet, and mobile

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **3D Graphics**: Three.js with React Three Fiber
- **UI Components**: Custom React components with Lucide icons
- **Date Picker**: react-datepicker

## Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd award-flight-search
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
award-flight-search/
├── app/                      # Next.js App Router pages
│   ├── layout.tsx           # Root layout with metadata
│   ├── page.tsx             # Home page with search form
│   ├── results/             # Results page
│   └── globals.css          # Global styles
├── components/              # Reusable React components
│   ├── SearchForm.tsx       # Main search form component
│   ├── AutocompleteInput.tsx # Airport autocomplete input
│   ├── DatePickerInput.tsx  # Date selection component
│   ├── PassengerSelector.tsx # Passenger count selector
│   ├── CabinClassSelector.tsx # Cabin class toggle
│   ├── FlightCard.tsx       # Flight result card
│   └── GlobeScene.tsx       # 3D globe animation
├── data/                    # Data files and utilities
│   ├── airports.ts          # Airport database and search
│   └── mockFlights.ts       # Mock flight data generator
├── public/                  # Static assets
└── [config files]           # TypeScript, Tailwind, Next.js configs
```

## API Integration

The application is designed with clear interfaces for easy API integration:

### Airport Search
Currently uses local data in `data/airports.ts`. To integrate with a real API:

1. Update the `searchAirports` function to call your airport search endpoint
2. Ensure the response matches the `Airport` interface:
```typescript
interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
}
```

### Flight Search
Currently uses mock data in `data/mockFlights.ts`. To integrate with a real API:

1. Update `app/results/page.tsx` to call your flight search endpoint
2. Ensure the response matches the `Flight` interface:
```typescript
interface Flight {
  id: string;
  airline: string;
  airlineLogo: string;
  program: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  stops: number;
  cabinClass: 'economy' | 'premium-economy' | 'business';
  pointsRequired: number;
  availability: number;
  aircraft: string;
}
```

## Customization

### Colors
Update the color palette in `tailwind.config.ts`:
```typescript
colors: {
  primary: {
    // Your custom colors
  },
}
```

### Fonts
Change the font family in `app/layout.tsx`:
```typescript
const inter = Inter({ subsets: ['latin'] })
// Replace with your preferred font
```

### 3D Effects
Modify the globe animation in `components/GlobeScene.tsx` to customize the visual effects.

## Build for Production

```bash
npm run build
npm start
```

## Deployment

This Next.js application can be deployed to:
- **Vercel** (recommended): `vercel deploy`
- **Netlify**: Connect your repository and deploy
- **Docker**: Create a Dockerfile for containerized deployment
- **Traditional hosting**: Build and serve the `.next` directory

## Accessibility

The application follows WCAG 2.1 guidelines:
- Keyboard navigation support
- ARIA labels for screen readers
- Proper color contrast ratios
- Semantic HTML structure
- Focus indicators on interactive elements

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- [ ] Award program filter dropdown
- [ ] Multi-city/round-trip search
- [ ] Price alerts and notifications
- [ ] User accounts and saved searches
- [ ] Calendar view with flexible dates
- [ ] Advanced filters (alliance, max stops, etc.)
- [ ] Real-time availability updates
- [ ] Booking integration

## License

This project is private and proprietary.

## Support

For questions or issues, please contact the development team.
