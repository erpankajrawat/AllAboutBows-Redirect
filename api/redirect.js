const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const PORT = process.env.PORT || 3000;
const TARGET_URL = process.env.TARGET_URL || 'https://all-about-bows-dev-fire-411728892495.us-west1.run.app';

// Forward proxy middleware - keeps the original URL but proxies the request
app.use(
  createProxyMiddleware({
    target: TARGET_URL,
    changeOrigin: true,
    pathRewrite: {},
    onProxyReq: (proxyReq, req, res) => {
      // Ensure proper headers for proxying
      proxyReq.setHeader('X-Forwarded-For', req.ip);
      proxyReq.setHeader('X-Forwarded-Proto', req.protocol);
      proxyReq.setHeader('X-Forwarded-Host', req.hostname);
    },
    onError: (err, req, res) => {
      console.error('Proxy error:', err);
      res.status(503).json({ error: 'Service unavailable' });
    },
  })
);

// Start server
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Forward proxy service listening on port ${PORT}`);
    console.log(`Proxying requests to: ${TARGET_URL}`);
  });
}

module.exports = app;
