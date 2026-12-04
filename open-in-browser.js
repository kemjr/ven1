// ===== page-1-open-in-browser =====
// Continue opens /offer in the phone's real browser instead of TikTok's in-app browser.
// iPhone -> x-safari-https://   Android -> intent://...#Intent;scheme=https;end;
// Quiet fallback: if the pop-out didn't work (page still visible after ~1.5s), just go to page 2 normally.
// No need to edit. To change where page 1 goes, change the href on the button in index.html.
(function(){
  var btn = document.getElementById('cta');
  var left = false;
  ['pagehide','blur'].forEach(function(ev){ window.addEventListener(ev, function(){ left = true; }); });
  document.addEventListener('visibilitychange', function(){ if (document.hidden) left = true; });

  btn.addEventListener('click', function(e){
    e.preventDefault();
    var path = btn.getAttribute('href') + window.location.search;   // keeps tracking params like ttclid
    var dest = new URL(path, window.location.origin).href;
    var url = /Android/i.test(navigator.userAgent)
      ? 'intent://' + dest.replace(/^https?:\/\//,'') + '#Intent;scheme=https;end;'
      : dest.replace(/^https:\/\//,'x-safari-https://');
    try { (window.top || window).location.href = url; } catch(err){ window.location.href = url; }
    setTimeout(function(){ if (!left && !document.hidden) window.location.href = dest; }, 1500);
  });
})();
