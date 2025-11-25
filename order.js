// ====== CONFIG — set your Apps Script Web App URL here ======
const WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbw84ulnwldbxAey-efmB0IWEd6mmP5LjD6Yao5YwlGNQAzumU4NbzBQEucCJj5Sgpy2/exec'; // e.g. https://script.google.com/macros/s/XXXXX/exec
// ===========================================================

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('order-form');
  const result = document.getElementById('order-result');

  const delivery = document.getElementById('delivery_option');
  const customWrapper = document.getElementById('custom-time-wrapper');
  delivery.addEventListener('change', () => {
    customWrapper.style.display = (delivery.value === 'custom') ? 'block' : 'none';
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    result.textContent = 'Placing order...';
    const fd = new FormData(form);
    const body = {};
    fd.forEach((v,k) => body[k] = v);
    body.action = 'createOrder';
    try {
      const res = await fetch(WEB_APP_URL, {
        method:'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(body)
      });
      const json = await res.json();
      if (json.ok) {
        result.textContent = `Order placed: ${json.orderId}\nPlease save this Order ID. Invoice sent to email if provided.`;
        form.reset();
      } else {
        result.textContent = 'Error: ' + (json.error || 'Unknown');
      }
    } catch (err) {
      result.textContent = 'Network error: ' + err.toString();
    }
  });

  // Order Lookup
  const lookupForm = document.getElementById('lookup-form');
  const lookupResult = document.getElementById('lookup-result');
  lookupForm.addEventListener('submit', async e => {
    e.preventDefault();
    const id = document.getElementById('lookup-id').value.trim();
    if (!id) return;
    lookupResult.textContent = 'Loading...';
    try {
      const res = await fetch(WEB_APP_URL + '?action=getOrder&orderId=' + encodeURIComponent(id));
      const json = await res.json();
      if (json.ok) {
        lookupResult.textContent = JSON.stringify(json.order, null, 2);
      } else {
        lookupResult.textContent = 'Error: ' + (json.error || 'Not found');
      }
    } catch (err) {
      lookupResult.textContent = 'Network error: ' + err.toString();
    }
  });
});
