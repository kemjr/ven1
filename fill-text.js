// ===== page-1-open-in-browser =====
// Fills every [data-text="page-1-open-in-browser.title"]-style element from /config.js.
// Keys may contain hyphens. No need to edit.
(function(){
  var c = window.SITE_CONFIG || {};
  document.querySelectorAll('[data-text]').forEach(function(el){
    var v = el.getAttribute('data-text').split('.').reduce(function(o,k){ return o && o[k]; }, c);
    if (typeof v === 'string') el.textContent = v;
  });
  var t = document.querySelector('h1'); if (t && t.textContent) document.title = t.textContent.replace(/\s+/g,' ');
})();
