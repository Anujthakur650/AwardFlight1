# Deployment Guide for AwardFlight1

## Prerequisites

- GitHub account
- Vercel account (recommended) or Netlify account
- Git installed locally
- Node.js 18+ installed

## Option 1: Deploy to Vercel (Recommended)

Vercel is the recommended platform as it's built by the creators of Next.js and offers the best Next.js support.

### Step 1: Push to GitHub

```bash
# If not already initialized
git init
git add .
git commit -m "Initial commit - AwardFlight1 Phase 2 complete"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/yourusername/awardflight1.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Vercel

#### Method A: Using Vercel CLI (Fastest)

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? (Select your account)
# - Link to existing project? No
# - What's your project's name? awardflight1
# - In which directory is your code located? ./
# - Want to override the settings? No

# For production deployment
vercel --prod
```

#### Method B: Using Vercel Dashboard

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import your GitHub repository
4. Vercel will auto-detect Next.js settings
5. Click "Deploy"

### Step 3: Configure Environment Variables (Optional)

If you add analytics or other services later:

1. Go to Project Settings → Environment Variables
2. Add variables:
   - `NEXT_PUBLIC_BASE_URL`: Your production URL
   - `NEXT_PUBLIC_GA_ID`: Google Analytics ID (optional)

### Step 4: Set Up Automatic Deployments

Vercel automatically sets up CI/CD:
- Push to `main` branch → Production deployment
- Push to other branches → Preview deployment
- Pull requests → Preview deployment with comment

### Your Live URL

After deployment, you'll get a URL like:
- Production: `https://awardflight1.vercel.app`
- Custom domain: Configure in Project Settings → Domains

## Option 2: Deploy to Netlify

### Step 1: Push to GitHub (same as above)

### Step 2: Deploy to Netlify

1. Go to [netlify.com](https://netlify.com) and sign in
2. Click "Add new site" → "Import an existing project"
3. Choose GitHub and select your repository
4. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Node version: 18
5. Click "Deploy site"

### Step 3: Configure Next.js Plugin

Netlify uses a plugin for Next.js support. It should auto-install, but you can verify:

```bash
# Add netlify.toml to your project
```

Create `netlify.toml`:
```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

## Post-Deployment Checklist

### 1. Verify Deployment

- [ ] Visit your production URL
- [ ] Test the 3D globe loads properly
- [ ] Test search form submission
- [ ] Test round-trip and multi-city search
- [ ] Test advanced filters
- [ ] Test flexible date calendar
- [ ] Test price alerts
- [ ] Test on mobile device
- [ ] Test in different browsers (Chrome, Firefox, Safari)

### 2. Performance Check

Run Lighthouse audit:
1. Open Chrome DevTools (F12)
2. Go to Lighthouse tab
3. Select "Desktop" or "Mobile"
4. Click "Generate report"

Target scores:
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 100

### 3. SEO Verification

- [ ] Check `https://your-domain.com/sitemap.xml` loads
- [ ] Check `https://your-domain.com/robots.txt` loads
- [ ] Verify meta tags in page source (view-source:)
- [ ] Test social media sharing (Twitter, Facebook)
- [ ] Submit sitemap to Google Search Console

### 4. Analytics Setup (Optional)

#### Google Analytics

1. Create GA4 property at [analytics.google.com](https://analytics.google.com)
2. Get your Measurement ID (G-XXXXXXXXXX)
3. Add to environment variables: `NEXT_PUBLIC_GA_ID`
4. Add Google Analytics script to `app/layout.tsx`:

```tsx
import Script from 'next/script'

export default function RootLayout({ children }) {
  return (
    <html>
      <head>
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
              `}
            </Script>
          </>
        )}
      </head>
      <body>{children}</body>
    </html>
  )
}
```

#### Plausible (Privacy-friendly alternative)

1. Create account at [plausible.io](https://plausible.io)
2. Add your domain
3. Add script to `app/layout.tsx`:

```tsx
<Script defer data-domain="your-domain.com" src="https://plausible.io/js/script.js" />
```

## Custom Domain Setup

### Vercel

1. Go to Project Settings → Domains
2. Add your domain
3. Configure DNS records as instructed
4. Wait for SSL certificate to provision (automatic)

### Netlify

1. Go to Site Settings → Domain management
2. Add custom domain
3. Update DNS records
4. Enable HTTPS (automatic)

## Monitoring & Maintenance

### 1. Uptime Monitoring

Free options:
- [UptimeRobot](https://uptimerobot.com): Check every 5 minutes
- [Statuspage](https://www.atlassian.com/software/statuspage): Public status page
- [Pingdom](https://www.pingdom.com): Free tier available

### 2. Error Tracking (Future)

When you add real API:
- [Sentry](https://sentry.io): JavaScript error tracking
- [LogRocket](https://logrocket.com): Session replay
- [Bugsnag](https://www.bugsnag.com): Error monitoring

### 3. Performance Monitoring

- Vercel Analytics (built-in for Vercel)
- Google PageSpeed Insights (free)
- WebPageTest (free, detailed)

## Troubleshooting

### Build Fails

**Issue**: TypeScript errors
```bash
# Check locally first
npm run build
```

**Issue**: Missing dependencies
```bash
# Verify package.json
npm install
npm run build
```

**Issue**: Environment variables
- Check they're set in Vercel/Netlify dashboard
- Must start with `NEXT_PUBLIC_` for client-side access

### 3D Globe Not Loading

**Issue**: WebGL not supported
- This is expected on some older browsers
- Consider adding fallback message

**Issue**: Performance issues
- Globe is dynamically imported
- Should only load on homepage
- Check Network tab in DevTools

### Slow Performance

1. Check Lighthouse scores
2. Verify images are optimized
3. Check bundle size: `npm run build` shows size info
4. Consider adding caching headers (already in vercel.json)

### Search Not Working

1. Check browser console for errors
2. Verify localStorage is enabled
3. Test in incognito mode (no extensions)
4. Check if JavaScript is enabled

## Scaling Considerations

### Current Architecture (MVP)
- Good for: 0-10k users
- Fully static, CDN-cached
- No backend required
- Very low cost (~$0 on Vercel/Netlify free tier)

### Future Scaling (With Backend)

When you add real flight API:

1. **API Route Handlers** (Next.js API routes)
   - Keep sensitive API keys on server
   - Rate limiting
   - Caching with Redis

2. **Database** (for saved searches, alerts)
   - Vercel Postgres
   - PlanetScale (MySQL)
   - Supabase (PostgreSQL)

3. **Authentication**
   - NextAuth.js
   - Clerk
   - Supabase Auth

4. **Caching**
   - Vercel Edge Config
   - Redis (Upstash)
   - CDN caching

5. **Background Jobs** (for alerts)
   - Vercel Cron Jobs
   - Inngest
   - QStash

## Cost Estimates

### Free Tier (Current)
- **Vercel Free**: 100GB bandwidth, unlimited sites
- **Netlify Free**: 100GB bandwidth, 300 build minutes
- **Cost**: $0/month ✅

### With Backend
- **Vercel Pro**: $20/month + usage
- **Database**: $0-25/month (depends on size)
- **Email Service**: $0-10/month (SendGrid, Resend)
- **Total**: ~$20-50/month

### High Scale (10k+ users)
- **Hosting**: $50-200/month
- **Database**: $25-100/month
- **Flight API**: Variable (depends on provider)
- **Email/SMS**: $20-100/month
- **Total**: $100-500/month

## Security Notes

### Current
- ✅ HTTPS enforced (automatic)
- ✅ Security headers configured (vercel.json)
- ✅ No sensitive data stored
- ✅ XSS protection (React escapes by default)

### When Adding Backend
- [ ] API authentication
- [ ] Rate limiting
- [ ] Input validation (server-side)
- [ ] SQL injection prevention
- [ ] CORS configuration
- [ ] Secrets management (env vars)

## Rollback Plan

### If Deployment Has Issues

**Vercel:**
```bash
# List deployments
vercel ls

# Rollback to previous
vercel rollback [deployment-url]
```

**Netlify:**
- Go to Deploys tab
- Find working deployment
- Click "Publish deploy"

### Emergency Fixes

```bash
# Hot fix on main branch
git add .
git commit -m "hotfix: critical bug"
git push origin main

# Auto-deploys in 1-2 minutes
```

## Maintenance Tasks

### Weekly
- [ ] Check uptime monitoring
- [ ] Review analytics
- [ ] Check for security alerts (GitHub Dependabot)

### Monthly
- [ ] Update dependencies: `npm update`
- [ ] Run Lighthouse audit
- [ ] Review error logs
- [ ] Check bundle size

### Quarterly
- [ ] Major dependency updates
- [ ] Feature planning
- [ ] Performance optimization
- [ ] User feedback review

## Support & Resources

### Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [Vercel Docs](https://vercel.com/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Three.js Docs](https://threejs.org/docs)

### Community
- [Next.js Discord](https://nextjs.org/discord)
- [Vercel Discord](https://vercel.com/discord)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/next.js)

### Getting Help
- GitHub Issues (your repo)
- Vercel Support (support@vercel.com)
- Community forums

## Success! 🎉

Your AwardFlight1 application is now live and ready for users!

**Next Steps:**
1. Share your URL with friends for feedback
2. Submit to Product Hunt / Hacker News
3. Add to your portfolio
4. Plan Phase 3 features
5. Celebrate! 🥳

**Live URL Template:**
```
Production: https://awardflight1.vercel.app
or: https://your-custom-domain.com
```

Remember to update the README with your actual deployment URL!
