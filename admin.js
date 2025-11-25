// ====== CONFIG — set your Apps Script Web App URL and ADMIN TOKEN here ======
const WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbw84ulnwldbxAey-efmB0IWEd6mmP5LjD6Yao5YwlGNQAzumU4NbzBQEucCJj5Sgpy2/exec';
const ADMIN_TOKEN = 'admintoken_3f9b7a2d5c8e1f4a6b0c9d2e7f1a3b5c';
// ===========================================================

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('btn-mark');
  const orderIdInput = document.getElementById('admin-order-id');
  const linkInput = document.getElementById('admin-gdrive-link');
  const notesInput = document.getElementById('admin-notes');
  const out = document.getElementById('admin-result');

  btn.addEventListener('click', async () => {
    const orderId = orderIdInput.value.trim();
    const gdriveLink = linkInput.value.trim();
    const adminNotes = notesInput.value.trim();
    if (!orderId || !gdriveLink) {
      out.textContent = 'Please provide Order ID and G-Drive link.';
      return;
    }
    out.textContent = 'Marking completed...';
    const body = { action:'markCompleted', admin_token: ADMIN_TOKEN, orderId, gdriveLink, adminNotes };
    try {
      const res = await fetch(WEB_APP_URL, {
        method:'POST',
        headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify(body)
      });
      const json = await res.json();
      if (json.ok) {
        out.textContent = 'Success: ' + (json.message || 'Marked completed.');
      } else {
        out.textContent = 'Error: ' + (json.error || 'Unknown');
      }
    } catch (err) {
      out.textContent = 'Network error: ' + err.toString();
    }
  });
});
