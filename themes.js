/* Rostampour SWRO NV — theme engine: 3 dark palettes, persisted, shared with the module iframe. No light mode. */
(function () {
  var P = [
    { id: 'forest', fa: 'جنگل زمردی', en: 'Enchanted Forest', meta: '#07120d' },
    { id: 'sapphire', fa: 'یاقوت کبود', en: 'Midnight Sapphire', meta: '#060c1b' },
    { id: 'terracotta', fa: 'ترکوتای سوخته', en: 'Burnt Terracotta', meta: '#110a07' }];
  function get() { var v = null; try { v = localStorage.getItem('swro-palette'); } catch (e) { } return P.some(function (p) { return p.id === v; }) ? v : 'forest'; }
  function apply(id, save) {
    if (!P.some(function (p) { return p.id === id; })) id = 'forest';
    document.documentElement.setAttribute('data-palette', id);
    if (save) { try { localStorage.setItem('swro-palette', id); } catch (e) { } }
    var m = document.querySelector('meta[name=theme-color]'); if (m) m.setAttribute('content', P.filter(function (p) { return p.id === id; })[0].meta);
    document.querySelectorAll('.pal-btn').forEach(function (b) { b.title = (document.documentElement.lang === 'en' ? 'Theme: ' : 'تم: ') + name(id); });
    return id;
  }
  function name(id) { var p = P.filter(function (x) { return x.id === id; })[0]; return document.documentElement.lang === 'en' ? p.en : p.fa; }
  function next() { var i = P.map(function (p) { return p.id; }).indexOf(get()); return P[(i + 1) % P.length].id; }
  function forceDark() { if (document.body) document.body.classList.add('dark-theme'); }
  apply(get(), false);
  document.addEventListener('DOMContentLoaded', function () {
    forceDark(); apply(get(), false);
    // light theme removed: body can never lose dark-theme
    new MutationObserver(function () { if (!document.body.classList.contains('dark-theme')) document.body.classList.add('dark-theme'); }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  });
  window.addEventListener('message', function (ev) {
    var d = ev.data || {}; if (d.rostampourPalette) apply(d.rostampourPalette, true);
  });
  window.SwroTheme = { list: P, get: get, apply: apply, next: next, name: name };
})();
