# Deployment Guide

## Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Test locally**:
   ```bash
   npm start
   ```
   Navigate to `http://localhost:3000` - you should be redirected to www.google.com

3. **Deploy to Vercel**:
   ```bash
   npm install -g vercel
   vercel
   ```

## Step-by-Step Vercel Deployment

### Using Vercel CLI (Recommended)

```bash
# 1. Install Vercel CLI globally
npm install -g vercel

# 2. Login to Vercel (opens browser)
vercel login

# 3. Navigate to project directory
cd allaboutbows-redirect

# 4. Deploy
vercel
```

Follow the prompts. Vercel will:
- Ask about project settings
- Build the project
- Deploy automatically
- Provide you with a URL like `https://your-app.vercel.app`

### Using GitHub (Best for CI/CD)

1. Push this repository to GitHub
2. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
3. Click "Add New" → "Project"
4. Search and select your repository
5. Click "Import"
6. Accept defaults and click "Deploy"
7. Wait for deployment to complete

## DNS Configuration

Once deployed to Vercel, configure your DNS:

### For a subdomain (e.g., redirect.example.com)

Add a `CNAME` record:
- **Name/Host**: `redirect` (or your subdomain)
- **Value**: `your-app.vercel.app`
- **TTL**: 3600

### For the root domain (e.g., example.com)

Most DNS providers don't allow `CNAME` for root domain. Options:

1. **Use `ALIAS` or `ANAME` record** (if your DNS provider supports it):
   - **Name**: `@` or root
   - **Value**: `your-app.vercel.app`

2. **Use `A` records** (pointing to Vercel's IP):
   - Vercel provides specific IPs - check your Vercel project settings

3. **Use `URL Redirect`** (simplest):
   - Redirect `example.com` to `your-app.vercel.app`

## Verification

After DNS propagation (5-30 minutes), test:

```bash
# Should show 301 redirect to google.com
curl -I https://your-domain.com

# Check response headers
curl -v https://your-domain.com 2>&1 | grep -i location
```

Expected output:
```
HTTP/2 301
location: https://www.google.com
```

## Monitoring

1. Go to your Vercel project dashboard
2. Check "Analytics" and "Deployments" tabs
3. View logs in "Functions" or "Logs" section

## Troubleshooting

### Deployment fails
- Check `vercel.json` syntax
- Ensure Node version is compatible (18.x recommended)
- Check build logs in Vercel dashboard

### DNS not working after 30 minutes
- Verify DNS records are correctly set
- Clear browser cache: `Ctrl+Shift+Delete`
- Use DNS checker: [mxtoolbox.com](https://mxtoolbox.com/dnsrecordchecker)

### Redirect not working
- Test with `curl -I`: Should show 301 status
- Check browser console for mixed content warnings
- Try incognito/private mode to avoid cached redirects

## Environment Variables

To add custom configuration later, add to `vercel.json`:

```json
"env": {
  "GOOGLE_URL": "https://www.google.com"
}
```

Then update `api/redirect.js` to use `process.env.GOOGLE_URL`.

## Security Notes

- This service performs simple HTTP redirects only
- No data is logged or stored
- Vercel provides HTTPS by default (free)
- All requests are public - no authentication

## Scaling

Vercel automatically scales based on traffic. Your redirect service:
- Handles millions of redirects per month on free tier
- Auto-scales to handle spikes
- No configuration needed
