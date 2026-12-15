(function () {
  var AI = [{"platform": "ChatGPT", "kind": "local", "named": 5, "of": 6}, {"platform": "ChatGPT", "kind": "specialist", "named": 0, "of": 8}, {"platform": "Claude", "kind": "local", "named": 5, "of": 6}, {"platform": "Claude", "kind": "specialist", "named": 1, "of": 8}, {"platform": "Gemini", "kind": "local", "named": 6, "of": 6}, {"platform": "Gemini", "kind": "specialist", "named": 0, "of": 8}, {"platform": "Perplexity", "kind": "local", "named": 6, "of": 6}, {"platform": "Perplexity", "kind": "specialist", "named": 0, "of": 8}, {"platform": "Google AI Mode", "kind": "local", "named": 5, "of": 6}, {"platform": "Google AI Mode", "kind": "specialist", "named": 0, "of": 8}];
  var CLICKS = [{"q": "eye test near me", "usd": 12.26}, {"q": "optometrist north sydney", "usd": 5.85}, {"q": "optometrist near me", "usd": 5.24}, {"q": "orthokeratology", "usd": 3.68}, {"q": "myopia control", "usd": 2.67}];
  var F = '"Schibsted Grotesk", system-ui, Arial, sans-serif', INK = '#0f1614', INK2 = '#45524e', GREEN = '#006950', LINE = '#d3dbdd', RUST = '#9a4a2a';
  var axisText = { labelFontFamily: F, labelFontSize: 15, labelFill: INK, labelOpacity: 1, labelFontWeight: 500, line: false, tick: false, title: false, grid: false };
  function ai(el) {
    var w = el.clientWidth, narrow = w < 620;
    var data = AI.map(function (d) { return { engine: d.platform, kind: d.kind === 'local' ? 'Questions about a place' : 'Questions about a service', share: d.named / d.of, label: d.named + ' of ' + d.of }; });
    var c = new G2.Chart({ container: el, autoFit: true, height: narrow ? 420 : 380 });
    c.options({
      type: 'interval', data: data, animate: false, paddingLeft: narrow ? 118 : 150, paddingRight: 70,
      coordinate: { transform: [{ type: 'transpose' }] },
      encode: { x: 'engine', y: 'share', color: 'kind', series: 'kind' },
      transform: [{ type: 'dodgeX' }],
      scale: { y: { domain: [0, 1] }, x: { padding: 0.3 }, series: { paddingInner: 0.12 }, color: { domain: ['Questions about a place', 'Questions about a service'], range: [GREEN, RUST] } },
      style: { minHeight: 3 },
      axis: { x: Object.assign({}, axisText), y: false },
      legend: { color: { position: 'top', layout: { justifyContent: 'flex-start' }, itemLabelFontFamily: F, itemLabelFontSize: 14, itemLabelFill: INK, itemMarker: 'square' } },
      labels: [{ text: 'label', position: 'right', textAlign: 'left', dx: 8, fontFamily: F, fontSize: 14, fontWeight: 600, fill: INK, fillOpacity: 1 }],
      interaction: { elementHighlight: false, tooltip: false }
    });
    return c.render();
  }
  function clicks(el) {
    var narrow = el.clientWidth < 620;
    var c = new G2.Chart({ container: el, autoFit: true, height: 270 });
    c.options({
      type: 'interval', data: CLICKS, animate: false, paddingLeft: narrow ? 176 : 200, paddingRight: 78, insetRight: 0,
      coordinate: { transform: [{ type: 'transpose' }] },
      encode: { x: 'q', y: 'usd', color: function (d) { return d.q === 'orthokeratology' ? 'a' : 'b'; } },
      scale: { x: { padding: 0.35 }, y: { domain: [0, 12.26], nice: false }, color: { domain: ['a', 'b'], range: [GREEN, INK2] } },
      axis: { x: Object.assign({}, axisText, narrow ? { labelFontSize: 14 } : {}), y: false }, legend: false,
      labels: [{ text: function (d) { return 'US$' + d.usd.toFixed(2); }, position: 'right', textAlign: 'left', dx: 8, fontFamily: F, fontSize: 14, fontWeight: 600, fill: INK, fillOpacity: 1 }],
      interaction: { elementHighlight: false, tooltip: false }
    });
    return c.render();
  }
  var jobs = [['chart-ai', ai, 420], ['chart-clicks', clicks, 270]], started = false;
  function go() {
    if (started) return; started = true;
    var s = document.createElement('script'); s.src = 'assets/js/g2.min.js';
    s.onload = function () { (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () { jobs.forEach(function (j) { var el = document.getElementById(j[0]); el.style.minHeight = ''; j[1](el); }); document.documentElement.setAttribute('data-charts', 'ready'); }); };
    s.onerror = function () { jobs.forEach(function (j) { document.getElementById(j[0]).style.display = 'none'; }); };
    document.head.appendChild(s);
  }
  jobs.forEach(function (j) { var el = document.getElementById(j[0]); el.style.display = 'block'; el.style.minHeight = (j[0] === 'chart-ai' && el.clientWidth >= 620 ? 380 : j[2]) + 'px'; });
  if ('IntersectionObserver' in window) {
    var o = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { o.disconnect(); go(); } }, { rootMargin: '1200px' });
    jobs.forEach(function (j) { o.observe(document.getElementById(j[0])); });
  } else go();
})();
