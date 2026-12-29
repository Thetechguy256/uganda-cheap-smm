const tg = window.Telegram && window.Telegram.WebApp;
if (tg) { tg.ready(); tg.expand(); }
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('orderBtn').addEventListener('click', () => {
  const service = document.getElementById('service').value;
  const link = document.getElementById('link').value.trim();
  const quantity = Number(document.getElementById('quantity').value);
  const message = document.getElementById('message');
  if (!service || !link || !Number.isInteger(quantity) || quantity < 1) {
    message.textContent = 'Please select a service, enter a valid link and quantity.';
    return;
  }
  message.textContent = 'Your details are ready. Order submission will be enabled after the backend and payment setup.';
  if (tg && tg.MainButton) {
    tg.MainButton.setText('Order system not connected yet');
    tg.MainButton.show();
  }
});