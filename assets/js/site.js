/* 올리비아의 스튜디오 — 화면 동작 */
(function () {
  'use strict';

  var modal   = document.getElementById('modal');
  var media   = document.getElementById('modalMedia');
  var mKicker = document.getElementById('modalKicker');
  var mTitle  = document.getElementById('modalTitle');
  var mText   = document.getElementById('modalText');
  var mNote   = document.getElementById('modalNote');
  var mClose  = document.getElementById('modalClose');
  var lastFocus = null;

  function stopVideo() {
    var v = media.querySelector('video');
    if (v) { try { v.pause(); } catch (e) {} }
    media.innerHTML = '';
  }

  function openItem(id) {
    var data = window.OLIVIA && window.OLIVIA.items ? window.OLIVIA.items[id] : null;
    if (!data || !modal) return;
    lastFocus = document.activeElement;

    stopVideo();
    modal.classList.remove('ver', 'img');
    modal.classList.add(data.kind === 'video' ? 'ver' : 'img');

    if (data.kind === 'video') {
      if (data.youtube) {
        /* 유튜브에 올린 영상은 파일 대신 임베드로 재생 (data.youtube = 영상 ID) */
        var fr = document.createElement('iframe');
        fr.src = 'https://www.youtube-nocookie.com/embed/' + data.youtube + '?autoplay=1&playsinline=1&rel=0';
        fr.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
        fr.setAttribute('allowfullscreen', '');
        fr.setAttribute('title', data.title || '영상');
        media.appendChild(fr);
        pauseBgm();
      } else {
        var v = document.createElement('video');
        v.controls = true;
        v.playsInline = true;
        v.setAttribute('playsinline', '');
        v.preload = 'metadata';
        if (data.poster) v.poster = data.poster;
        v.src = data.src;
        v.setAttribute('aria-label', data.title || '영상');
        media.appendChild(v);
        pauseBgm();
      }
    } else {
      var img = document.createElement('img');
      img.src = data.src;
      img.alt = data.alt || data.title || '';
      media.appendChild(img);
    }

    mKicker.textContent = data.kicker || '';
    mTitle.textContent  = data.title  || '';
    mText.innerHTML     = data.text   || '';
    mNote.textContent   = data.note   || '';
    mNote.hidden        = !data.note;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    mClose.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    stopVideo();
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.addEventListener('click', function (e) {
    var trigger = e.target.closest ? e.target.closest('[data-open]') : null;
    if (trigger) {
      e.preventDefault();
      openItem(trigger.getAttribute('data-open'));
      return;
    }
    if (e.target.closest && e.target.closest('[data-close]')) closeModal();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });

  /* ---------------- 배경음악 ---------------- */
  var bgmBtn = document.getElementById('bgmBtn');
  var bgm    = document.getElementById('bgm');
  var bgmLabel = document.getElementById('bgmLabel');
  var bgmWasPlaying = false;

  function setBgm(state) {
    if (!bgmBtn) return;
    bgmBtn.setAttribute('aria-pressed', state ? 'true' : 'false');
    if (bgmLabel) bgmLabel.textContent = state ? '모차르트 · 피아노 소나타 (끄기)' : '모차르트 · 피아노 소나타 (켜기)';
  }

  function pauseBgm() {
    if (bgm && !bgm.paused) {
      bgmWasPlaying = true;
      bgm.pause();
      setBgm(false);
    }
  }

  if (bgmBtn && bgm) {
    bgmBtn.addEventListener('click', function () {
      if (bgm.paused) {
        bgm.volume = 0.4;
        var p = bgm.play();
        if (p && p.then) {
          p.then(function () { setBgm(true); bgmWasPlaying = false; })
           .catch(function () { setBgm(false); });
        } else { setBgm(true); }
      } else {
        bgm.pause();
        setBgm(false);
      }
    });
    bgm.addEventListener('pause', function () { setBgm(false); });
    bgm.addEventListener('play',  function () { setBgm(true); });
  }

  /* ---------------- 등장 효과 ---------------- */
  var reveals = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    Array.prototype.forEach.call(reveals, function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    Array.prototype.forEach.call(reveals, function (el) { io.observe(el); });
  }

  /* ---------------- 연도 ---------------- */
  var y = document.getElementById('year');
  if (y) y.textContent = '2026';
})();
