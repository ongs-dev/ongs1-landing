/* 오늘공수 홈페이지 — 고칠 값은 CONFIG 한 곳에 */
(function () {
  'use strict';
  var CONFIG = {
    IOS_URL: 'https://apps.apple.com/kr/app/id6783352967',
    AOS_URL: 'https://play.google.com/store/apps/details?id=com.ongs.app',
    GA_ID: 'G-RWEYC4B4NX',
    /* 앱에도 들어 있는 공개용 키 — 문의를 넣는 것만 된다(읽기 · 고치기는 서버가 막는다) */
    API: 'https://vmjtvrbbfddpvyeezass.supabase.co/rest/v1/inquiries',
    API_KEY: 'sb_publishable_1JfBthOKFCBcwsWZtnQwqw_kDkRvziI'
  };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var qs = new URLSearchParams(location.search);
  var ua = navigator.userAgent || '';
  var os = /android/i.test(ua) ? 'android' : (/iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) ? 'ios' : 'other';

  /* ── 구글 애널리틱스 — 이름 · 연락처 같은 적은 값은 보내지 않는다 ── */
  var source = qs.get('from') || qs.get('utm_source') || 'direct';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  var real = /(^|\.)ongs1\.co\.kr$/.test(location.hostname);
  if (real) {
    var g = document.createElement('script');
    g.async = true; g.src = 'https://www.googletagmanager.com/gtag/js?id=' + CONFIG.GA_ID;
    document.head.appendChild(g);
    gtag('js', new Date()); gtag('config', CONFIG.GA_ID, { send_page_view: true });
  }
  function track(name, params, done) {
    var fired = false;
    function go() { if (!fired) { fired = true; if (done) done(); } }
    if (!real) { go(); return; }
    var p = Object.assign({ detected_os: os, source: source }, params || {});
    p.event_callback = go; p.transport_type = 'beacon';
    gtag('event', name, p); setTimeout(go, 450);
  }
  track(location.pathname.indexOf('/manage') === 0 ? 'manage_view' : 'landing_view');

  /* ── 스토어 ── */
  function storeURL(w) { return w === 'android' ? CONFIG.AOS_URL : CONFIG.IOS_URL; }
  function toStore(w, auto) { track('store_click', { store: w, auto: !!auto }, function () { location.href = storeURL(w); }); }
  /* ?go=1 로 만든 링크만 바로 스토어로 간다. 뒤로 가기로 돌아오면 다시 보내지 않는다 */
  if (qs.get('go') === '1' && os !== 'other') {
    var sent = false;
    try { sent = sessionStorage.getItem('ongs_sent') === '1'; sessionStorage.setItem('ongs_sent', '1'); } catch (e) {}
    if (!sent) toStore(os, true);
  }

  /* ── 창 ── */
  var modal = $('#modal');
  function pop(id, cls) {
    modal.className = cls || ''; modal.innerHTML = '';
    modal.appendChild($(id).content.cloneNode(true));
    if (!modal.open) { if (modal.showModal) modal.showModal(); else modal.setAttribute('open', ''); }
    modal.scrollTop = 0;
  }
  function closePop() { if (modal.open) { if (modal.close) modal.close(); else modal.removeAttribute('open'); } }
  modal.addEventListener('click', function (e) { if (e.target === modal) closePop(); });
  document.addEventListener('click', function (e) {
    var t = e.target.closest('a,button'); if (!t) return;
    var act = t.dataset.act;
    if (act === 'install') { if (os === 'other') { track('install_open'); pop('#tInstall', 'installDlg'); } else toStore(os); }
    else if (act === 'menu') pop('#tMenu', 'menuDlg');
    else if (act === 'close') closePop();
    else if (act === 'pause') setPhase(phase, !auto);
    else if (t.dataset.store) { e.preventDefault(); toStore(t.dataset.store); }
    else if (t.dataset.phaseBtn) setPhase(+t.dataset.phaseBtn, false);
    else if (t.closest('#modal') && t.tagName === 'A') closePop();
  });

  /* ── 멀리서도 보이는 화면 ── */
  var states = $('#states'), phase = 0, auto = false, seen = false, timer = 0;
  function setPhase(i, run) {
    if (!states) return;
    clearInterval(timer); phase = i; auto = run; states.dataset.phase = i;
    $$('.stateDevice').forEach(function (el, j) { el.classList.toggle('active', i === j); });
    $$('[data-phase-btn]').forEach(function (el, j) { el.setAttribute('aria-pressed', String(i === j)); });
    var play = $('.play'); play.innerHTML = $(run ? '#iPause' : '#iPlay').innerHTML;
    play.setAttribute('aria-label', run ? '자동 전환 멈추기' : '자동 전환 재생');
    if (seen && run && !document.hidden) timer = setInterval(function () { setPhase((phase + 1) % 3, true); }, 3900);
  }
  if (states) {
    setPhase(0, !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches));
    if ('IntersectionObserver' in window) new IntersectionObserver(function (r) { seen = r[0].isIntersecting; setPhase(phase, auto); }, { threshold: 0.25 }).observe(states);
    document.addEventListener('visibilitychange', function () { setPhase(phase, auto); });
  }

  /* ── 휴대폰 아래 단추 줄 — 첫 화면을 지나면 나오고, 문의 양식에서는 숨는다 ── */
  var dock = $('#dock'), heroEl = $('#homeHero'), askEl = $('#ask');
  if (dock && heroEl && 'IntersectionObserver' in window) {
    var on = { h: true, a: false };
    var io = new IntersectionObserver(function (r) { r.forEach(function (x) { on[x.target === heroEl ? 'h' : 'a'] = x.isIntersecting; }); dock.classList.toggle('show', !on.h && !on.a); });
    io.observe(heroEl); io.observe(askEl);
  }

  /* ── 도입 문의 — 앱의 도입 문의와 같은 자리 · 같은 글 모양으로 들어간다 ── */
  var form = $('#contactForm'); if (!form) return;
  var EMPTY = ['회사명을 입력해 주세요.', '현장명을 입력해 주세요.', '담당자 이름을 입력해 주세요.', '연락처를 입력해 주세요.', '이메일을 입력해 주세요.', '문의 내용을 입력해 주세요.', '개인정보 수집 및 이용에 동의해 주세요.'];
  var MAX = [40, 40, 20, 13, 254, 700], opened = Date.now(), busy = false, started = false;
  function el(i) { return $('#f' + i); }
  function digits(s) { return s.replace(/\D/g, '').slice(0, 11); }
  function phone(s) {
    var d = digits(s);
    if (d.indexOf('02') === 0) { d = d.slice(0, 10); return d.length < 3 ? d : d.length < 6 ? d.slice(0, 2) + '-' + d.slice(2) : d.length < 10 ? d.slice(0, 2) + '-' + d.slice(2, 5) + '-' + d.slice(5) : d.slice(0, 2) + '-' + d.slice(2, 6) + '-' + d.slice(6); }
    return d.length < 4 ? d : d.length < 7 ? d.slice(0, 3) + '-' + d.slice(3) : d.length < 11 ? d.slice(0, 3) + '-' + d.slice(3, 6) + '-' + d.slice(6) : d.slice(0, 3) + '-' + d.slice(3, 7) + '-' + d.slice(7);
  }
  function line(i) { return el(i).value.replace(/\s+/g, ' ').trim().slice(0, MAX[i]); }
  function check(i) {
    var e = el(i), v = i === 6 ? '' : e.value.trim(), m = '';
    if (i === 6) m = e.checked ? '' : EMPTY[6];
    else if (!v) m = EMPTY[i];
    else if (i === 3 && digits(v).length < 9) m = '연락처를 확인해 주세요.';
    else if (i === 4 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) m = '이메일 형식을 확인해 주세요.';
    $('#e' + i).textContent = m; e.setAttribute('aria-invalid', String(!!m)); return !!m;
  }
  form.addEventListener('input', function (e) {
    if (!started) { started = true; track('inquiry_open'); }
    if (e.target.id === 'f3') { var at = e.target.selectionStart === e.target.value.length; if (at) e.target.value = phone(e.target.value); }
    if (/^f\d$/.test(e.target.id) && e.target.hasAttribute('aria-invalid')) check(+e.target.id.slice(1));
  });
  function sentView() { $('#formArea').innerHTML = ''; $('#formArea').appendChild($('#tSent').content.cloneNode(true)); var r = $('.required'); if (r) r.hidden = true; $('#ask').scrollIntoView(); }
  form.addEventListener('submit', function (ev) {
    ev.preventDefault(); if (busy) return;
    var first = -1; for (var i = 0; i < 7; i++) if (check(i) && first < 0) first = i;
    var fail = $('#sendErr'), btn = $('.submit', form); fail.hidden = true;
    if (first >= 0) { el(first).focus(); return; }
    /* 자동으로 채우는 프로그램 막기: 사람에게 안 보이는 칸이 찼거나 3초 안에 보냈으면 서버로 보내지 않는다 */
    if ($('#hp').value) { sentView(); return; }
    if (Date.now() - opened < 3000) { fail.hidden = false; return; }
    busy = true; btn.disabled = true; btn.textContent = '보내는 중';
    var content = ['[출퇴근 도입 문의]', '회사명: ' + line(0), '현장명: ' + line(1), '담당자: ' + line(2), '연락처: ' + phone(el(3).value), '보낸 곳: 홈페이지', '', el(5).value.trim().slice(0, 700)].join('\n').slice(0, 1000);
    var ctl = window.AbortController ? new AbortController() : null, t = setTimeout(function () { if (ctl) ctl.abort(); }, 12000);
    fetch(CONFIG.API, {
      method: 'POST', signal: ctl ? ctl.signal : undefined,
      headers: { apikey: CONFIG.API_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ content: content, nickname: line(2), contact_email: el(4).value.trim() })
    }).then(function (r) { if (!r.ok) throw 0; track('inquiry_sent'); sentView(); })
      .catch(function () { fail.hidden = false; btn.disabled = false; btn.textContent = '다시 보내기'; })
      .then(function () { clearTimeout(t); busy = false; });
  });
})();
