# AwardFlight1 🌍✈️

Find the best award flight deals using your points and miles. Search across multiple loyalty programs and save thousands on your next trip.

## Features ✨

### Search Capabilities
- **One-way, Round-trip, and Multi-city searches** - Plan complex trips with up to 5 flight segments
- **Flexible date calendar** - View prices across ±3 days to find the best deals
- **30+ major airports** - Search between major international hubs
- **Multiple cabin classes** - Economy, Premium Economy, Business, and First Class

### Advanced Filtering
- **Alliance filtering** - Filter by Star Alliance, SkyTeam, OneWorld, or any
- **Maximum stops** - Choose non-stop, 1 stop, 2 stops, or any
- **Layover duration control** - Set maximum acceptable layover time
- **Preferred airlines** - Select from 12+ major carriers
- **Time of day preferences** - Morning, afternoon, evening, or red-eye flights
- **Loyalty program selection** - View points required for your specific program

### Loyalty Programs Supported
- Chase Ultimate Rewards
- American Express Membership Rewards
- Capital One Miles
- AA AAdvantage
- United MileagePlus
- Delta SkyMiles
- Alaska Mileage Plan

### Smart Features
- **Best Value indicator** - Highlights flights with optimal point-to-value ratio
- **Price alerts** - Set alerts for when award prices drop (saved in browser)
- **Saved searches** - Quick access to recent searches (up to 10 stored)
- **Real-time availability** - High, medium, or low availability indicators
- **Detailed flight information** - Aircraft type, amenities, baggage allowance

### User Experience
- **Interactive 3D globe** - Beautiful Three.js globe animation on homepage
- **Responsive design** - Optimized for desktop, tablet, and mobile
- **Fast loading** - Skeleton loaders and optimistic UI updates
- **Accessibility** - ARIA labels and keyboard navigation support
- **SEO optimized** - Meta tags, sitemap, and structured data

## Tech Stack 🛠️

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **3D Graphics**: Three.js with React Three Fiber
- **State Management**: Zustand
- **Forms**: React Hook Form with Zod validation
- **Date Handling**: date-fns
- **Icons**: Lucide React
- **Testing**: Jest with React Testing Library

## Getting Started 🚀

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd project

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run test         # Run tests
npm run test:watch   # Run tests in watch mode
```

## Project Structure 📁

```
/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Homepage with search
│   ├── search/            # Search results page
│   ├── layout.tsx         # Root layout
│   ├── sitemap.ts         # Dynamic sitemap
│   └── robots.ts          # Robots.txt
├── components/            # React components
│   ├── globe/            # Three.js globe
│   ├── search/           # Search form components
│   ├── results/          # Flight results display
│   ├── filters/          # Advanced filters
│   ├── calendar/         # Flexible date calendar
│   ├── alerts/           # Price alert modal
│   └── ui/               # Shared UI components
├── lib/                   # Utilities and API
│   ├── api/              # Mock API and data
│   ├── utils/            # Utility functions
│   └── store.ts          # Zustand store
├── types/                 # TypeScript type definitions
└── __tests__/            # Test files
```

## Key Components 🎯

### Homepage (`app/page.tsx`)
- Interactive 3D globe using Three.js
- Search form with one-way/round-trip/multi-city options
- Recent searches display
- Feature highlights

### Search Results (`app/search/page.tsx`)
- Flight results with detailed information
- Advanced filtering sidebar
- Flexible date calendar
- Sort options (Best Value, Fewest Points, etc.)
- Price alert functionality

### Globe Component (`components/globe/Globe.tsx`)
- Three.js sphere with textured continents
- Auto-rotation with user controls
- Optimized for performance

### Search Form (`components/search/SearchForm.tsx`)
- Dynamic segment management
- Airport autocomplete
- Date validation
- Cabin class selection

### Flight Card (`components/results/FlightCard.tsx`)
- Expandable flight details
- Points by loyalty program
- Layover information
- Amenities and baggage details

## State Management 📊

The application uses Zustand for global state management:

- **Search data**: Current search parameters
- **Filters**: Advanced filter selections
- **Results**: Flight search results
- **Saved searches**: Recent searches (persisted to localStorage)
- **Price alerts**: Active price alerts (persisted to localStorage)
- **Loading state**: UI loading indicators

## API Structure 🔌

Currently using mock data for demonstration. The structure is ready for real API integration:

### Endpoints (Mock)
- `searchFlights(searchData)` - Returns flight results
- `getFlexibleDates(origin, destination, date)` - Returns calendar data
- `searchAirports(query)` - Airport autocomplete

### To integrate real APIs:
1. Update functions in `lib/api/`
2. Add environment variables for API keys
3. Implement error handling and rate limiting

## Deployment 🚀

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Configure environment variables (if needed)
4. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Environment Variables

```env
NEXT_PUBLIC_BASE_URL=https://your-domain.com
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX  # Optional: Google Analytics
```

### Build Command
```bash
npm run build
```

### Performance Optimization
- Static page generation where possible
- Dynamic imports for Three.js globe
- Image optimization with Next.js Image
- Tailwind CSS purging for minimal CSS bundle

## Testing 🧪

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test -- --coverage
```

Tests cover:
- Airport search functionality
- Utility functions
- Component rendering
- State management

## Browser Support 🌐

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance 📈

Target Lighthouse Scores:
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 100

## Future Enhancements 🔮

- [ ] Real flight API integration
- [ ] User authentication
- [ ] Email/SMS price alerts
- [ ] Booking integration
- [ ] Historical price charts
- [ ] Social sharing
- [ ] Multi-language support
- [ ] Currency conversion
- [ ] Mobile app (React Native)

## Contributing 🤝

Contributions are welcome! Please feel free to submit a Pull Request.

## License 📄

MIT License - feel free to use this project for learning or commercial purposes.

## Support 💬

For issues or questions, please open an issue on GitHub.

---

Built with ❤️ using Next.js, Three.js, and TypeScript
