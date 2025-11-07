# Live Deployment Instructions

## 🚀 Deploy AwardFlight1 to Production in 5 Minutes

This guide will walk you through deploying AwardFlight1 to a live production URL.

## Option 1: Deploy with Vercel (Recommended) ⚡

Vercel is built by the creators of Next.js and offers the best Next.js support.

### Method A: Using Vercel CLI (Fastest)

```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Login to Vercel (opens browser)
vercel login

# 3. Deploy to production
vercel --prod

# That's it! You'll get a live URL like:
# https://awardflight1.vercel.app
```

### Method B: Using Vercel Dashboard

1. **Push to GitHub** (if not already):
   ```bash
   # Create repo on GitHub, then:
   git remote add origin https://github.com/yourusername/awardflight1.git
   git push -u origin feat-phase2-deploy-fix-tests-multicity-advanced-filters-calendar-alerts-3js-optimizations
   ```

2. **Import to Vercel**:
   - Go to [vercel.com/new](https://vercel.com/new)
   - Click "Import Git Repository"
   - Select your GitHub repo
   - Framework Preset: Next.js (auto-detected)
   - Click "Deploy"

3. **Wait 2 minutes** for build to complete

4. **Get your live URL**: 
   - `https://awardflight1.vercel.app`
   - Or custom domain if configured

### Vercel Configuration

Everything is already configured in `vercel.json`:
- Build command: `npm run build`
- Dev command: `npm run dev`
- Security headers included
- Framework auto-detected

## Option 2: Deploy with Netlify

### Method A: Netlify CLI

```bash
# 1. Install Netlify CLI
npm install -g netlify-cli

# 2. Login
netlify login

# 3. Initialize and deploy
netlify init
netlify deploy --prod
```

### Method B: Netlify Dashboard

1. Push to GitHub (same as above)
2. Go to [app.netlify.com/start](https://app.netlify.com/start)
3. Click "Import from Git"
4. Select your repository
5. Build settings (auto-detected):
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Click "Deploy site"

## Post-Deployment Checklist

After deployment, verify everything works:

### 1. Test Core Functionality ✅

Visit your live URL and test:
- [ ] Homepage loads with 3D globe
- [ ] Search form works
- [ ] Can submit a search
- [ ] Results page displays
- [ ] Filters work
- [ ] Calendar shows dates
- [ ] Can set a price alert
- [ ] Mobile view works

### 2. Check Performance 📊

Run Lighthouse audit:
1. Open site in Chrome
2. Press F12 (DevTools)
3. Go to "Lighthouse" tab
4. Click "Generate report"

**Target Scores:**
- Performance: 90+ ✅
- Accessibility: 95+ ✅
- Best Practices: 95+ ✅
- SEO: 100 ✅

### 3. Verify SEO 🔍

Check these URLs work:
- [ ] `https://your-domain.com/sitemap.xml`
- [ ] `https://your-domain.com/robots.txt`

View page source and verify:
- [ ] Meta title present
- [ ] Meta description present
- [ ] Open Graph tags present

### 4. Test on Devices 📱

Test on:
- [ ] Desktop Chrome
- [ ] Desktop Firefox
- [ ] Desktop Safari
- [ ] Mobile Safari (iPhone)
- [ ] Mobile Chrome (Android)
- [ ] Tablet (iPad/Android)

### 5. Monitor & Track 📈

Set up monitoring:
- [ ] Vercel Analytics (if using Vercel)
- [ ] Google Analytics (optional)
- [ ] Uptime monitoring (UptimeRobot, etc.)

## Configure Custom Domain (Optional)

### On Vercel

1. Go to Project Settings → Domains
2. Add your domain (e.g., `awardflight.com`)
3. Add DNS records as instructed:
   ```
   Type: A
   Name: @
   Value: 76.76.21.21
   
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```
4. Wait for DNS propagation (5-60 minutes)
5. SSL certificate auto-provisions

### On Netlify

1. Go to Site Settings → Domain Management
2. Add custom domain
3. Update DNS:
   ```
   Type: A
   Name: @
   Value: 75.2.60.5
   
   Type: CNAME
   Name: www
   Value: your-site.netlify.app
   ```
4. Enable HTTPS (automatic)

## Environment Variables

If you add backend services later:

### On Vercel
1. Project Settings → Environment Variables
2. Add variables:
   - `NEXT_PUBLIC_BASE_URL`: Your production URL
   - `NEXT_PUBLIC_GA_ID`: Google Analytics ID (optional)
3. Redeploy to apply

### On Netlify
1. Site Settings → Environment Variables
2. Add same variables
3. Trigger new deploy

## Troubleshooting

### Build Fails

**Check build logs** in Vercel/Netlify dashboard

Common issues:
1. **Node version**: Ensure Node 18+
   - Add `.nvmrc` file: `echo "18" > .nvmrc`
2. **Dependencies**: Ensure `package-lock.json` is committed
3. **TypeScript errors**: Run `npm run build` locally first

### Site is Slow

1. Check Lighthouse performance score
2. Verify images are optimized
3. Check 3D globe isn't causing issues
4. Review bundle size in build output

### 3D Globe Not Working

1. Check browser console for WebGL errors
2. Some browsers don't support WebGL
3. Mobile devices may need fallback
4. Consider adding error boundary

### 404 Errors

1. Verify routes in `app/` directory
2. Check file names match routes
3. Clear cache and redeploy

## Monitoring & Maintenance

### Weekly Tasks
- Check uptime monitoring
- Review analytics
- Check for security alerts

### Monthly Tasks
- Update dependencies: `npm update`
- Run Lighthouse audit
- Review performance
- Check bundle size

### Quarterly Tasks
- Major dependency updates
- Security audit
- Performance optimization
- User feedback review

## Analytics Setup (Optional)

### Google Analytics

1. Create GA4 property
2. Get Measurement ID (G-XXXXXXXXXX)
3. Add to environment variables
4. Add tracking code to `app/layout.tsx`:

```tsx
import Script from 'next/script'

{process.env.NEXT_PUBLIC_GA_ID && (
  <Script
    src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
    strategy="afterInteractive"
  />
)}
```

### Plausible Analytics

1. Sign up at plausible.io
2. Add domain
3. Add script to layout:

```tsx
<Script
  defer
  data-domain="your-domain.com"
  src="https://plausible.io/js/script.js"
/>
```

## Success Metrics

Track these metrics:
- **Traffic**: Daily active users
- **Engagement**: Searches per user
- **Performance**: Page load time
- **Errors**: Error rate
- **Conversion**: Set alerts, saved searches

## Getting Your Live URL

After deployment, you'll have:

**Vercel:**
- Auto-generated: `https://awardflight1-xyz.vercel.app`
- Production: `https://awardflight1.vercel.app`
- Custom: `https://your-domain.com` (if configured)

**Netlify:**
- Auto-generated: `https://awardflight1-xyz.netlify.app`
- Custom: `https://your-domain.com` (if configured)

## Share Your Success! 🎉

Once deployed, share on:
- Twitter/X
- LinkedIn
- Product Hunt
- Hacker News
- Reddit (r/webdev, r/nextjs)
- Your portfolio

## Support

Need help?
- Check `DEPLOYMENT.md` for detailed guide
- Review Vercel/Netlify documentation
- Open issue on GitHub
- Ask in Next.js Discord

## Final Checklist

Before announcing publicly:
- [ ] Site deployed and working
- [ ] All features tested
- [ ] Mobile optimized
- [ ] Lighthouse scores good
- [ ] SEO tags verified
- [ ] Analytics setup (optional)
- [ ] Custom domain (optional)
- [ ] Monitoring enabled
- [ ] README updated with live URL

## 🎊 You're Live!

Congratulations! AwardFlight1 is now live and ready for users.

**Don't forget to:**
1. Update README.md with your live URL
2. Share on social media
3. Get user feedback
4. Plan Phase 3 features

---

**Live URL Template:**
```
🌍 Live Site: https://awardflight1.vercel.app
📱 Mobile: Optimized ✅
⚡ Status: Live and running
🚀 Ready for users!
```

**Enjoy your live site!** ✈️
