(() => {
'use strict';
const $ = s => document.querySelector(s);
const root = document.documentElement;
// contents
document.querySelectorAll('[data-open]').forEach(b => b.onclick = () => { const d = $('#' + b.dataset.open); d.showModal(); const c = d.querySelector('[aria-current]'); d.scrollTop = c ? c.offsetTop - d.clientHeight / 2 : 0; });
document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); }));
// theme and size
const th = $('#theme'), name = () => { if (th) { th.title = root.dataset.theme === 'night' ? 'День' : 'Ночь'; th.setAttribute('aria-label', th.title); } }; name();
if (th) th.onclick = () => { root.dataset.theme = root.dataset.theme === 'night' ? 'day' : 'night'; try { localStorage.pov_theme = root.dataset.theme; } catch (e) {} name(); };
const SIZES = ['1rem', '1.125rem', '1.25rem', '1.375rem'];
if ($('#size')) $('#size').onclick = () => { const now = getComputedStyle(root).getPropertyValue('--size').trim(), n = SIZES[(SIZES.indexOf(now) + 1) % SIZES.length]; const at = here(); root.style.setProperty('--size', n); try { localStorage.pov_text = n; } catch (e) {} if (at) go(at); };
// the paragraph at the top of the window stays there when the text size changes
const under = () => ($('.bar') ? $('.bar').offsetHeight : 0) + 20; // the bar stays on top
const main = $('main[data-slug]'), art = $('article.text'), ps = main ? [...art.children] : [];
const here = () => { if (!main) return 0; let i = ps.findIndex(p => p.getBoundingClientRect().bottom > under()); return i < 0 ? ps.length - 1 : i; };
const go = i => ps[i] && scrollTo({ top: ps[i].getBoundingClientRect().top + scrollY - under() - 4 });
// the recorder: the reader presses the button, and the lines are heard one by one
document.querySelectorAll('.rec').forEach(r => { const b = r.querySelector('button'), clock = r.querySelector('time'), ls = [...r.querySelectorAll('.line')]; r.classList.add('wait'); b.hidden = false;
  b.onclick = () => { b.hidden = true; let s = 0, i = 0; const next = () => { ls[i++].classList.add('on'); if (i < ls.length) setTimeout(next, 1300); else clearInterval(run); }, run = setInterval(() => { clock.textContent = '0:' + String(++s).padStart(2, '0'); }, 1000); next(); }; });
})();
