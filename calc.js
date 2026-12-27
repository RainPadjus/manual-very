// Bayesian reckoning in odds form. The strongest item counts in full; the others are weakened by their dependence on it.
(root => {
'use strict';
const reckon = v => { const prior = v.god * v.man, f = [v.peter, v.paul, v.james, v.tomb].sort((a, b) => b - a), factor = f[0] * Math.pow(f[1] * f[2] * f[3], 1 - v.dep), odds = prior / (1 - prior) * factor; return { prior, factor, p: odds / (1 + odds) }; };
if (typeof module !== 'undefined') { module.exports = reckon; return; }
const box = document.getElementById('calc'); if (!box) return;
const num = x => String(+x.toPrecision(2)).replace('.', ',').replace(/\B(?=(\d{3})+$)/g, '\u00a0');
const pct = p => { const x = p * 100; return x >= 99.95 ? 'больше 99,9%' : x > 99 ? x.toFixed(1).replace('.', ',') + '%' : x >= 10 ? Math.round(x) + '%' : x >= .1 ? num(x) + '%' : 'один шанс из ' + String(+(1 / p).toPrecision(2)).replace(/\B(?=(\d{3})+$)/g, '\u00a0'); };
const times = x => x < 1.05 ? 'ни во сколько, всё равно' : 'в ' + num(x) + ' раз';
// key, label, from, to, start, how to show; positions run on a logarithmic scale except where marked
const logit = p => Math.log(p / (1 - p)), unlogit = x => 1 / (1 + Math.exp(-x)), id = x => x;
const P = [
  ['god', 'Есть ли Бог, который мог бы это сделать', .001, .99, .2, pct, logit, unlogit], ['man', 'Стал бы Он воскрешать именно этого человека', .00001, .5, .01, pct, logit, unlogit],
  ['peter', 'Пётр и другие рано и искренне говорят, что видели Его', 1, 1000, 10, times, Math.log, Math.exp], ['paul', 'Гонитель Павел', 1, 1000, 10, times, Math.log, Math.exp], ['james', 'Брат Иаков', 1, 100, 3, times, Math.log, Math.exp], ['tomb', 'Пустая гробница', 1, 100, 3, times, Math.log, Math.exp],
  ['dep', 'Насколько эти свидетельства зависят друг от друга', 0, 1, .5, x => Math.round(x * 100) + '%', id, id] ];
const v = {}, el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.textContent = h; return e; };
const res = el('div', 'result'); res.setAttribute('role', 'status');
const head = { god: 'До всяких свидетелей', peter: 'Во сколько раз это ожиданнее, если Он воскрес', dep: '' };
P.forEach(([k, label, a, b, start, show, to, from]) => {
  if (head[k]) box.append(el('p', 'group', head[k]));
  const l = el('label'), t = el('span', '', label), o = el('output'), i = el('input'); i.type = 'range'; i.min = 0; i.max = 1000; i.step = 1; i.dataset.k = k;
  const set = x => { v[k] = x; o.textContent = show(x); i.setAttribute('aria-valuetext', show(x)); };
  i.set = x => { i.value = Math.round(1000 * (to(x) - to(a)) / (to(b) - to(a))); set(x); };
  i.oninput = () => { set(from(to(a) + (to(b) - to(a)) * i.value / 1000)); draw(); }; i.set(start); l.append(t, o, i); box.append(l);
});
const draw = () => { const r = reckon(v); res.textContent = '';
  res.append(el('p', '', 'Начало: ' + pct(r.prior) + '. Свидетельства сдвигают его ' + (r.factor < 1.05 ? 'почти никуда' : 'в ' + num(r.factor) + ' раз') + '.'), el('p', 'sum', 'Получается ' + pct(r.p)));
  const need = (1 - r.prior) / r.prior; res.append(el('p', '', r.p >= .5 ? 'При таком начале хватило бы свидетельств, сдвигающих в ' + num(Math.max(need, 1)) + ' раз.' : 'Чтобы стало больше половины, при таком начале свидетельства должны сдвигать в ' + num(need) + ' раз.')); };
box.append(res); draw();
})(typeof window === 'undefined' ? global : window);
