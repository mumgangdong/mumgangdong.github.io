/* 화면 전환(메뉴) · 정규과정 탭 · 자주 묻는 질문 · 질문 창 */
(function () {
  var I = MUM.INFO, C = MUM.COURSES;
  var $ = function (id) { return document.getElementById(id); };
  var all = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };
  var isPhone = function () { return window.matchMedia('(max-width:860px)').matches; };

  /* ── 네이버 톡톡 예약 ── */
  all('.js-talk').forEach(function (a) { a.href = I.talk; });
  $('bookSample').textContent = I.bookForm;

  /* ── 답변에 붙는 버튼 ── */
  var ACT = {
    call: function () { return '<a href="' + I.telHref + '"><svg><use href="#i-phone"/></svg>전화 ' + I.tel + '</a>'; },
    map: function () { return '<a href="#/map"><svg><use href="#i-pin"/></svg>오시는 길 보기</a>'; },
    talk: function () { return '<a href="' + I.talk + '" target="_blank" rel="noopener"><svg><use href="#i-chat"/></svg>네이버 톡톡으로 예약·문의</a>'; }
  };
  function actsHtml(actions) {
    if (!actions || !actions.length) return '';
    return '<div class="acts">' + actions.map(function (k) {
      if (k.indexOf('goto:') === 0) return '<a href="' + k.slice(5) + '"><svg><use href="#i-book"/></svg>' + (k.indexOf('#/middle') !== -1 ? '중등 내신 자세히 보기' : '정규과정 보러 가기') + '</a>';
      return ACT[k] ? ACT[k]() : '';
    }).join('') + '</div>';
  }

  /* ── 정규과정 ── */
  var tabs = $('ctabs'), panel = $('cpanel'), cur = 0;
  function showCourse(n, focus) {
    cur = (n + C.length) % C.length;
    var c = C[cur];
    all('#ctabs button').forEach(function (b, i) {
      b.setAttribute('aria-selected', i === cur ? 'true' : 'false');
      b.tabIndex = i === cur ? 0 : -1;
      if (i === cur) { if (focus) b.focus(); if (b.scrollIntoView && isPhone()) b.scrollIntoView({ block: 'nearest', inline: 'center' }); }
    });
    panel.innerHTML =
      '<div class="side" style="background:' + c.color + ';color:' + c.ink + '">' +
        '<div><div class="step">' + (cur + 1) + '단계 / ' + C.length + '단계</div><div class="num">' + (cur + 1) + '</div></div>' +
        '<div class="code">' + c.code + '</div></div>' +
      '<div class="main' + (c.books ? ' hasbooks' : '') + '"><h3>' + c.name + ' 코스</h3><div class="en">' + c.title + '</div>' +
        '<span class="area">' + c.area + '</span>' +
        '<div class="tag">' + c.tag + '</div><p>' + c.more + '</p>' +
        (c.books ? '<div class="cbooks"><div class="bt"><svg><use href="#i-book"/></svg>' + c.name + ' 코스 교재</div>' +
          c.books.map(function (b) { return '<figure><img src="images/books/' + b[0] + '" alt="' + c.name + ' 코스 교재 ' + b[1] + '" loading="lazy"><figcaption><b>' + b[1] + '</b><span>' + b[2] + '</span></figcaption></figure>'; }).join('') +
          '<small>사진: 뮤엠영어 본사 자료</small></div>' : '') +
        (c.points ? '<ul class="pts">' + c.points.map(function (t) { return '<li><svg><use href="#i-check"/></svg>' + t + '</li>'; }).join('') + '</ul>' : '') +
        (c.steps ? '<h4>이렇게 배웁니다</h4><ol class="csteps">' + c.steps.map(function (t) { return '<li><div><b>' + t[0] + '</b><span>' + t[1] + '</span></div></li>'; }).join('') + '</ol>' : '') +
        (c.extra ? '<div class="cextra"><b>' + c.extra.title + '</b><ul>' + c.extra.items.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div>' : '') +
        '<div class="cnav">' +
          '<button type="button" class="btn w sm" data-go="-1"' + (cur === 0 ? ' disabled style="opacity:.35"' : '') + '><svg><use href="#i-left"/></svg>이전 단계</button>' +
          '<button type="button" class="btn br sm" data-go="1"' + (cur === C.length - 1 ? ' disabled style="opacity:.35"' : '') + '>다음 단계<svg><use href="#i-right"/></svg></button>' +
        '</div></div>';
  }
  C.forEach(function (c, n) {
    var b = document.createElement('button');
    b.type = 'button'; b.setAttribute('role', 'tab');
    b.innerHTML = '<i style="background:' + c.color + ';color:' + c.ink + '">' + (n + 1) + '</i>' + c.name;
    b.addEventListener('click', function () { showCourse(n); });
    tabs.appendChild(b);

    var a = document.createElement('a');
    a.href = '#/courses/' + c.id;
    a.innerHTML = '<i style="background:' + c.color + ';color:' + c.ink + '">' + (n + 1) + '</i>' + c.name + '<small>' + c.code + '</small>';
    $('homeRoad').appendChild(a);

    var r = document.createElement('button');
    r.type = 'button'; r.className = 'orow';
    r.innerHTML = '<i style="background:' + c.color + ';color:' + c.ink + '">' + (n + 1) + '</i><div class="on"><b>' + c.name + '</b><small>' + c.code + '</small></div>' +
      '<span class="oa">' + c.area + '</span><span class="ol">' + c.tag + '</span><svg><use href="#i-right"/></svg>';
    r.addEventListener('click', function () { showCourse(n); window.scrollTo(0, tabs.getBoundingClientRect().top + window.pageYOffset - 90); });
    $('coverview').appendChild(r);
  });
  tabs.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { showCourse(cur + 1, true); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { showCourse(cur - 1, true); e.preventDefault(); }
  });
  panel.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-go]') : null;
    if (b && !b.disabled) showCourse(cur + Number(b.getAttribute('data-go')));
  });
  showCourse(0);

  /* ── 자주 묻는 질문 ── */
  var faqList = $('faqList');
  MUM.FAQ.forEach(function (f, n) {
    if (!f.q) return;
    var d = document.createElement('details');
    if (n === 0) d.open = true;
    d.innerHTML = '<summary>' + f.q + '<svg><use href="#i-down"/></svg></summary><div class="ans">' + f.a + actsHtml(f.actions) + '</div>';
    faqList.appendChild(d);
  });

  /* ── 질문 창 ── */
  var cw = $('cw'), bg = $('cwBg'), log = $('log'), lastFocus = null;
  function say(html, who, actions) {
    var m = document.createElement('div');
    m.className = 'msg ' + who;
    if (who === 'me') m.textContent = html; else m.innerHTML = html + actsHtml(actions);
    log.appendChild(m);
    log.scrollTop = log.scrollHeight;
  }
  function reply(r) { setTimeout(function () { say(r.a, 'bot', r.actions); }, 280); }
  function openChat() {
    lastFocus = document.activeElement;
    cw.hidden = false; bg.classList.add('on'); $('fab').style.display = 'none';
    if (!isPhone()) $('q').focus();
    fitChat();
    log.scrollTop = log.scrollHeight;
  }
  /* 휴대폰 자판이 올라오면 질문 창을 자판 위에 맞추고 마지막 답을 보여 줍니다. */
  var vv = window.visualViewport;
  function fitChat() {
    var kb = vv && isPhone() && !cw.hidden && vv.scale < 1.05 ? document.documentElement.clientHeight - vv.height - vv.offsetTop : 0;
    var up = kb > 80;
    cw.style.bottom = up ? kb + 'px' : '';
    cw.style.height = up ? vv.height - 8 + 'px' : '';
  }
  function onView() { fitChat(); log.scrollTop = log.scrollHeight; }
  if (vv) { vv.addEventListener('resize', onView); vv.addEventListener('scroll', fitChat); }
  function closeChat() {
    if (cw.hidden) return;
    cw.hidden = true; fitChat(); bg.classList.remove('on'); $('fab').style.display = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  all('.js-chat').forEach(function (b) { b.addEventListener('click', openChat); });
  $('cwClose').addEventListener('click', closeChat);
  bg.addEventListener('click', closeChat);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeChat(); closeMenu(); } });
  say('안녕하세요! <b>' + I.name + '</b>입니다. 궁금한 점을 아래 버튼에서 고르거나 직접 적어 주세요.', 'bot');
  MUM.FAQ.forEach(function (f) {
    if (!f.chip) return;
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = f.chip;
    b.addEventListener('click', function () { say(f.q || f.chip, 'me'); reply(f); });
    $('chips').appendChild(b);
  });
  $('askForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var q = $('q'), text = q.value.trim();
    if (!text) return;
    say(text, 'me'); reply(MUM.answer(text)); q.value = '';
  });

  /* ── 휴대폰 메뉴 ── */
  var ham = $('ham'), gnb = $('gnb');
  function closeMenu() { gnb.classList.remove('open'); ham.setAttribute('aria-expanded', 'false'); ham.setAttribute('aria-label', '메뉴 열기'); }
  ham.addEventListener('click', function () {
    var open = gnb.classList.toggle('open');
    ham.setAttribute('aria-expanded', open ? 'true' : 'false');
    ham.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  });

  /* ── 화면 전환 ── */
  var VIEWS = ['home', 'about', 'courses', 'middle', 'leveltest', 'faq', 'map'];
  var first = true;
  function route() {
    var parts = location.hash.replace(/^#\/?/, '').split('/');
    var id = VIEWS.indexOf(parts[0]) !== -1 ? parts[0] : 'home';
    VIEWS.forEach(function (v) { $('v-' + v).classList.toggle('on', v === id); });
    all('[data-nav]').forEach(function (a) {
      if (a.getAttribute('data-nav') === id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.title = $('v-' + id).getAttribute('data-title');
    if (id === 'courses' && parts[1]) {
      C.forEach(function (c, n) { if (c.id === parts[1]) showCourse(n); });
    }
    closeMenu();
    if (isPhone()) closeChat();
    if (!first) window.scrollTo(0, 0);
    first = false;
  }
  window.addEventListener('hashchange', route);
  route();
})();
