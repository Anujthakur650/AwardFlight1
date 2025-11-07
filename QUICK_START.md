# AwardFlight1 - Quick Start Guide

## 🚀 Get Running in 2 Minutes

### Prerequisites
- Node.js 18+ installed
- Git installed

### Local Development

```bash
# 1. Clone and setup
git clone <your-repo-url>
cd project

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### What You'll See

1. **Homepage** with:
   - Interactive 3D globe (auto-rotating)
   - Search form with one-way/round-trip/multi-city toggle
   - Feature highlights
   - Recent searches (if any)

2. **Search for flights**:
   - Enter origin (e.g., "JFK" or "New York")
   - Enter destination (e.g., "LAX" or "Los Angeles")
   - Select date
   - Choose passengers and cabin class
   - Click "Search Award Flights"

3. **View Results**:
   - See mock flight results
   - Try different sort options
   - Expand flight details
   - Set price alerts
   - Use advanced filters
   - Check flexible date calendar

### Quick Commands

```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Run production build
npm run test         # Run tests
npm run lint         # Check code quality
```

## 📦 Deploy to Vercel (1 Minute)

### Option 1: Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy to production
vercel --prod
```

You'll get a URL like: `https://awardflight1.vercel.app`

### Option 2: Vercel Dashboard

1. Push code to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your repository
4. Click "Deploy"
5. Done! 🎉

## 🧪 Test It Out

### Try These Searches

**Example 1: Simple Round-trip**
- From: JFK (New York)
- To: LAX (Los Angeles)
- Type: Round-trip
- Date: Tomorrow
- Return: 7 days later

**Example 2: Multi-city**
- Flight 1: JFK → LHR (London)
- Flight 2: LHR → CDG (Paris)
- Flight 3: CDG → JFK
- Create an epic European adventure!

**Example 3: Luxury Travel**
- From: SFO (San Francisco)
- To: SIN (Singapore)
- Cabin: Business or First Class
- Check out those premium redemption values!

### Try These Features

1. **Advanced Filters**
   - Click "Advanced Filters" to expand
   - Filter by alliance (try "Star Alliance")
   - Adjust stops (try "Non-stop only")
   - Select preferred airlines
   - See results update in real-time

2. **Flexible Dates**
   - Check the calendar at top of results
   - See prices for ±3 days
   - Green border = lowest price
   - Click a date to update search

3. **Price Alerts**
   - Click "Set Alert" on any flight
   - Adjust target price with slider
   - Alert saved to browser
   - (Future: email/SMS notifications)

4. **Sort Options**
   - Try "Best Value" (default)
   - Switch to "Fewest Points"
   - Try "Shortest Duration"
   - Or "Fewest Stops"

## 🎨 Customize It

### Change Colors

Edit `app/globals.css`:
```css
/* Change the gradient */
.bg-gradient-to-br {
  from: your-color;
  to: your-other-color;
}
```

### Add More Airports

Edit `lib/api/airports.ts`:
```typescript
export const AIRPORTS: Airport[] = [
  // Add more airports here
  { code: 'XYZ', name: '...', city: '...', ... }
]
```

### Modify Mock Data

Edit `lib/api/mock-flights.ts`:
- Adjust pricing logic
- Change airlines
- Modify flight durations
- Update availability

## 📱 Mobile Testing

### On Your Phone
1. Start dev server: `npm run dev`
2. Find your computer's local IP (e.g., 192.168.1.100)
3. On phone, visit: `http://192.168.1.100:3000`
4. Test all features on mobile!

### Responsive Design
- Works on all screen sizes
- Touch-friendly buttons
- Mobile-optimized globe
- Swipeable calendars (future)

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
npm run dev -- -p 3001
```

### Globe Not Loading
- Check browser console for errors
- Ensure WebGL is supported
- Try different browser (Chrome recommended)
- Disable browser extensions

### Slow Performance
- Run production build: `npm run build && npm run start`
- Production is much faster than dev
- Check for browser extensions blocking scripts

### Tests Failing
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm test
```

## 💡 Pro Tips

1. **Keep It Running**: Leave dev server running while coding
2. **Hot Reload**: Changes auto-refresh browser
3. **Console Logs**: Open DevTools to see debug info
4. **Network Tab**: Watch API calls (mock data)
5. **Mobile First**: Test mobile view early and often

## 🎓 Learn More

### Next.js
- [Next.js Docs](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)

### Three.js
- [Three.js Journey](https://threejs-journey.com/)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)

### TypeScript
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [TypeScript Deep Dive](https://basarat.gitbook.io/typescript/)

## 🚀 Ready for More?

Check out:
- `README.md` - Complete feature list
- `ARCHITECTURE.md` - Technical deep dive
- `FEATURES.md` - Detailed feature specs
- `DEPLOYMENT.md` - Production deployment guide
- `CHANGELOG.md` - Version history

## 🎉 Have Fun!

You now have a fully functional award flight search engine!

Play around, break things, learn, and build something awesome.

Questions? Check the docs or open an issue on GitHub.

---

**Happy Coding!** ✈️🌍

Built with ❤️ using Next.js, Three.js, and TypeScript
