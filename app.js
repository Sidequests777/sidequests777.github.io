// Bill Split: everything stays on the phone; nothing is sent or stored.
const T = {
  he: { title: 'חלוקת חשבון', bill: 'סכום החשבון', tip: 'טיפ', people: 'אנשים', round: 'לעגל כל חלק כלפי מעלה',
        each: 'כל אחד משלם', tipTotal: 'טיפ', total: 'סה״כ', privacy: 'פרטיות' },
};
const lang = navigator.language.startsWith('he') || navigator.language.startsWith('iw') ? 'he' : 'en';
if (T[lang]) {
  document.documentElement.lang = lang;
  document.documentElement.dir = 'rtl';
  document.querySelectorAll('[data-t]').forEach(el => { el.textContent = T[lang][el.dataset.t]; });
  document.title = T[lang].title;
}

const $ = id => document.getElementById(id);
let people = 2;

// shares in cents, so rounding never loses or invents money
function split(bill, tipPct, n, roundUp) {
  const total = Math.round(bill * 100 * (1 + tipPct / 100));
  const each = roundUp ? Math.ceil(total / n / 100) * 100 : Math.ceil(total / n);
  return { each: each / 100, tip: (total - Math.round(bill * 100)) / 100, total: total / 100 };
}

function render() {
  const r = split(Number($('bill').value) || 0, Number($('tip').value), people, $('round').checked);
  $('tipOut').textContent = $('tip').value + '%';
  $('people').textContent = people;
  $('each').textContent = r.each.toFixed(2);
  $('tipTotal').textContent = r.tip.toFixed(2);
  $('total').textContent = r.total.toFixed(2);
}

$('less').onclick = () => { people = Math.max(1, people - 1); render(); };
$('more').onclick = () => { people = Math.min(50, people + 1); render(); };
['bill', 'tip', 'round'].forEach(id => $(id).addEventListener('input', render));
render();

// self-check: 100 + 10% between 3 = 36.67 each (cents rounded up so the shares cover the total)
console.assert(split(100, 10, 3, false).each === 36.67 && split(100, 10, 3, true).each === 37, 'split');

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
