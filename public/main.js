// public/main.js
async function fetchJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return await res.json();
}

document.getElementById('btn-number').addEventListener('click', async () => {
  const n = document.getElementById('num').value || 'random';
  const type = document.getElementById('type').value;
  const out = document.getElementById('result-number');
  out.textContent = 'Carico...';
  try {
    const data = await fetchJSON(`/api/number/${encodeURIComponent(n)}/${encodeURIComponent(type)}`);
    out.textContent = `[${data.number}] (${data.type})\n${data.text}`;
  } catch (e) {
    out.textContent = 'Errore: ' + e.message;
  }
});

document.getElementById('btn-today').addEventListener('click', async () => {
  const now = new Date();
  const m = now.getMonth() + 1; // 1-12
  const d = now.getDate();      // 1-31
  const out = document.getElementById('result-today');
  out.textContent = 'Carico...';
  try {
    const data = await fetchJSON(`/api/date/${m}/${d}`);
    out.textContent = `(${data.date}) ${data.text}`;
  } catch (e) {
    out.textContent = 'Errore: ' + e.message;
  }
});
