// Page 2 logic. All user-facing text comes from /config.js.
// Screen blocks below match the names in config.js, offer.html and styles.css.
(function(){
  var C = window.SITE_CONFIG;
  var $ = function(id){ return document.getElementById(id); };
  function el(tag, cls, text){ var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  // ===== step-2-question-1 =====
  // ===== step-3-question-2 =====
  // ===== step-4-question-3 =====
  // ===== step-5-question-4 =====
  // Question order. To change a question, edit the matching key in config.js.
  var Q = [
    C["step-2-question-1"],
    C["step-3-question-2"],
    C["step-4-question-3"],
    C["step-5-question-4"]
  ];
  var TOTAL = Q.length;
  var QUIZ = C.quiz || {};
  var POPUPS = C["answer-popup"] || [];
  var CALC = C["calculating"] || {};
  var RESULT = C["result-card"] || {};
  var LOADING = C["loading-redirect"] || {};
  var INTRO = C["step-1-intro"] || {};

  // ===== step-1-intro =====
  $('heroPill').textContent = INTRO.pill;
  $('heroT1').textContent = INTRO.title1;
  $('heroT2').textContent = INTRO.title2;
  $('heroLead').textContent = INTRO.lead;
  $('startBtn').textContent = INTRO.startButton;
  $('cardLabel').textContent = INTRO.card.label;
  $('cardStatus').textContent = INTRO.card.status;
  INTRO.card.rows.forEach(function(r){
    var d = el('div'); d.appendChild(el('span', null, r[0])); d.appendChild(el('b', null, r[1])); $('cardRows').appendChild(d);
  });
  $('qclose').setAttribute('aria-label', QUIZ.closeLabel);
  document.title = [INTRO.title1, INTRO.title2].filter(Boolean).join(' ');

  // ===== result-card ===== (static text; the slide is shown later)
  $('resBadge').textContent = RESULT.badge;
  $('resKicker').textContent = RESULT.kicker;
  $('resTitle').textContent = RESULT.title;
  $('resSub').textContent = RESULT.sub;
  $('picksLabel').textContent = RESULT.picksLabel;
  $('resNote').textContent = RESULT.note;
  $('howLabel').textContent = RESULT.howLabel;
  $('legal').textContent = RESULT.legal;
  var cta = $('finalCta'); cta.textContent = RESULT.button; cta.href = C.CTA_URL;
  (RESULT.how || []).forEach(function(h, i){
    var s = el('div', 'how-step'); s.appendChild(el('div', 'how-num', String(i + 1)));
    var t = el('div'); t.appendChild(el('h4', null, h.title)); t.appendChild(el('p', null, h.text)); s.appendChild(t);
    $('howCard').appendChild(s);
  });

  // ===== calculating ===== (checklist lines; the slide is shown later)
  $('calcTitle').textContent = CALC.title;
  (CALC.steps || []).forEach(function(txt){
    var s = el('div', 'calc-step'); s.appendChild(el('span', 'calc-icon')); s.appendChild(el('span', null, txt)); $('calcSteps').appendChild(s);
  });

  // ===== loading-redirect ===== (text; the overlay is shown later)
  $('loadingText').textContent = LOADING.text;
  $('loadingSub').textContent = LOADING.sub;

  // ---- shared state for the quiz card ----
  var current = 0, answers = [], selected = null, timers = [];
  var overlay = $('overlay'), qcard = $('qcard');

  function later(fn, ms){ timers.push(setTimeout(fn, ms)); }
  function clearTimers(){ timers.forEach(clearTimeout); timers = []; }
  function showSlide(id){
    ['slideQ','slideCalc','slideResult'].forEach(function(s){ $(s).classList.toggle('active', s === id); });
    document.querySelector('.qbody').scrollTop = 0;
  }
  function setProgress(n){
    $('barFill').style.width = Math.min(100, Math.round(n / TOTAL * 100)) + '%';
  }
  function open(){ overlay.classList.add('open'); overlay.setAttribute('aria-hidden','false'); document.body.style.overflow = 'hidden'; }
  function close(){ overlay.classList.remove('open'); overlay.setAttribute('aria-hidden','true'); document.body.style.overflow = ''; }

  // ===== step-2-question-1 =====
  // ===== step-3-question-2 =====
  // ===== step-4-question-3 =====
  // ===== step-5-question-4 =====
  // Shared renderer. Fills #slideQ from the active question key in config.js.
  function renderQuestion(){
    var q = Q[current];
    $('qText').textContent = q.text; $('qSub').textContent = q.sub || '';
    $('stepLabel').textContent = (QUIZ.stepLabel || '').replace('{n}', current + 1).replace('{total}', TOTAL);
    setProgress(current + 1);
    var wrap = $('options'); wrap.innerHTML = ''; wrap.className = 'options ' + (q.layout === 'grid' ? 'grid' : 'stack');
    selected = null; $('confirm').classList.remove('show');
    var next = $('nextBtn'); next.disabled = true; next.textContent = current === TOTAL - 1 ? QUIZ.finishButton : QUIZ.nextButton;
    q.options.forEach(function(o, i){
      var b = el('button', 'opt' + (o.badge ? ' has-badge' : '')); b.type = 'button'; b.setAttribute('aria-pressed','false');
      if (o.badge) b.appendChild(el('span', 'opt-badge', (QUIZ.badgePrefix || '') + o.badge));
      b.appendChild(el('div', 'opt-icon', o.icon || ''));
      var t = el('div', 'opt-texts'); t.appendChild(el('span', 'opt-title', o.title)); t.appendChild(el('span', 'opt-sub', o.sub || '')); b.appendChild(t);
      b.appendChild(el('span', 'opt-radio'));
      b.addEventListener('click', function(){
        if (selected === i) return;
        selected = i; answers[current] = i;
        Array.prototype.forEach.call(wrap.children, function(c){
          c.classList.toggle('selected', c === b); c.classList.toggle('dimmed', c !== b); c.setAttribute('aria-pressed', String(c === b));
        });
        showAnswerPopup();
        next.disabled = false;
      });
      wrap.appendChild(b);
    });
    var s = $('slideQ'); s.classList.remove('active'); void s.offsetWidth; s.classList.add('active');
  }

  // ===== answer-popup =====
  function showAnswerPopup(){
    var m = POPUPS[Math.min(current, POPUPS.length - 1)] || {};
    $('confirmTitle').textContent = m.title || '';
    $('confirmSub').textContent = m.sub || '';
    var cf = $('confirm'); cf.classList.remove('show'); void cf.offsetWidth;
    later(function(){ cf.classList.add('show'); }, 120);
  }

  // ===== calculating =====
  function startCalc(){
    showSlide('slideCalc');
    $('barFill').style.width = '100%';
    $('stepLabel').textContent = CALC.label;
    var steps = document.querySelectorAll('.calc-step');
    Array.prototype.forEach.call(steps, function(s){ s.classList.remove('active','done'); });
    Array.prototype.forEach.call(steps, function(s, i){
      later(function(){ s.classList.add('active'); }, 500 + i * 850);
      later(function(){ s.classList.remove('active'); s.classList.add('done'); }, 1250 + i * 850);
    });
    later(showResult, 1250 + steps.length * 850 + 300);
  }

  // ===== result-card =====
  function showResult(){
    showSlide('slideResult');
    var chips = $('chips'); chips.innerHTML = '';
    answers.forEach(function(a, qi){ chips.appendChild(el('span', 'chip', Q[qi].options[a].title)); });
    qcard.classList.add('is-result');
    var cf = $('confetti'); cf.innerHTML = '';
    var cols = ['var(--c-confetti-1)','var(--c-confetti-2)','var(--c-confetti-3)','var(--c-confetti-4)'];
    for (var i = 0; i < 34; i++){
      var d = el('div', 'conf'), sz = 4 + Math.random() * 6;
      d.style.cssText = 'left:' + (Math.random()*100) + '%;top:' + (2 + Math.random()*30) + '%;width:' + sz + 'px;height:' + sz + 'px;background:' + cols[i % cols.length] + ';animation-delay:' + (Math.random()*.5) + 's;animation-duration:' + (.9 + Math.random()*.9) + 's';
      cf.appendChild(d);
    }
  }

  $('nextBtn').addEventListener('click', function(){
    if (this.disabled) return;
    if (current < TOTAL - 1){ current++; renderQuestion(); } else startCalc();
  });

  // ===== step-1-intro =====
  $('startBtn').addEventListener('click', function(){
    clearTimers(); current = 0; answers = []; qcard.classList.remove('is-result'); showSlide('slideQ'); renderQuestion(); open();
  });
  $('qclose').addEventListener('click', close);
  overlay.addEventListener('click', function(e){ if (e.target === overlay) close(); });

  // ===== loading-redirect =====
  var going = false;
  cta.addEventListener('click', function(e){
    e.preventDefault();
    if (going) return; going = true;
    var delay = Math.max(0, Number(C.REDIRECT_DELAY_MS) || 0);
    var ld = $('loading'), fill = $('loadFill');
    ld.classList.add('open'); ld.setAttribute('aria-hidden','false');
    fill.style.transition = 'none'; fill.style.width = '0%'; void fill.offsetWidth;
    fill.style.transition = 'width ' + delay + 'ms linear'; fill.style.width = '100%';
    setTimeout(function(){ window.location.assign(C.CTA_URL); }, delay);
  });
  window.addEventListener('pageshow', function(){ going = false; $('loading').classList.remove('open'); });
})();
