# Forward Proxy Service

A forward proxy service that proxies all incoming requests to a backend service while keeping the original URL intact. Designed to be deployed on Vercel as a serverless application.

## How It Works

- Receives all HTTP/HTTPS requests
- Proxies requests to the target backend service (preserves original URL in browser)
- Forwards all HTTP methods (GET, POST, PUT, DELETE, etc.)
- Works with any URL path or query parameters
- Maintains proper forwarding headers (X-Forwarded-For, X-Forwarded-Proto, X-Forwarded-Host)

## Local Development

1. Install dependencies:
```bash
npm install
```

2. Run the server:
```bash
npm start
```

The service will start on `http://localhost:3000`. Any request to this server will be proxied to the backend while keeping your URL the same.

### Environment Variables

- `TARGET_URL` - The backend URL to proxy requests to (default: `https://all-about-bows-627734802355.us-west1.run.app`)
- `PORT` - The port to run the proxy server on (default: `3000`)

Example:
```bash
TARGET_URL=https://your-backend.com npm start
```

## Deployment to Vercel

### Option 1: Using Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

### Option 2: GitHub Integration

1. Push this repository to GitHub
2. Connect your GitHub account to Vercel
3. Import this repository
4. Vercel will automatically detect the configuration and deploy

### Option 3: Direct Upload

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New" → "Project"
3. Upload this folder
4. Click "Deploy"

## Configuration

The service uses `vercel.json` to define:
- **Build**: Uses Node.js runtime
- **Routes**: All requests (`/*`) are routed to `api/redirect.js`
- **Redirect Target**: Hardcoded to `https://www.google.com`

## DNS Setup

After deploying to Vercel:

1. Vercel will provide you with a domain (e.g., `your-app.vercel.app`)
2. Configure your DNS to point to this Vercel deployment
3. All traffic will be redirected to www.google.com

### Example DNS Configuration

If your domain is `example.com`:
- Add a `CNAME` record pointing to `your-app.vercel.app`
- Or use a `URL Redirect` service if your DNS provider supports it

## Modifying the Target

To change the redirect target from www.google.com to another URL:

Edit `api/redirect.js` and change:
```javascript
res.redirect(301, 'https://www.google.com');
```

To your desired URL.

## Status Codes

- **301**: Permanent redirect (will be cached by browsers)
- To use temporary redirect (302): Change the code in `api/redirect.js`

## Testing

```bash
# Test locally
curl -I http://localhost:3000/any/path?query=value

# Test after deployment
curl -I https://your-domain.vercel.app/any/path?query=value
```

Both should return a 301 status code with `Location: https://www.google.com` header.
