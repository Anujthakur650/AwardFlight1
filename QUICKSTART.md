# Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Open Your Browser
Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 What You'll See

### Landing Page
- **Hero Section**: Animated 3D globe background
- **Search Form**: Complete award flight search interface
- **Feature Cards**: Three highlighted features

### Try It Out
1. Enter an origin (e.g., "New York" or "JFK")
2. Enter a destination (e.g., "London" or "LHR")
3. Select a departure date
4. Choose number of passengers (1-9)
5. Select cabin class (Economy, Premium, Business)
6. Click "Search Award Flights"

### Results Page
- View 12 mock flights
- Sort by points, duration, or stops
- See detailed flight information
- Click "View Details" on any flight card

## 📱 Features to Test

### Search Form
- **Autocomplete**: Type in origin/destination fields
- **Keyboard Nav**: Use arrow keys in autocomplete
- **Swap Button**: Click to swap origin/destination
- **Date Picker**: Click to open calendar
- **Passenger Stepper**: Use +/- buttons
- **Cabin Selector**: Toggle between classes

### Results Page
- **Back Button**: Return to search
- **Sort Dropdown**: Change sort order
- **Flight Cards**: Hover for effects
- **Responsive**: Resize browser window

### Accessibility
- **Keyboard Only**: Tab through all elements
- **Screen Reader**: Test with NVDA/JAWS
- **Zoom**: Test at 200% zoom level

## 🛠️ Available Scripts

### Development
```bash
npm run dev      # Start dev server on localhost:3000
```

### Production
```bash
npm run build    # Build optimized production bundle
npm start        # Start production server
```

### Quality Checks
```bash
npm run lint     # Run ESLint
```

## 📂 Project Structure

```
award-flight-search/
├── app/
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Landing page
│   ├── results/page.tsx     # Results page
│   └── globals.css          # Global styles
├── components/
│   ├── SearchForm.tsx       # Main search form
│   ├── FlightCard.tsx       # Flight result card
│   ├── GlobeScene.tsx       # 3D globe
│   └── [other components]
├── data/
│   ├── airports.ts          # Airport data
│   └── mockFlights.ts       # Mock flight data
└── [config files]
```

## 🎨 Customization Quick Tips

### Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: {
    500: '#0ea5e9',  // Change to your color
  },
}
```

### Modify Airport List
Edit `data/airports.ts` to add/remove airports

### Adjust Flight Mock Data
Edit `data/mockFlights.ts` to customize flight generation

### Update 3D Globe
Edit `components/GlobeScene.tsx` for different effects

## 🔧 Common Tasks

### Add New Airport
```typescript
// In data/airports.ts
{ code: 'XXX', name: 'Airport Name', city: 'City', country: 'Country' }
```

### Change Points Calculation
```typescript
// In data/mockFlights.ts
const basePoints = 25000; // Adjust base value
```

### Modify Search Form Layout
```typescript
// In components/SearchForm.tsx
// Change grid-cols-2 to grid-cols-1 for different layout
```

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
PORT=3001 npm run dev
```

### Module Not Found
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
npm run lint
# Fix any linting errors first
```

### TypeScript Errors
```bash
# Check tsconfig.json is correct
npm run build
```

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

## 🚢 Deployment

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `.next`

### Build for Production
```bash
npm run build
npm start
```

## 💡 Tips

- Use browser DevTools to inspect components
- Check console for any warnings
- Test on mobile devices or emulator
- Try keyboard-only navigation
- Test with screen reader
- Check performance in Lighthouse

## 🎓 Next Steps

1. Replace mock data with real API
2. Add user authentication
3. Implement booking integration
4. Add more airlines and airports
5. Create user dashboard
6. Add price alerts feature

## 📞 Need Help?

Check the following files:
- `README.md` - Full documentation
- `FEATURES.md` - Feature details
- `.env.example` - Environment setup

Happy coding! ✈️
