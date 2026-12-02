// 公益列車網站共用程式（不需要改；內容請改 data.js）
(function () {
  'use strict';
  var S = window.SITE || {};

  // ── 圖示（線條風，Lucide 授權 ISC） ──
  var P = {
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>',
    school: '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    bank: '<path d="M3 22h18"/><path d="M6 18v-7M10 18v-7M14 18v-7M18 18v-7"/><path d="m12 2 8 5H4z"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    play: '<polygon points="7 4 20 12 7 20 7 4" fill="currentColor"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    train: '<path d="M8 3.1V7a4 4 0 0 0 8 0V3.1"/><path d="m9 15-1-1"/><path d="m15 15 1-1"/><path d="M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z"/><path d="m8 19-2 3"/><path d="m16 19 2 3"/>',
    quote: '<path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>',
    arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    ticket: '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2M13 17v2M13 11v2"/>',
    coins: '<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>',
    star: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
    kid: '<circle cx="12" cy="6" r="4.2" fill="currentColor" stroke="none"/><path d="M4.5 22v-2.5a7.5 7.5 0 0 1 15 0V22z" fill="currentColor" stroke="none"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',
    phone: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>'
  };
  function icon(n) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + (P[n] || '') + '</svg>'; }
  window.icon = icon;

  function $(s, el) { return (el || document).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
  function fmt(n) { return Number(n).toLocaleString('en-US'); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function chk(o, f) { return S.draft && o && o.check && o.check.indexOf(f) >= 0 ? '<span class="chk">待核</span>' : ''; }
  window.U = { $: $, $$: $$, fmt: fmt, esc: esc, chk: chk };

  // ── 622 風三角旗（水彩質感） ──
  function bunting() {
    var colors = ['#F7A8A0', '#FFDC86', '#AED2D9', '#C9DDB5', '#FDC39C', '#C4DAE4', '#B3B191', '#F4B6B8'];
    var W = 1400, out = [], i = 0;
    function q(x0, y0, cx, cy, x1, y1, t) { var u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; }
    var swags = [[0, 6, 350, 40, 700, 6], [700, 6, 1050, 40, 1400, 6]];
    swags.forEach(function (s) {
      for (var k = 1; k < 9; k++) {
        var p = q(s[0], s[1], s[2], s[3], s[4], s[5], k / 9), c = colors[i++ % colors.length];
        var x = p[0], y = p[1];
        out.push('<polygon points="' + (x - 19) + ',' + y + ' ' + (x + 19) + ',' + y + ' ' + x + ',' + (y + 44) + '" fill="' + c + '"/>');
        if (i % 3 === 0) out.push('<circle cx="' + (x - 6) + '" cy="' + (y + 9) + '" r="2.2" fill="#fff" opacity=".8"/><circle cx="' + (x + 6) + '" cy="' + (y + 9) + '" r="2.2" fill="#fff" opacity=".8"/><circle cx="' + x + '" cy="' + (y + 19) + '" r="2.2" fill="#fff" opacity=".8"/>');
      }
    });
    var svg = '<svg class="bunting" viewBox="0 0 ' + W + ' 80" preserveAspectRatio="xMidYMin slice" aria-hidden="true">' +
      '<defs><filter id="wc"><feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3.5"/></filter></defs>' +
      '<path d="M0 6 Q350 40 700 6 Q1050 40 1400 6" fill="none" stroke="#8C8576" stroke-width="1.5"/>' +
      '<g filter="url(#wc)" opacity=".92">' + out.join('') + '</g></svg>';
    $$('[data-bunting]').forEach(function (el) { el.outerHTML = svg; });
  }

  // ── 共用元件 ──
  function menu() {
    var b = $('.menu-btn'), n = $('.nav');
    if (!b) return;
    b.addEventListener('click', function () { var o = n.classList.toggle('open'); b.setAttribute('aria-expanded', o); });
    $$('.nav a').forEach(function (a) { a.addEventListener('click', function () { n.classList.remove('open'); }); });
  }
  function copies() {
    $$('[data-copy]').forEach(function (b) {
      b.addEventListener('click', function () {
        var t = b.getAttribute('data-copy');
        var done = function () { var h = b.innerHTML; b.classList.add('ok'); b.innerHTML = icon('check') + '已複製'; setTimeout(function () { b.classList.remove('ok'); b.innerHTML = h; }, 1800); };
        if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, done); else { var x = document.createElement('textarea'); x.value = t; document.body.appendChild(x); x.select(); document.execCommand('copy'); x.remove(); done(); }
      });
    });
  }
  function countdown() {
    var el = $('[data-countdown]'); if (!el || !S.ceremony) return;
    var t = new Date(S.ceremony), n = new Date(); var d = Math.round((new Date(t.getFullYear(), t.getMonth(), t.getDate()) - new Date(n.getFullYear(), n.getMonth(), n.getDate())) / 86400000);
    el.innerHTML = d > 0 ? '距捐贈儀式還有 <b>' + d + '</b> 天' : (d === 0 ? '<b>今天</b>捐贈儀式' : '捐贈儀式已圓滿完成');
  }
  // YouTube 點了才載入（手機省流量）
  function videos() {
    $$('[data-yt]').forEach(function (box) {
      var id = box.getAttribute('data-yt'), list = box.getAttribute('data-list'), cap = box.getAttribute('data-cap') || '';
      var thumb = box.getAttribute('data-thumb') || id, poster = box.getAttribute('data-poster');
      box.innerHTML = '<button type="button" aria-label="播放影片：' + esc(cap) + '"><img loading="lazy" alt="" src="' + (poster || 'https://i.ytimg.com/vi/' + thumb + '/hqdefault.jpg') + '"><span class="play">' + icon('play') + '</span>' +
        (cap ? '<span class="cap">' + esc(cap) + '</span>' : '') + '</button>';
      $('button', box).addEventListener('click', function () {
        var src = list ? 'https://www.youtube-nocookie.com/embed/videoseries?list=' + list + '&autoplay=1'
                       : 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
        box.innerHTML = '<iframe src="' + src + '" title="' + esc(cap) + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
      });
    });
  }
  function lightbox() {
    var lb = document.createElement('div'); lb.className = 'lightbox'; lb.innerHTML = '<img alt="">'; document.body.appendChild(lb);
    lb.addEventListener('click', function () { lb.classList.remove('on'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') lb.classList.remove('on'); });
    $$('[data-zoom]').forEach(function (img) { img.addEventListener('click', function () { $('img', lb).src = img.src; $('img', lb).alt = img.alt; lb.classList.add('on'); }); });
  }
  function draftBar() {
    if (!S.draft) return;
    var b = document.createElement('div'); b.className = 'draftbar';
    b.textContent = '預覽版：標「待核」的數字尚未核實，正式上線前會確認並拿掉這條提示';
    document.body.insertBefore(b, document.body.firstChild);
  }
  function icons() { $$('[data-i]').forEach(function (el) { el.insertAdjacentHTML('afterbegin', icon(el.getAttribute('data-i'))); el.removeAttribute('data-i'); }); }

  // ── 姓名遮蔽：王○明、王○、周○○霞 ──
  window.maskName = function (n) {
    var c = Array.from(n);
    if (c.length <= 1) return n;
    if (c.length === 2) return c[0] + '○';
    return c[0] + c.slice(1, -1).map(function () { return '○'; }).join('') + c[c.length - 1];
  };

  // 經費占比：最大餘數法，合計剛好 100.0%
  window.pcts = function (arr) {
    var tot = arr.reduce(function (a, b) { return a + b; }, 0);
    var raw = arr.map(function (v) { return v / tot * 1000; }), fl = raw.map(Math.floor);
    var left = 1000 - fl.reduce(function (a, b) { return a + b; }, 0);
    raw.map(function (v, i) { return [v - fl[i], i]; }).sort(function (a, b) { return b[0] - a[0]; }).slice(0, left).forEach(function (x) { fl[x[1]]++; });
    return fl.map(function (v) { return (v / 10).toFixed(1); });
  };

  document.addEventListener('DOMContentLoaded', function () {
    draftBar(); bunting(); icons(); menu();
    if (window.PAGE && window.PAGE.render) window.PAGE.render();
    icons(); copies(); countdown(); videos(); lightbox();
  });
})();
