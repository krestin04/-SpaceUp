'use strict';
const $ = selector => document.querySelector(selector);
const counts = { family: 1, child: 0, adult: 0 };
const prices = { family: 4000, child: 1000, adult: 500 };
const names = { family: 'Семейный', child: 'Доп. детский', adult: 'Доп. взрослый' };
const formatter = new Intl.NumberFormat('ru-RU');
const amount = () => Object.keys(counts).reduce((sum, key) => sum + counts[key] * prices[key], 0);
function update() {
  for (const key of Object.keys(counts)) {
    $(`#${key}Count`).textContent = counts[key];
    $(`[data-minus="${key}"]`).disabled = counts[key] <= (key === 'family' ? 1 : 0);
  }
  document.querySelectorAll('[data-total]').forEach(el => { el.textContent = formatter.format(amount()) + ' ₽'; });
}
function show(id, step) {
  ['selection', 'details', 'payment'].forEach(name => { $(`#${name}`).hidden = name !== id; });
  ['step1', 'step2', 'step3'].forEach((name, index) => {
    const el = $(`#${name}`);
    if (index === step) el.setAttribute('aria-current', 'step'); else el.removeAttribute('aria-current');
  });
  const title = $(`#${id} h3`);
  title.setAttribute('tabindex', '-1');
  title.focus({ preventScroll: true });
  $('#checkout').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
}
document.querySelectorAll('[data-plus], [data-minus]').forEach(button => button.addEventListener('click', () => {
  const key = button.dataset.plus || button.dataset.minus;
  const change = button.dataset.plus ? 1 : -1;
  counts[key] = Math.max(key === 'family' ? 1 : 0, Math.min(999, counts[key] + change));
  update();
}));
$('#toDetails').addEventListener('click', () => show('details', 1));
$('#backSelection').addEventListener('click', () => show('selection', 0));
$('#backDetails').addEventListener('click', () => show('details', 1));
$('#details').addEventListener('submit', event => { event.preventDefault(); show('payment', 2); });
$('#pay').addEventListener('click', () => {
  $('#successName').textContent = $('#details').elements.name.value.trim();
  $('#successTickets').textContent = Object.keys(counts).filter(key => counts[key] > 0).map(key => `${names[key]} × ${counts[key]}`).join(' · ');
  $('#successTotal').textContent = formatter.format(amount()) + ' ₽';
  $('.booking-layout').classList.add('ticket-issued');
  $('#checkout').hidden = true;
  $('#success').hidden = false;
  $('#success').focus({ preventScroll: true });
  $('#success').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
});
$('#printTicket').addEventListener('click', () => window.print());
$('#restart').addEventListener('click', () => {
  $('#details').reset();
  counts.family = 1; counts.child = 0; counts.adult = 0;
  $('.booking-layout').classList.remove('ticket-issued');
  $('#success').hidden = true; $('#checkout').hidden = false;
  update(); show('selection', 0);
});
update();
