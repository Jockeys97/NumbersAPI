// public/main.js
async function fetchNumberFact(number, type) {
  // Using a CORS proxy to access the HTTP-only Numbers API from HTTPS GitHub Pages
  const proxyUrl = 'https://api.allorigins.win/raw?url=';
  const apiUrl = `http://numbersapi.com/${encodeURIComponent(number)}/${encodeURIComponent(type)}?json`;
  const url = proxyUrl + encodeURIComponent(apiUrl);
  
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return await res.json();
}

async function fetchDateFact(month, day) {
  // Using a CORS proxy to access the HTTP-only Numbers API from HTTPS GitHub Pages  
  const proxyUrl = 'https://api.allorigins.win/raw?url=';
  const apiUrl = `http://numbersapi.com/${month}/${day}/date?json`;
  const url = proxyUrl + encodeURIComponent(apiUrl);
  
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return await res.json();
}

document.getElementById('btn-number').addEventListener('click', async () => {
  const n = document.getElementById('num').value || 'random';
  const type = document.getElementById('type').value;
  const out = document.getElementById('result-number');
  out.textContent = 'Loading...';
  try {
    const data = await fetchNumberFact(n, type);
    out.textContent = data.text;
  } catch (e) {
    out.textContent = 'Error: ' + e.message;
  }
});

document.getElementById('btn-today').addEventListener('click', async () => {
  const now = new Date();
  const m = now.getMonth() + 1; // 1-12
  const d = now.getDate();      // 1-31
  const out = document.getElementById('result-today');
  out.textContent = 'Loading...';
  try {
    const data = await fetchDateFact(m, d);
    out.textContent = data.text;
  } catch (e) {
    out.textContent = 'Error: ' + e.message;
  }
});
