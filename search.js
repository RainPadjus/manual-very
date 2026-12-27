(() => {
'use strict';
const q = document.getElementById('q'), out = document.getElementById('found'), count = document.getElementById('count'); let data = null, timer;
const norm = s => s.toLowerCase().replace(/ё/g, 'е');
const load = async () => { if (!data) { const r = await fetch('index.json'); if (!r.ok) throw Error(r.status); data = await r.json(); } return data; };
async function run() {
  const w = norm(q.value.trim()); out.textContent = ''; count.textContent = ''; history.replaceState(null, '', w ? '?q=' + encodeURIComponent(q.value.trim()) : location.pathname); if (w.length < 2) return;
  let d; try { d = await load(); } catch (e) { count.textContent = 'Поиск не загрузился. Проверь связь и обнови страницу.'; return; }
  let n = 0; for (const c of d) { let h = ''; for (const p of c.p) { if (p.h) h = p.h; const i = norm(p.x).indexOf(w); if (i < 0) continue; if (++n > 60) continue;
    const a = document.createElement('a'), li = document.createElement('li'), s = document.createElement('p'), m = document.createElement('mark'), from = Math.max(0, i - 70);
    a.textContent = c.t; a.href = c.s + '.html' + (h ? '#' + h : '') + (h ? '' : '#') + ':~:text=' + encodeURIComponent(p.x.substr(i, w.length)); m.textContent = p.x.substr(i, w.length);
    s.append((from ? '…' : '') + p.x.slice(from, i), m, p.x.substr(i + w.length, 110) + '…'); li.append(a, s); out.append(li); } }
  count.textContent = n ? (n > 60 ? `Найдено ${n}, показаны первые 60` : `Найдено: ${n}`) : 'Ничего не нашлось. Попробуй часть слова: поиск не знает падежей.';
}
q.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(run, 180); }); document.getElementById('find').addEventListener('submit', e => { e.preventDefault(); run(); });
const p = new URLSearchParams(location.search).get('q'); if (p) { q.value = p; run(); } else q.focus();
})();
