/* ==========================================================================
   올리비아의 스튜디오 · 방명록 (Guestbook)
   - 1차 스팸 차단: 입력 단계에서 URL·전화번호·금칙어를 막습니다.
   - 저장/읽기: Google Apps Script 웹앱 + 구글 시트
   - 시트에서 status 를 spam / hidden / deleted 로 바꾸면 목록에서 사라집니다.
   ========================================================================== */
(function () {
  var API_URL = 'https://script.google.com/macros/s/AKfycbzv5WCDKQti9P7gFYMuYpXDq7J_LAOopRhSF1ljZfyAE-tPWuOUyoYp2utjN-drzpA/exec';
  var MAX_NAME = 20;
  var MAX_MSG = 500;

  var BAD_WORDS = [
    '씨발', '시발', '개새끼', '병신', '지랄', '섹스', '야동', '음란', '조건만남', '오피',
    '카지노', '바카라', '토토', '도박', '대출', '사채', '비트코인', '주식리딩', '부업알바', '재택알바',
    '고수익', '텔레그램', '카톡문의', '광고문의', '클릭하세요', '무료체험', '성형', '비아그라',
    'casino', 'viagra', 'porn', 'gambling'
  ];

  var form = document.getElementById('gbForm');
  var nameEl = document.getElementById('gbName');
  var msgEl = document.getElementById('gbMessage');
  var btn = document.getElementById('gbSubmit');
  var note = document.getElementById('gbMsg');
  var count = document.getElementById('gbCount');
  var list = document.getElementById('gbList');
  var total = document.getElementById('gbTotal');
  var refreshBtn = document.getElementById('gbRefresh');
  if (!form || !list) return;

  function checkText(name, message) {
    var t = (name + ' ' + message).toLowerCase();
    if (/https?:\/\//.test(t)) return '링크(인터넷 주소)가 들어 있어 남길 수 없습니다.';
    if (/www\./.test(t)) return '링크(인터넷 주소)가 들어 있어 남길 수 없습니다.';
    if (/\.(com|kr|net)(\/|\s|$)/.test(t)) return '링크(인터넷 주소)가 들어 있어 남길 수 없습니다.';
    if (/(\+?82[-\s.]?)?0?1[016789][-\s.]?\d{3,4}[-\s.]?\d{4}/.test(t)) return '전화번호가 들어 있어 남길 수 없습니다.';
    if (/\d{2,4}[-\s.]\d{3,4}[-\s.]\d{4}/.test(t)) return '전화번호가 들어 있어 남길 수 없습니다.';
    for (var i = 0; i < BAD_WORDS.length; i++) {
      if (t.indexOf(BAD_WORDS[i]) !== -1) return '광고나 좋지 않은 낱말이 들어 있어 남길 수 없습니다.';
    }
    if (/(.)\1{9,}/.test(t)) return '같은 글자를 너무 많이 이어 쓸 수 없습니다.';
    return '';
  }

  function say(text, kind) {
    if (!note) return;
    note.textContent = text || '';
    note.className = 'gb-msg' + (kind ? ' is-' + kind : '');
  }

  function fmtDate(s) {
    if (!s) return '';
    var m = String(s).match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
    if (!m) return String(s);
    return m[1] + '.' + m[2] + '.' + m[3] + ' ' + m[4] + ':' + m[5];
  }

  function render(entries) {
    list.textContent = '';
    if (!entries || !entries.length) {
      var li = document.createElement('li');
      li.className = 'gb-empty';
      li.textContent = '아직 남겨 주신 글이 없습니다. 첫 글을 남겨 주세요.';
      list.appendChild(li);
      if (total) total.textContent = '';
      return;
    }
    entries.forEach(function (e) {
      var li = document.createElement('li');
      li.className = 'gb-item';

      var who = document.createElement('div');
      who.className = 'gb-who';

      var nm = document.createElement('b');
      nm.textContent = e.name || '이름 없음';
      var dt = document.createElement('span');
      dt.textContent = fmtDate(e.timestamp);

      who.appendChild(nm);
      who.appendChild(dt);

      var body = document.createElement('p');
      body.className = 'gb-text';
      body.textContent = e.message || '';

      li.appendChild(who);
      li.appendChild(body);
      list.appendChild(li);
    });
    if (total) total.textContent = entries.length + '편';
  }

  function load(cb) {
    fetch(API_URL + '?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d && d.ok) {
          render(d.entries);
          if (cb) cb(true);
        } else {
          if (cb) cb(false);
        }
      })
      .catch(function () { if (cb) cb(false); });
  }

  if (msgEl) {
    msgEl.addEventListener('input', function () {
      if (count) count.textContent = msgEl.value.length + ' / ' + MAX_MSG;
    });
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var name = (nameEl.value || '').replace(/\s+/g, ' ').trim();
    var message = (msgEl.value || '').replace(/\r/g, '').trim();

    if (!name) { say('이름을 적어 주세요.', 'warn'); nameEl.focus(); return; }
    if (name.length > MAX_NAME) { say('이름은 ' + MAX_NAME + '자까지 적을 수 있습니다.', 'warn'); nameEl.focus(); return; }
    if (message.length < 2) { say('남기실 글을 두 글자 이상 적어 주세요.', 'warn'); msgEl.focus(); return; }
    if (message.length > MAX_MSG) { say('글은 ' + MAX_MSG + '자까지 적을 수 있습니다.', 'warn'); msgEl.focus(); return; }

    var bad = checkText(name, message);
    if (bad) { say(bad, 'warn'); msgEl.focus(); return; }

    btn.disabled = true;
    btn.textContent = '올리는 중…';
    say('');

    var body = 'name=' + encodeURIComponent(name) + '&message=' + encodeURIComponent(message);

    fetch(API_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
      body: body
    }).catch(function () { /* no-cors: 응답은 보이지 않습니다. 아래에서 목록으로 확인합니다. */ })
      .then(function () {
        var tries = 0;
        var wanted = message.slice(0, 24);
        (function poll() {
          tries++;
          setTimeout(function () {
            load(function (ok) {
              var shown = Array.prototype.some.call(
                list.querySelectorAll('.gb-text'),
                function (p) { return (p.textContent || '').indexOf(wanted) !== -1; }
              );
              if (shown) {
                form.reset();
                if (count) count.textContent = '0 / ' + MAX_MSG;
                say('방명록에 남겼습니다. 고맙습니다.', 'ok');
                btn.disabled = false;
                btn.textContent = '방명록 남기기';
              } else if (tries < 4) {
                poll();
              } else {
                say('글이 바로 보이지 않습니다. 잠시 뒤 새로 고침을 눌러 확인해 주세요.', 'warn');
                btn.disabled = false;
                btn.textContent = '방명록 남기기';
              }
            });
          }, 1200);
        })();
      });
  });

  if (refreshBtn) {
    refreshBtn.addEventListener('click', function () {
      load(function (ok) { if (!ok) say('목록을 불러오지 못했습니다. 잠시 뒤 다시 눌러 주세요.', 'warn'); });
    });
  }

  load(function (ok) {
    if (!ok) {
      list.textContent = '';
      var li = document.createElement('li');
      li.className = 'gb-empty';
      li.textContent = '지금은 방명록을 불러오지 못했습니다. 잠시 뒤 새로 고침을 눌러 주세요.';
      list.appendChild(li);
    }
  });
})();
