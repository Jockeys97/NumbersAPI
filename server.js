// server.js
// Minimal Express server that proxies requests to NumbersAPI
// to avoid mixed-content/CORS issues when serving over HTTPS or locally.

const express = require('express');
const app = express();
const path = require('path');

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Simple healthcheck
app.get('/api/health', (req, res) => res.json({ ok: true }));

// Proxy: number facts (trivia|math|year) -> /api/number/:n/:type?
app.get('/api/number/:n/:type?', async (req, res) => {
  try {
    const { n, type } = req.params;
    const t = type || 'trivia'; // default
    const qs = new URLSearchParams({
      json: 'true',
      notfound: 'default',
      default: 'No fact available.'
    }).toString();

    const upstream = `http://numbersapi.com/${encodeURIComponent(n)}/${encodeURIComponent(t)}?${qs}`;
    const r = await fetch(upstream);
    const data = await r.json();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Proxy: date facts -> /api/date/:month/:day
app.get('/api/date/:month/:day', async (req, res) => {
  try {
    const { month, day } = req.params;
    const qs = new URLSearchParams({ json: 'true' }).toString();
    const upstream = `http://numbersapi.com/${encodeURIComponent(month)}/${encodeURIComponent(day)}/date?${qs}`;
    const r = await fetch(upstream);
    const data = await r.json();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ NumbersAPI demo running at http://localhost:${PORT}`);
});
