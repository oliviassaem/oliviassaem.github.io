/* 엠마오 · 동행의 작은 경당 — 화면 조작 */
(function () {
  "use strict";

  const $ = (sel, el) => (el || document).querySelector(sel);
  const $$ = (sel, el) => Array.prototype.slice.call((el || document).querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ───────── 말씀과 묵상 ─────────
     · 복음 요지: 성경 본문을 그대로 옮기지 않고 뜻만 풀어 쓴 글
     · 인용: 올리비아 님이 쓴 《올리비아의 기도》 · 《올리비아의 묵주 에세이》에서 짧게 옮긴 글
  */
  const WORDS = [
    {
      kind: "gist", tag: "대림 · 깨어 있음",
      text: "예수님은 그날과 그때를 아무도 모른다고 하시며, 모든 사람에게 깨어 있으라고 당부하십니다. 기다림 속에서도 마음을 놓지 않는 것이 신앙인의 하루입니다.",
      ref: "마르코 13,33.37 요지"
    },
    {
      kind: "gist", tag: "대림 · 주님의 길",
      text: "이사야 예언자는 광야에 주님의 길을 곧게 내라고 외칩니다. 골짜기는 메워지고 거친 곳은 평지가 되어, 모든 사람이 함께 주님의 영광을 보게 된다는 약속입니다.",
      ref: "이사야 40,3-5 요지"
    },
    {
      kind: "gist", tag: "주님의 초대",
      text: "예수님은 고생하며 무거운 짐을 진 이들을 모두 부르시며, 당신 곁에서 안식을 얻으라고 하십니다. 당신의 멍에는 편하고 짐은 가볍다고 말씀하십니다.",
      ref: "마태오 11,28-30 요지"
    },
    {
      kind: "gist", tag: "믿는 대로",
      text: "예수님은 눈먼 이들의 눈에 손을 대시며, 그들이 믿는 대로 되라고 말씀하셨고, 그들의 눈이 열렸습니다.",
      ref: "마태오 9,29-30 요지"
    },
    {
      kind: "gist", tag: "목자 없는 양들",
      text: "예수님은 시달리고 기가 꺾인 군중을 보시고 가엾은 마음이 드셔서, 수확할 밭의 주인님께 일꾼을 보내 달라고 청하라고 제자들에게 이르셨습니다.",
      ref: "마태오 9,36-38 요지"
    },
    {
      kind: "gist", tag: "나의 빛, 나의 구원",
      text: "시인은 주님이 나의 빛이고 나의 구원이시니 누구를 두려워하랴, 주님이 내 생명의 요새이시니 누구를 무서워하랴 하고 노래합니다.",
      ref: "시편 27(26),1 요지"
    },
    {
      kind: "gist", tag: "나의 목자",
      text: "주님은 나의 목자이시니 아쉬울 것이 없습니다. 푸른 풀밭에 쉬게 하시고 잔잔한 물가로 이끄시어 영혼에 생기를 돋우신다고 시인은 고백합니다.",
      ref: "시편 23(22),1-3 요지"
    },
    {
      kind: "gist", tag: "두려워하지 마라",
      text: "하느님은 당신이 함께 계시니 두려워하지 말고, 힘을 북돋우고 도와주시겠다고 말씀하십니다.",
      ref: "이사야 41,10 요지"
    },
    {
      kind: "gist", tag: "새 힘을 얻고",
      text: "주님께 바라는 이들은 새 힘을 얻어 독수리처럼 날개 치며 올라갑니다. 뛰어도 지치지 않고 걸어도 피곤하지 않다고 예언자는 전합니다.",
      ref: "이사야 40,31 요지"
    },
    {
      kind: "gist", tag: "내일을 걱정하지 마라",
      text: "예수님은 내일 걱정은 내일이 할 것이니, 오늘 하루의 고생으로 충분하다고 하십니다.",
      ref: "마태오 6,34 요지"
    },
    {
      kind: "gist", tag: "모든 이해를 뛰어넘는 평화",
      text: "아무것도 걱정하지 말고 감사하는 마음으로 기도하며 소원을 아뢰면, 사람의 모든 이해를 뛰어넘는 하느님의 평화가 마음과 생각을 지켜 준다고 바오로 사도는 권합니다.",
      ref: "필리피 4,6-7 요지"
    },
    {
      kind: "gist", tag: "모든 걱정을 맡기고",
      text: "베드로 사도는 모든 걱정을 주님께 내맡기라고 권합니다. 주님께서 우리를 돌보고 계시기 때문입니다.",
      ref: "1베드로 5,7 요지"
    },
    {
      kind: "gist", tag: "평화를 남기고",
      text: "예수님은 당신의 평화를 제자들에게 남기고 가시며, 세상이 주는 것과 다른 평화를 주시니 마음이 산란해지거나 겁을 내지 말라고 하십니다.",
      ref: "요한 14,27 요지"
    },
    {
      kind: "gist", tag: "주님의 종",
      text: "마리아는 자신을 주님의 종이라 하시며, 말씀하신 대로 저에게 이루어지기를 바란다고 응답했습니다.",
      ref: "루카 1,38 요지"
    },
    {
      kind: "gist", tag: "엠마오 길",
      text: "엠마오로 걸어가던 두 제자는 부활하신 예수님을 알아보지 못한 채 함께 걸었습니다. 말씀을 들으며 마음이 뜨거워졌고, 저녁 식탁에서 빵을 떼실 때 비로소 그분을 알아보았습니다. 두 제자는 그분께 함께 묵어 달라고 청했습니다.",
      ref: "루카 24,13-35 요지"
    },
    {
      kind: "quote", tag: "올리비아의 묵상",
      text: "나이 든다는 것은 마음속에 더 넓은 봄을 품어가는 일.",
      ref: "《올리비아의 기도》 5편 「내 마음의 봄길을 걸으며」"
    },
    {
      kind: "quote", tag: "올리비아의 묵상",
      text: "기도는 하늘로 가는 시입니다.",
      ref: "《올리비아의 기도》 머리말"
    },
    {
      kind: "quote", tag: "올리비아의 묵상",
      text: "기다림은 버티는 일이 아니라 희망을 여는 일.",
      ref: "《올리비아의 기도》 17편 「대림, 기다림의 기도」"
    },
    {
      kind: "quote", tag: "올리비아의 묵상",
      text: "알 하나 넘길 때마다 마음이 조용해지고, 알 하나 넘길 때마다 평화가 쌓입니다.",
      ref: "《올리비아의 기도》 14편 「묵주의 달」"
    },
    {
      kind: "quote", tag: "올리비아의 묵상",
      text: "내려놓은 자리마다 가벼워진 가지에 내년의 새싹이 고요히 눈을 뜹니다.",
      ref: "《올리비아의 기도》 11편 「낙엽의 기도」"
    },
    {
      kind: "quote", tag: "올리비아의 묵상",
      text: "말씀은 메마른 가슴을 적시는 따스한 봄비가 되고, 손끝을 타고 번지는 평화는 하루를 밝히는 등불이 됩니다.",
      ref: "《올리비아의 기도》 3편 「손끝으로 쓰는 봄」"
    },
    {
      kind: "quote", tag: "올리비아의 묵상",
      text: "특별한 신학이 아니라 밥 한 끼, 꽃 한 송이, 물 한 뜸에도 은총을 읽어내는 일상의 기도입니다.",
      ref: "《올리비아의 기도》 「기도를 마치며」"
    },
    {
      kind: "quote", tag: "올리비아의 묵상",
      text: "주님, 당신의 작은 종이오니 그대로 제게 이루어지소서. 아멘.",
      ref: "《올리비아의 묵주 에세이》 바울라의 화살기도"
    },
    {
      kind: "quote", tag: "올리비아의 묵상",
      text: "떠난 이들을 기억하는 시간, 사랑의 신비인 십일월 위령성월의 달.",
      ref: "《올리비아의 묵주 에세이》 「하늘과 땅을 잇는 사랑」"
    },
    {
      kind: "quote", tag: "올리비아의 묵상",
      text: "지나고 보니 나는 참으로 찐하고 지극한 사랑을 온몸으로 받고 있었다.",
      ref: "《올리비아의 묵주 에세이》 프롤로그"
    }
  ];

  /* ───────── 기도문 (교회의 보편 기도문) ───────── */
  const OUR_FATHER =
    "하늘에 계신 우리 아버지, 아버지의 이름이 거룩히 빛나시며 아버지의 나라가 오시며 아버지의 뜻이 하늘에서와 같이 땅에서도 이루어지소서! 오늘 저희에게 일용할 양식을 주시고 저희에게 잘못한 이를 저희가 용서하오니 저희 죄를 용서하시고 저희를 유혹에 빠지지 않게 하시고 악에서 구하소서. 아멘.";
  const HAIL_MARY =
    "은총이 가득하신 마리아님, 기뻐하소서! 주님께서 함께 계시니 여인 중에 복되시며 태중의 아들 예수님 또한 복되시나이다. 천주의 성모 마리아님, 이제와 저희 죽을 때에 저희 죄인을 위하여 빌어주소서. 아멘.";
  const GLORIA =
    "영광이 성부와 성자와 성령께 처음과 같이 이제와 항상 영원히. 아멘.";
  const ARROWS = [
    "예수님, 저를 믿음으로 붙들어 주소서.",
    "마리아님, 저를 위하여 빌어주소서.",
    "주님, 오늘 하루도 함께 걸어 주소서.",
    "주님, 제 마음에 평화를 주소서.",
    "주님, 저를 사랑으로 채워 주소서."
  ];
  const MYSTERIES = {
    joy: {
      name: "환희의 신비",
      decades: [
        "마리아께서 예수님을 잉태하심을 묵상합시다.",
        "마리아께서 엘리사벳을 찾아보심을 묵상합시다.",
        "마리아께서 예수님을 낳으심을 묵상합시다.",
        "마리아께서 예수님을 성전에 바치심을 묵상합시다.",
        "마리아께서 잃으셨던 예수님을 성전에서 찾으심을 묵상합시다."
      ]
    },
    light: {
      name: "빛의 신비",
      decades: [
        "예수님께서 요르단 강에서 세례를 받으심을 묵상합시다.",
        "예수님께서 가나 혼인 잔치에서 물을 포도주로 바꾸심을 묵상합시다.",
        "예수님께서 하느님 나라를 선포하시고 회개를 촉구하심을 묵상합시다.",
        "예수님께서 산 위에서 거룩하게 변모하심을 묵상합시다.",
        "예수님께서 성체성사를 세우심을 묵상합시다."
      ]
    },
    sorrow: {
      name: "고통의 신비",
      decades: [
        "예수님께서 우리를 위하여 피땀 흘리심을 묵상합시다.",
        "예수님께서 우리를 위하여 매 맞으심을 묵상합시다.",
        "예수님께서 우리를 위하여 가시관을 쓰심을 묵상합시다.",
        "예수님께서 우리를 위하여 십자가를 지심을 묵상합시다.",
        "예수님께서 우리를 위하여 십자가에 못 박혀 돌아가심을 묵상합시다."
      ]
    },
    glory: {
      name: "영광의 신비",
      decades: [
        "예수님께서 부활하심을 묵상합시다.",
        "예수님께서 승천하심을 묵상합시다.",
        "예수님께서 성령을 보내심을 묵상합시다.",
        "예수님께서 마리아를 하늘로 불러 올리심을 묵상합시다.",
        "예수님께서 마리아께 천상 모후의 관을 씌우심을 묵상합시다."
      ]
    }
  };

  const scene = window.ChapelScene || null;

  /* ───────── 공통 ───────── */
  const toastEl = $("#toast");
  let toastTimer = 0;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2800);
  }

  const bottomBar = $("#bottomBar");
  const enterGlow = $("#enterGlow");
  let glowTimer = 0;
  function playEnterGlow() {
    if (!enterGlow) return;
    enterGlow.classList.remove("run");
    void enterGlow.offsetWidth;            // 애니메이션을 처음부터 다시 재생
    enterGlow.classList.add("run");
    clearTimeout(glowTimer);
    glowTimer = setTimeout(() => enterGlow.classList.remove("run"), 2600);
  }
  function measureDock() {
    const h = bottomBar ? bottomBar.getBoundingClientRect().height : 0;
    document.documentElement.style.setProperty("--dock-h", Math.round(h + 10) + "px");
  }
  measureDock();
  window.addEventListener("resize", measureDock);
  if (window.ResizeObserver && bottomBar) new ResizeObserver(measureDock).observe(bottomBar);

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  /* ──────── 0. 경당 입구 (돌성당 외관) ──────── */
  const entrance = $("#entrance");
  const enterBtn = $("#enterBtn");
  let inside = false;

  function enterChapel() {
    if (inside) return;
    inside = true;
    playEnterGlow();
    document.body.classList.remove("stage-entrance");
    document.body.classList.add("stage-interior");
    if (entrance) {
      entrance.classList.add("entering");
      entrance.setAttribute("aria-hidden", "true");
    }
    if (scene && scene.enterWalk) scene.enterWalk(reduceMotion ? 500 : 2800);
    if (!soundOn) toggleSound(true);
    setTimeout(() => {
      if (entrance) entrance.classList.add("done");
      measureDock();
      const first = document.querySelector(".quick button");
      if (first && first.focus) first.focus({ preventScroll: true });
    }, reduceMotion ? 500 : 1250);
  }

  function showEntrance() {
    if (!entrance) return;
    closeSheet();
    inside = false;
    if (enterGlow) { clearTimeout(glowTimer); enterGlow.classList.remove("run"); }
    entrance.classList.remove("entering", "done");
    entrance.removeAttribute("aria-hidden");
    document.body.classList.add("stage-entrance");
    document.body.classList.remove("stage-interior");
    if (scene) scene.setPreset("overview", false, 1200);
    setTimeout(() => { if (enterBtn && enterBtn.focus) enterBtn.focus({ preventScroll: true }); }, 80);
  }
  if (enterBtn) enterBtn.addEventListener("click", enterChapel);
  const toEntranceBtn = $("#toEntrance");
  if (toEntranceBtn) toEntranceBtn.addEventListener("click", showEntrance);
  const infoToEntranceBtn = $("#infoToEntrance");
  if (infoToEntranceBtn) infoToEntranceBtn.addEventListener("click", showEntrance);

  /* ───────── 사운드 (현악 앙상블 · 바흐 〈G선상의 아리아〉 BWV 1068) ───────── */
  const bgm = $("#bgm");
  const soundBtn = $("#soundBtn");
  let soundOn = false;
  const fadeTimer = { t: 0 };

  function setSoundLabel() {
    if (!soundBtn) return;
    soundBtn.innerHTML = (soundOn ? "🔊 " : "🔇 ") + "<span>G선상의 아리아</span>";
    soundBtn.setAttribute("aria-pressed", soundOn ? "true" : "false");
    soundBtn.title = soundOn ? "음악 끄기" : "음악 켜기";
  }
  setSoundLabel();

  function fadeTo(target, ms) {
    if (!bgm) return;
    clearInterval(fadeTimer.t);
    const start = bgm.volume;
    const t0 = performance.now();
    fadeTimer.t = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / ms);
      bgm.volume = Math.max(0, Math.min(1, start + (target - start) * k));
      if (k >= 1) clearInterval(fadeTimer.t);
    }, 60);
  }

  function toggleSound(quiet) {
    if (!bgm) return;
    if (!soundOn) {
      soundOn = true; setSoundLabel();
      bgm.volume = 0;
      const p = bgm.play();
      if (p && p.then) {
        p.then(() => {
          fadeTo(0.5, 1600);
          if (!quiet) toast("바흐 〈G선상의 아리아〉가 흐릅니다");
        }).catch(() => {
          soundOn = false; setSoundLabel();
          toast("음악을 켤 수 없어요. 다시 눌러 주세요.");
        });
      } else {
        fadeTo(0.5, 1600);
      }
    } else {
      soundOn = false; setSoundLabel();
      fadeTo(0, 700);
      setTimeout(() => { if (!soundOn) bgm.pause(); }, 760);
    }
  }
  if (soundBtn) soundBtn.addEventListener("click", () => toggleSound());

  /* 묵주 알의 작은 울림 (음악이 켜져 있을 때만) */
  let chimeCtx = null;
  function chime(i) {
    if (!soundOn) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!chimeCtx) chimeCtx = new AC();
      if (chimeCtx.state === "suspended") chimeCtx.resume();
      const t = chimeCtx.currentTime;
      const notes = [523.25, 587.33, 659.25, 783.99, 880];
      const f = notes[i % notes.length];
      const o1 = chimeCtx.createOscillator();
      const o2 = chimeCtx.createOscillator();
      const g = chimeCtx.createGain();
      const g2 = chimeCtx.createGain();
      o1.type = "sine"; o1.frequency.value = f;
      o2.type = "sine"; o2.frequency.value = f * 2.004;
      g2.gain.value = 0.28;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.085, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.7);
      o1.connect(g); o2.connect(g2); g2.connect(g); g.connect(chimeCtx.destination);
      o1.start(t); o2.start(t);
      o1.stop(t + 1.75); o2.stop(t + 1.75);
    } catch (e) { /* 소리 실패는 조용히 넘어감 */ }
  }

  /* ───────── 성당 종소리 (Web Audio 로 그 자리에서 합성) ───────── */
  const Bell = (function () {
    let ctx = null, master = null, verb = null, wet = null;
    const state = { ctx: null, strikes: 0, lastAt: 0, supported: true };

    function ensure() {
      if (ctx) {
        if (ctx.state === "suspended") ctx.resume();
        return ctx;
      }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) { state.supported = false; return null; }
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.85;
      master.connect(ctx.destination);

      // 성당 울림(잔향) — 외부 음원 없이 만든 짧은 잔향
      const len = Math.floor(ctx.sampleRate * 3.4);
      const buf = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let c = 0; c < 2; c++) {
        const d = buf.getChannelData(c);
        for (let i = 0; i < len; i++) {
          const k = i / len;
          d[i] = (Math.random() * 2 - 1) * Math.pow(1 - k, 3.1);
        }
      }
      verb = ctx.createConvolver();
      verb.buffer = buf;
      wet = ctx.createGain();
      wet.gain.value = 0.34;
      verb.connect(wet);
      wet.connect(master);
      state.ctx = ctx;
      return ctx;
    }

    function strike(delay, opts) {
      const c = ensure();
      if (!c) return false;
      const o = opts || {};
      const f0 = o.f0 || 196;              // G3 — 따뜻하고 낮은 종
      const level = o.gain == null ? 0.4 : o.gain;
      const t = c.currentTime + (delay || 0);

      const out = c.createGain();
      out.gain.value = level;
      out.connect(master);
      out.connect(verb);

      // 종의 배음들 (험·프라임·티어스…)
      const partials = [
        [0.5, 0.50, 0.55], [1.0, 1.00, 0.95], [1.19, 0.62, 1.25],
        [1.5, 0.34, 1.60], [2.0, 0.46, 2.00], [2.76, 0.22, 2.80],
        [3.0, 0.16, 3.20], [4.15, 0.10, 4.20], [5.43, 0.07, 5.00]
      ];
      partials.forEach(([ratio, amp, decay]) => {
        const osc = c.createOscillator();
        const osc2 = c.createOscillator();
        const g = c.createGain();
        osc.type = "sine"; osc.frequency.value = f0 * ratio;
        osc2.type = "sine"; osc2.frequency.value = f0 * ratio * 1.0032; // 미세한 맥놀이로 따뜻하게
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(amp, t + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t + decay * 1.55 + 0.4);
        osc.connect(g); osc2.connect(g); g.connect(out);
        osc.start(t); osc2.start(t);
        osc.stop(t + decay * 1.6 + 0.5);
        osc2.stop(t + decay * 1.6 + 0.5);
      });

      // 치는 순간의 금속 소리
      const nlen = Math.floor(c.sampleRate * 0.07);
      const nb = c.createBuffer(1, nlen, c.sampleRate);
      const nd = nb.getChannelData(0);
      for (let i = 0; i < nlen; i++) nd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / nlen, 6);
      const ns = c.createBufferSource();
      ns.buffer = nb;
      const nf = c.createBiquadFilter();
      nf.type = "bandpass"; nf.frequency.value = 2300; nf.Q.value = 0.7;
      const ng = c.createGain();
      ng.gain.value = 0.2;
      ns.connect(nf); nf.connect(ng); ng.connect(out); ng.connect(verb);
      ns.start(t);

      state.strikes += 1;
      state.lastAt = Date.now();
      return true;
    }

    function group(count, gap) {
      const c = ensure();
      if (!c) return false;
      for (let i = 0; i < count; i++) strike(i * (gap || 1.9), { gain: 0.4 });
      return true;
    }

    return {
      one() { return strike(0, { gain: 0.4 }); },
      three() { return group(3, 1.9); },
      state: state
    };
  })();
  window.__chapelBell = Bell.state;

  /* ───────── 시간대 ───────── */
  const noteFor = {
    day: "아침 햇살이 가득한 경당입니다.",
    sunset: "노을 빛이 스며드는 작은 경당입니다.",
    night: "촛불이 반짝이는 밤의 경당입니다."
  };
  $$(".time-toggle button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.time;
      $$(".time-toggle button").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("on", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      if (scene) scene.applyTime(key);
      document.body.classList.remove("time-day", "time-sunset", "time-night");
      document.body.classList.add("time-" + key);
      const note = $("#sceneNote");
      if (note) note.textContent = noteFor[key] || noteFor.sunset;
    });
  });

  /* ───────── 시트(패널) ───────── */
  const scrim = $("#scrim");
  const sheets = {};
  $$(".sheet").forEach((s) => { sheets[s.dataset.sheet] = s; });
  let activeSheet = null;
  const actButtons = {};
  $$("[data-act]").forEach((b) => { if (!actButtons[b.dataset.act]) actButtons[b.dataset.act] = []; actButtons[b.dataset.act].push(b); });

  function stopBreath() {
    breath.running = false;
    clearTimeout(breath.timer);
    const box = $("#breathBox");
    if (box) box.classList.remove("inhale", "hold", "exhale");
    const btn = $("#breathToggle");
    if (btn) btn.textContent = "호흡 시작";
  }

  function openSheet(name) {
    const target = sheets[name];
    if (!target) return;
    Object.keys(sheets).forEach((k) => {
      const s = sheets[k];
      const on = k === name;
      s.classList.toggle("open", on);
      s.setAttribute("aria-hidden", on ? "false" : "true");
    });
    activeSheet = name;
    document.body.classList.add("sheet-open");
    document.body.classList.toggle("sheet-prayer", name === "named" || name === "examen");
    if (scrim) { scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add("show")); }
    Object.keys(actButtons).forEach((k) => actButtons[k].forEach((b) => b.classList.toggle("on", k === name)));
    if (name !== "stay") stopBreath();

    if (scene) {
      if (name === "candle" || name === "worry") scene.setPreset("candles");
      else if (name === "stay" || name === "bell" || name === "word" || name === "named" || name === "examen") scene.setPreset("altar");
      else if (name === "rosary") scene.setPreset("rosary");
      else if (name === "memorial") scene.setPreset("memorial");
    }
    const body = target.querySelector(".sheet-body");
    if (body) body.scrollTop = 0;

    if (name === "candle") renderCandles();
    if (name === "stay") { renderVerse(); startBreath(); }
    if (name === "worry") resetWorryPanel();
    if (name === "rosary") renderMysteryLine();
    if (name === "today") { renderToday(); scene && scene.setPreset("rosary"); }
    if (name === "memorial") { renderMemList(); renderMemPrayer(); }
    if (name === "word") renderWord();
    if (name === "named") renderNamed();
    if (name === "examen") {
      if (exDone && !exDone.hidden) resetExamen(true);
      else showExStep(exStep);
    }
  }

  function closeSheet() {
    const wasSheet = activeSheet;
    Object.keys(sheets).forEach((k) => {
      sheets[k].classList.remove("open");
      sheets[k].setAttribute("aria-hidden", "true");
    });
    activeSheet = null;
    document.body.classList.remove("sheet-prayer");
    if (wasSheet === "named") clearNamedName();
    if (wasSheet === "examen") resetExamen(true);
    document.body.classList.remove("sheet-open");
    if (scrim) {
      scrim.classList.remove("show");
      setTimeout(() => { if (!activeSheet) scrim.hidden = true; }, 320);
    }
    Object.keys(actButtons).forEach((k) => actButtons[k].forEach((b) => b.classList.remove("on")));
    stopBreath();
    releaseWake();
    if (scene) scene.setPreset("overview");
  }

  $$("[data-close]").forEach((b) => b.addEventListener("click", closeSheet));
  if (scrim) scrim.addEventListener("click", closeSheet);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && activeSheet) closeSheet(); });
  $$("[data-act]").forEach((b) => b.addEventListener("click", () => openSheet(b.dataset.act)));
  const infoBtn = $("#infoBtn");
  if (infoBtn) infoBtn.addEventListener("click", () => openSheet("info"));

  /* ───────── 1. 초 켜기 ───────── */
  const CANDLE_KEY = "chapel_candles_v1";
  let candleSel = "";
  let candles = [];

  function loadCandles() {
    try {
      const raw = localStorage.getItem(CANDLE_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      candles = Array.isArray(arr) ? arr.filter((c) => c && typeof c.text === "string") : [];
    } catch (e) { candles = []; }
    renderCandles();
  }
  function saveCandles() {
    try {
      localStorage.setItem(CANDLE_KEY, JSON.stringify(candles.slice(-60)));
    } catch (e) { /* 저장이 막혀도 화면은 계속 */ }
  }
  function fmtTime(ts) {
    try {
      const d = new Date(ts);
      return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
    } catch (e) { return ""; }
  }
  function renderCandles() {
    const list = $("#candleList");
    if (!list) return;
    if (!candles.length) {
      list.innerHTML = '<p class="candle-empty">아직 켜 둔 초가 없어요. 첫 초를 켜 보세요.</p>';
      return;
    }
    const shown = candles.slice(-7).reverse();
    list.innerHTML =
      '<p class="tiny" style="margin:2px 0 4px">켜 둔 초 ' + candles.length + "개</p>" +
      shown.map((c) =>
        '<div class="candle-item"><span class="flame" aria-hidden="true">🕯️</span><span>' +
        escapeHtml(c.text) + '</span><span class="when">' + fmtTime(c.ts) + "</span></div>"
      ).join("");
  }

  $$("#intentionChips .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      candleSel = chip.dataset.intent;
      $$("#intentionChips .chip").forEach((c) => c.classList.toggle("on", c === chip));
    });
  });

  const lightBtn = $("#lightBtn");
  if (lightBtn) lightBtn.addEventListener("click", () => {
    const input = $("#intentInput");
    const typed = input ? input.value.trim() : "";
    const text = typed || candleSel || "마음의 평화";
    const ok = scene ? scene.addCandle(text) : true;
    if (!ok) { toast("촛대가 가득 찼어요. 마음속으로 기도해 주세요."); return; }
    candles.push({ text: text, ts: Date.now() });
    saveCandles();
    renderCandles();
    if (input) input.value = "";
    candleSel = "";
    $$("#intentionChips .chip").forEach((c) => c.classList.remove("on"));
    toast("초 하나가 켜졌어요 · " + text);
  });

  /* ───────── 2. 머무르기 ───────── */
  const breath = { running: false, timer: 0, cycles: 0, stage: 0 };
  const STAGES = [
    { cls: "inhale", text: "천천히 들이쉬고…", ms: 4000 },
    { cls: "hold", text: "잠시 머물고…", ms: 2000 },
    { cls: "exhale", text: "편안히 내쉬고…", ms: 6000 }
  ];

  function breathStep() {
    const box = $("#breathBox");
    const label = $("#breathText");
    if (!box || !label) return;
    const st = STAGES[breath.stage];
    box.classList.remove("inhale", "hold", "exhale");
    box.classList.add(st.cls);
    label.textContent = st.text;
    breath.timer = setTimeout(() => {
      if (!breath.running) return;
      breath.stage = (breath.stage + 1) % STAGES.length;
      if (breath.stage === 0) {
        breath.cycles += 1;
        const c = $("#breathCount");
        if (c) c.textContent = breath.cycles + " 바퀴";
      }
      breathStep();
    }, reduceMotion ? 2600 : st.ms);
  }

  function startBreath() {
    if (breath.running) return;
    breath.running = true;
    breath.stage = 0;
    breathStep();
    const btn = $("#breathToggle");
    if (btn) btn.textContent = "잠시 멈춤";
  }

  const breathToggle = $("#breathToggle");
  if (breathToggle) breathToggle.addEventListener("click", () => {
    if (breath.running) stopBreath(); else startBreath();
  });

  let verseIdx = 0;
  function srcLabel(w) {
    return w.kind === "quote"
      ? "올리비아 님의 책에서"
      : "복음 요지 · 성경 본문을 그대로 옮기지 않고 뜻을 풀어 쓴 글";
  }
  function renderVerse() {
    const v = WORDS[verseIdx % WORDS.length];
    const t = $("#verseText"), r = $("#verseRef"), g = $("#verseTag"), s = $("#verseSrc");
    if (t) t.textContent = v.text;
    if (r) r.textContent = v.ref;
    if (g) g.textContent = v.tag;
    if (s) s.textContent = srcLabel(v);
  }
  const nextVerseBtn = $("#nextVerseBtn");
  if (nextVerseBtn) nextVerseBtn.addEventListener("click", () => {
    verseIdx = (verseIdx + 1) % WORDS.length;
    renderVerse();
  });

  /* 복사 */
  function fallbackCopy(text, cb) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      if (ok) cb();
    } catch (e) { toast("복사가 되지 않았어요"); }
  }
  function copyWord(w) {
    const full = w.text + "\n— " + w.ref + " —\n엠마오 · 동행의 작은 경당 · 바울라의 기도 쉼터";
    const done = () => toast("복사했어요");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(full).then(done).catch(() => fallbackCopy(full, done));
    } else fallbackCopy(full, done);
  }
  const copyBtn = $("#copyBtn");
  if (copyBtn) copyBtn.addEventListener("click", () => copyWord(WORDS[verseIdx % WORDS.length]));

  /* 말씀 카드 PNG (1080×1350) */
  function wrapText(ctx, text, maxWidth) {
    const out = [];
    String(text).split("\n").forEach((para) => {
      const words = para.split(/\s+/).filter(Boolean);
      let line = "";
      words.forEach((w) => {
        const test = line ? line + " " + w : w;
        if (ctx.measureText(test).width <= maxWidth) { line = test; return; }
        if (line) { out.push(line); line = ""; }
        if (ctx.measureText(w).width <= maxWidth) { line = w; return; }
        let chunk = "";
        Array.from(w).forEach((ch) => {
          const t2 = chunk + ch;
          if (ctx.measureText(t2).width <= maxWidth) chunk = t2;
          else { out.push(chunk); chunk = ch; }
        });
        line = chunk;
      });
      if (line) out.push(line);
    });
    return out;
  }

  async function saveWordCard(w) {
    try {
      if (document.fonts && document.fonts.load) {
        await document.fonts.load('400 46px "NanumMyeongjo"');
        await document.fonts.load('700 28px "NanumGothic"');
      }
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
      const W = 1080, H = 1350;
      const c = document.createElement("canvas");
      c.width = W; c.height = H;
      const ctx = c.getContext("2d");

      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#FFFDF8");
      bg.addColorStop(.55, "#FBF3E3");
      bg.addColorStop(1, "#F3E6CE");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      const halo = ctx.createRadialGradient(W / 2, 320, 40, W / 2, 420, 620);
      halo.addColorStop(0, "rgba(255,232,180,.55)");
      halo.addColorStop(1, "rgba(255,232,180,0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = "rgba(200,162,90,.85)"; ctx.lineWidth = 5;
      ctx.strokeRect(46, 46, W - 92, H - 92);
      ctx.strokeStyle = "rgba(200,162,90,.45)"; ctx.lineWidth = 2;
      ctx.strokeRect(66, 66, W - 132, H - 132);

      // 십자
      ctx.strokeStyle = "#C8A25A"; ctx.lineWidth = 9; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(W / 2, 128); ctx.lineTo(W / 2, 208); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(W / 2 - 34, 162); ctx.lineTo(W / 2 + 34, 162); ctx.stroke();

      ctx.textAlign = "center";
      ctx.fillStyle = "#9C7430";
      ctx.font = '700 27px "NanumGothic"';
      ctx.fillText(w.tag, W / 2, 270);

      const long = w.text.length > 90;
      const size = long ? 40 : 46;
      const lh = long ? 66 : 78;
      ctx.fillStyle = "#20150C";
      ctx.font = '400 ' + size + 'px "NanumMyeongjo"';
      const lines = wrapText(ctx, w.text, W - 240);
      const blockH = lines.length * lh;
      const areaTop = 330, areaBottom = H - 330;
      const total = blockH + 54;
      let y = areaTop + Math.max(0, (areaBottom - areaTop - total) / 2) + size * 0.78;
      lines.forEach((ln) => {
        ctx.fillText(ln, W / 2, y);
        y += lh;
      });

      ctx.fillStyle = "#7A5A2C";
      ctx.font = '400 30px "NanumMyeongjo"';
      ctx.fillText(w.ref, W / 2, Math.min(y - lh + 46, H - 330));

      // 금빛 구분선
      const dy = H - 268;
      ctx.strokeStyle = "rgba(200,162,90,.55)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(W / 2 - 90, dy); ctx.lineTo(W / 2 - 12, dy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(W / 2 + 12, dy); ctx.lineTo(W / 2 + 90, dy); ctx.stroke();
      ctx.fillStyle = "#C8A25A";
      ctx.beginPath(); ctx.arc(W / 2, dy, 4, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = "#9C7430";
      ctx.font = '400 24px "NanumGothic"';
      ctx.fillText("오늘, 당신의 동행은 누구였나요?", W / 2, H - 210);

      ctx.fillStyle = "#6B4E22";
      ctx.font = '700 28px "NanumGothic"';
      ctx.fillText("엠마오 · 동행의 작은 경당", W / 2, H - 158);

      ctx.fillStyle = "#B8A184";
      ctx.font = '400 22px "NanumGothic"';
      ctx.fillText("바울라의 기도 쉼터", W / 2, H - 112);

      const name = "묵상카드_" + (w.ref.replace(/[^\w가-힣]/g, "").slice(0, 22) || "엠마오") + ".png";
      c.toBlob((blob) => {
        if (!blob) { toast("카드를 만들지 못했어요"); return; }
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url; a.download = name;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 4000);
        toast("묵상 카드를 저장했어요");
      }, "image/png");
    } catch (e) {
      toast("카드를 만들지 못했어요");
    }
  }
  const saveCardBtn = $("#saveCardBtn");
  if (saveCardBtn) saveCardBtn.addEventListener("click", () => saveWordCard(WORDS[verseIdx % WORDS.length]));

  /* ───────── 3. 묵주 한 단 ───────── */
  const beadRow = $("#beadRow");
  let completed = 0;          // 0 ~ 11
  let mysteryKey = "joy";

  function weekdayMystery() {
    const d = new Date().getDay(); // 0 일
    return { 0: "glory", 1: "joy", 2: "sorrow", 3: "glory", 4: "light", 5: "sorrow", 6: "joy" }[d] || "joy";
  }

  function buildBeads() {
    if (!beadRow) return;
    beadRow.innerHTML = "";
    for (let i = 1; i <= 10; i++) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "bead small";
      b.dataset.bead = String(i);
      b.setAttribute("aria-label", "성모송 " + i + "번째 알");
      b.innerHTML = '<span class="num">' + i + "</span>";
      b.addEventListener("click", () => tapBead(i));
      beadRow.appendChild(b);
    }
    const large = $(".bead.large");
    if (large) {
      large.innerHTML = '<span class="num">주</span>';
      large.addEventListener("click", () => tapBead(0));
    }
  }

  function setMystery(key) {
    if (!MYSTERIES[key]) return;
    mysteryKey = key;
    $$("#mysteryChips .chip").forEach((c) => c.classList.toggle("on", c.dataset.mystery === key));
    renderMysteryLine();
  }

  function renderMysteryLine() {
    const m = MYSTERIES[mysteryKey];
    const line = $("#mysteryLine");
    if (line) line.textContent = m.name + " · 제1단 — " + m.decades[0];
  }

  function refreshBeads() {
    $$(".bead").forEach((b) => {
      const idx = Number(b.dataset.bead);
      b.classList.toggle("done", idx < completed);
      b.classList.toggle("next", idx === completed);
      b.disabled = idx !== completed;
    });
  }

  function tapBead(idx) {
    if (idx !== completed) {
      toast(idx < completed ? "이미 바친 알이에요" : "다음 알을 눌러 주세요");
      return;
    }
    chime(idx);
    completed += 1;
    refreshBeads();

    const title = $("#prayerTitle");
    const text = $("#prayerText");
    const prog = $("#prayerProgress");
    const m = MYSTERIES[mysteryKey];

    if (idx === 0) {
      if (title) title.textContent = "주님의 기도";
      if (text) text.textContent = OUR_FATHER;
      if (prog) prog.textContent = "다음은 성모송 1번째 알입니다.";
    } else if (idx >= 1 && idx <= 10) {
      if (title) title.textContent = "성모송  " + idx + " / 10";
      if (text) {
        text.innerHTML = escapeHtml(HAIL_MARY) +
          '<span class="arrow">' + escapeHtml(ARROWS[(idx - 1) % ARROWS.length]) + "</span>";
      }
      if (prog) prog.textContent = m.name + " · " + m.decades[0];
    }

    if (completed >= 11) {
      if (title) title.textContent = "영광송 · 한 단을 마치셨습니다";
      if (text) {
        text.innerHTML = escapeHtml(GLORIA) +
          '<span class="arrow">' + escapeHtml(m.name + " 제1단을 함께 묵상하셨습니다. 수고하셨어요.") + "</span>";
      }
      if (prog) prog.textContent = "10알을 다 바쳤습니다. 잠시 조용히 머물러 보세요.";
      toast("한 단을 마치셨습니다 🙏");
      if (scene) scene.celebrateWorry();
    }
  }

  function resetRosary(keepMystery) {
    completed = 0;
    refreshBeads();
    const title = $("#prayerTitle");
    const text = $("#prayerText");
    const prog = $("#prayerProgress");
    if (title) title.textContent = "첫 알을 눌러 주세요";
    if (text) text.textContent = "큰 알에서 주님의 기도를, 이어서 작은 알 열 개에서 성모송을 바칩니다. 알이 하나씩 따뜻하게 밝아집니다.";
    if (prog) prog.textContent = "";
    if (!keepMystery) setMystery(weekdayMystery());
  }

  $$("#mysteryChips .chip").forEach((chip) => {
    chip.addEventListener("click", () => { setMystery(chip.dataset.mystery); resetRosary(true); });
  });
  const rosaryReset = $("#rosaryReset");
  if (rosaryReset) rosaryReset.addEventListener("click", () => resetRosary(false));

  /* ───────── 3-2. 오늘의 묵주기도 (큰 글씨 다섯 단) ───────── */
  const TODAY_KEY = "chapel_today_rosary_v1";
  const WEEKDAY_KO = ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"];
  const MYSTERY_DAY_NOTE = {
    joy: "월요일과 토요일에는 환희의 신비를 바칩니다.",
    light: "목요일에는 빛의 신비를 바칩니다.",
    sorrow: "화요일과 금요일에는 고통의 신비를 바칩니다.",
    glory: "수요일과 일요일에는 영광의 신비를 바칩니다."
  };
  const decadesEl = $("#decades");
  let todayKey = null;
  let todayFilled = [0, 0, 0, 0, 0];

  function todayStamp() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function loadToday() {
    let next = [0, 0, 0, 0, 0];
    try {
      const raw = localStorage.getItem(TODAY_KEY);
      const obj = raw ? JSON.parse(raw) : null;
      if (obj && obj.date === todayStamp() && obj.key === todayKey && Array.isArray(obj.filled) && obj.filled.length === 5) {
        next = obj.filled.map((n) => Math.max(0, Math.min(10, Number(n) || 0)));
      }
    } catch (e) { next = [0, 0, 0, 0, 0]; }
    todayFilled = next;
  }

  function saveToday() {
    try {
      localStorage.setItem(TODAY_KEY, JSON.stringify({ date: todayStamp(), key: todayKey, filled: todayFilled }));
    } catch (e) { /* 저장이 막혀도 화면은 계속 */ }
  }

  function buildDecades() {
    if (!decadesEl || !MYSTERIES[todayKey]) return;
    const m = MYSTERIES[todayKey];
    decadesEl.innerHTML = "";
    m.decades.forEach((text, i) => {
      const card = document.createElement("article");
      card.className = "decade";
      card.dataset.d = String(i);

      const head = document.createElement("div");
      head.className = "dec-head";
      const no = document.createElement("span");
      no.className = "dec-no";
      no.textContent = "제" + (i + 1) + "단";
      const chk = document.createElement("span");
      chk.className = "dec-check";
      chk.setAttribute("aria-hidden", "true");
      chk.textContent = "✓ 다 바쳤어요";
      const undo = document.createElement("button");
      undo.type = "button";
      undo.className = "dec-undo";
      undo.textContent = "↺ 되돌리기";
      undo.setAttribute("aria-label", "제" + (i + 1) + "단 한 알 되돌리기");
      undo.hidden = true;
      undo.addEventListener("click", () => {
        todayFilled[i] = 0;
        saveToday();
        paintDecades();
      });
      head.appendChild(no); head.appendChild(chk); head.appendChild(undo);

      const p = document.createElement("p");
      p.className = "dec-text";
      p.textContent = text;

      const row = document.createElement("div");
      row.className = "dec-beads";
      row.setAttribute("role", "group");
      row.setAttribute("aria-label", "제" + (i + 1) + "단 성모송 열 알");
      for (let n = 1; n <= 10; n++) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "tbead";
        b.dataset.bead = String(n);
        b.setAttribute("aria-label", "제" + (i + 1) + "단 " + n + "번째 알");
        b.textContent = String(n);
        b.addEventListener("click", () => tapTodayBead(i, n));
        row.appendChild(b);
      }

      card.appendChild(head);
      card.appendChild(p);
      card.appendChild(row);
      decadesEl.appendChild(card);
    });
  }

  function tapTodayBead(i, n) {
    if (todayFilled[i] >= n) { toast("이미 바친 알이에요"); return; }
    todayFilled[i] = n;
    chime(n);
    saveToday();
    paintDecades();
    if (n === 10) {
      toast("제" + (i + 1) + "단 열 알을 바쳤어요 🙏");
      if (scene && todayFilled.every((v) => v >= 10)) scene.celebrateWorry();
    }
  }

  function paintDecades() {
    if (!decadesEl) return;
    let total = 0, doneCount = 0;
    Array.prototype.forEach.call(decadesEl.children, (card, i) => {
      const filled = todayFilled[i] || 0;
      total += filled;
      if (filled >= 10) doneCount += 1;
      card.classList.toggle("done", filled >= 10);
      Array.prototype.forEach.call(card.querySelectorAll(".tbead"), (b, idx) => {
        b.classList.toggle("on", idx < filled);
      });
      const undo = card.querySelector(".dec-undo");
      if (undo) undo.hidden = filled === 0;
    });
    const prog = $("#todayProgress");
    if (prog) {
      prog.textContent = doneCount >= 5
        ? "오늘 다섯 단 50알을 모두 바쳤습니다. 감사합니다."
        : "오늘 " + doneCount + "단 · " + total + "알 / 50알을 바쳤습니다." + (total > 0 ? " 이어서 바치실 수 있어요." : "");
    }
    const done = $("#todayDone");
    if (done) done.hidden = doneCount < 5;
  }

  function renderToday() {
    const k = weekdayMystery();
    const changed = k !== todayKey;
    todayKey = k;
    if (changed || !decadesEl || !decadesEl.children.length) buildDecades();
    loadToday();
    const d = new Date();
    const dateEl = $("#todayDate");
    const myst = $("#todayMystery");
    const why = $("#todayWhy");
    if (dateEl) dateEl.textContent = d.getFullYear() + "년 " + (d.getMonth() + 1) + "월 " + d.getDate() + "일 " + WEEKDAY_KO[d.getDay()];
    if (myst) myst.textContent = MYSTERIES[todayKey].name;
    if (why) why.textContent = MYSTERY_DAY_NOTE[todayKey] || "";
    paintDecades();
  }

  const todayReset = $("#todayReset");
  let todayArmed = 0;
  if (todayReset) todayReset.addEventListener("click", () => {
    if (!todayFilled.some((v) => v > 0)) { toast("아직 바친 알이 없어요"); return; }
    if (!todayArmed) {
      todayArmed = Date.now();
      todayReset.textContent = "정말 처음부터? 한 번 더 눌러 주세요";
      setTimeout(() => {
        todayArmed = 0;
        if (todayReset) todayReset.textContent = "처음부터";
      }, 4200);
      return;
    }
    todayArmed = 0;
    todayReset.textContent = "처음부터";
    todayFilled = [0, 0, 0, 0, 0];
    saveToday();
    paintDecades();
    toast("오늘의 묵주기도를 처음부터 다시 바칩니다");
  });

  const todayToRosary = $("#todayToRosary");
  if (todayToRosary) todayToRosary.addEventListener("click", () => openSheet("rosary"));
  const rosaryToToday = $("#rosaryToToday");
  if (rosaryToToday) rosaryToToday.addEventListener("click", () => openSheet("today"));
  const todayToNamed = $("#todayToNamed");
  if (todayToNamed) todayToNamed.addEventListener("click", () => openSheet("named"));

  /* ───────── 3-3. 이름을 담은 기도 (가족 · 환우 곁 큰 글씨 기도) ─────────
     · 적은 이름은 이 화면 안에서만 쓰고 어디에도 보내지·저장하지 않습니다.
  */
  const NP_FALLBACK = "사랑하는 이";
  const NP_NOTE = {
    family: "주님의 기도·성모송을 그분의 이름으로 바칩니다.",
    sick: "병상 곁에서 천천히 소리 내어 읽어 보세요.",
    legion: "회합·병문안에서 화면을 함께 보며 읽습니다."
  };
  const npState = { name: "", prayer: "family", big: false, wake: null };

  /* 받침에 따라 을/를, 이/가를 골라 줍니다 (한글이 아니면 두 꼴을 함께 보임) */
  function josaFor(word, kind) {
    const pair = kind === "이" ? ["이", "가"] : ["을", "를"];
    const s = String(word || "").replace(/\s+$/, "");
    const ch = s.charCodeAt(s.length - 1);
    if (ch >= 0xAC00 && ch <= 0xD7A3) return ((ch - 0xAC00) % 28 !== 0) ? pair[0] : pair[1];
    return pair[0] + "(" + pair[1] + ")";
  }

  function buildNamedPrayer(key, rawName) {
    const name = String(rawName || "").trim() || NP_FALLBACK;
    const n = '<span class="np-name">' + escapeHtml(name) + "</span>";
    const eul = josaFor(name, "을");
    const i = josaFor(name, "이");
    const intent = '<p class="np-intent">' + n + eul + " 위하여 이 기도를 바칩니다.</p>";

    if (key === "sick") {
      return intent +
        '<h3 class="np-title">병자를 위한 위로 기도</h3>' +
        "<p>자비하신 주님,<br>병상에 있는 " + n + " 곁에 머무르소서.</p>" +
        "<p>몸이 아플 때에도 마음이 주님의 평화 안에 쉬게 하시고,<br>두려운 순간마다 당신의 손을 붙들게 하소서.</p>" +
        "<p>" + n + i + " 견디기 힘든 순간마다<br>주님의 위로가 가까이 있게 하시고,<br>돌보는 이들의 손길에 사랑과 지혜를 더하소서.</p>" +
        "<p>치유하시는 주님이시니, 주님의 뜻대로<br>" + n + "에게 건강과 평안을 베풀어 주소서.</p>" +
        "<p>성모 마리아님, 아드님의 어머니이시니<br>" + n + eul + " 위하여 빌어주소서.</p>" +
        "<p>우리 주 그리스도를 통하여 비나이다. 아멘.</p>";
    }

    if (key === "legion") {
      return intent +
        '<h3 class="np-title">함께 바치는 짧은 기도</h3>' +
        "<p>성령님, 지금 저희와 함께 계시니 감사합니다.<br>오늘 " + n + " 곁의 아픔과 저희 서로의 하루를 가만히 돌아봅니다.</p>" +
        "<p>서로의 몫을 가볍게 여기지 않게 하시고,<br>말할 때도 침묵할 때도 사랑이 먼저이게 하소서.</p>" +
        "<p>마리아님, 저희의 어머니이시여,<br>" + n + eul + " 위하여 빌어주소서.</p>" +
        "<p>주님, 저희가 함께 바친 이 기도를 받으시고,<br>오늘 저희가 만나는 모든 이에게 평화를 전하게 하소서. 아멘.</p>";
    }

    // family — 보편 주님의 기도 · 성모송 · 영광송
    const hm = HAIL_MARY.split("저희 죄인을 위하여 빌어주소서.");
    const hail = escapeHtml(hm[0]) +
      "저희 죄인을 위하여,<br>그리고 " + n + eul + " 위하여 빌어주소서." +
      escapeHtml(hm[1] || "");
    return intent +
      '<h3 class="np-title">주님의 기도</h3>' +
      "<p>" + escapeHtml(OUR_FATHER) + "</p>" +
      '<h3 class="np-title">성모송</h3>' +
      "<p>" + hail + "</p>" +
      '<h3 class="np-title">영광송</h3>' +
      "<p>" + escapeHtml(GLORIA) + "</p>" +
      '<p class="np-close">주님, ' + n + eul + " 사랑으로 돌보아 주소서.</p>";
  }

  function renderNamed() {
    const box = $("#npPrayer");
    if (!box) return;
    box.innerHTML = buildNamedPrayer(npState.prayer, npState.name);
    box.classList.toggle("big", npState.big);
    const note = $("#npPrayerNote");
    if (note) note.textContent = NP_NOTE[npState.prayer] || "";
  }

  const npName = $("#npName");
  function clearNamedName() {
    npState.name = "";
    if (npName) npName.value = "";
    renderNamed();
  }
  if (npName) npName.addEventListener("input", () => {
    npState.name = npName.value;
    renderNamed();
  });
  $$("#npNameChips .tiny-chip").forEach((b) => b.addEventListener("click", () => {
    npState.name = b.dataset.name || "";
    if (npName) { npName.value = npState.name; npName.focus({ preventScroll: true }); }
    renderNamed();
  }));
  $$("#npPrayerChips .chip").forEach((b) => b.addEventListener("click", () => {
    npState.prayer = b.dataset.prayer || "family";
    $$("#npPrayerChips .chip").forEach((c) => c.classList.toggle("on", c === b));
    renderNamed();
  }));
  function setNpSize(big) {
    npState.big = !!big;
    const a = $("#npSizeNormal"), b = $("#npSizeBig");
    if (a) { a.classList.toggle("on", !npState.big); a.setAttribute("aria-pressed", npState.big ? "false" : "true"); }
    if (b) { b.classList.toggle("on", npState.big); b.setAttribute("aria-pressed", npState.big ? "true" : "false"); }
    renderNamed();
  }
  const npSizeNormal = $("#npSizeNormal");
  if (npSizeNormal) npSizeNormal.addEventListener("click", () => setNpSize(false));
  const npSizeBig = $("#npSizeBig");
  if (npSizeBig) npSizeBig.addEventListener("click", () => setNpSize(true));

  /* 화면 꺼짐 방지 (지원하는 브라우저에서만, 기도하는 동안만) */
  function wakeNote(msg) {
    const el = $("#npWakeNote");
    if (el) el.textContent = msg;
  }
  function setWakeBtn() {
    const btn = $("#npWakeBtn");
    if (!btn) return;
    const on = !!npState.wake;
    btn.textContent = on ? "💡 화면 꺼짐 방지 중" : "💡 화면 꺼짐 방지";
    btn.setAttribute("aria-pressed", on ? "true" : "false");
  }
  async function releaseWake() {
    if (!npState.wake) return;
    try { await npState.wake.release(); } catch (e) { /* 무시 */ }
    npState.wake = null;
    setWakeBtn();
  }
  const npWakeBtn = $("#npWakeBtn");
  if (npWakeBtn) npWakeBtn.addEventListener("click", async () => {
    if (npState.wake) {
      await releaseWake();
      wakeNote("화면 꺼짐 방지를 껐습니다.");
      return;
    }
    if (!("wakeLock" in navigator)) {
      wakeNote("이 브라우저에서는 화면 꺼짐 방지를 켜지 못해요. 폰 설정에서 화면 꺼짐 시간을 늘려 주세요.");
      return;
    }
    try {
      npState.wake = await navigator.wakeLock.request("screen");
      npState.wake.addEventListener("release", () => { npState.wake = null; setWakeBtn(); });
      setWakeBtn();
      wakeNote("기도하는 동안 화면이 꺼지지 않습니다.");
    } catch (e) {
      wakeNote("화면 꺼짐 방지를 켜지 못했어요. 폰 설정에서 화면 꺼짐 시간을 늘려 주세요.");
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden" && npState.wake) releaseWake();
  });

  /* ───────── 3-4. 잠들기 전 3분 하루 성찰 ─────────
     · 적은 글은 어디에도 저장하지 않습니다(localStorage·서버 모두).
     · [빛으로 보내기]를 누르면 화면에서만 빛이 되어 사라집니다.
  */
  const exSteps = $$("#sheet-examen .ex-step");
  const exDots = $$("#sheet-examen .ex-dot");
  const exWrap = $("#exWrap");
  const exDone = $("#exDone");
  const exVeil = $("#exDissolve");
  let exStep = 0;
  let exBusy = false;

  function showExStep(i) {
    if (!exSteps.length) return;
    exStep = Math.max(0, Math.min(exSteps.length - 1, i));
    exSteps.forEach((s, k) => { s.hidden = k !== exStep; });
    exDots.forEach((d, k) => d.classList.toggle("on", k <= exStep));
    const prev = $("#exPrev"), next = $("#exNext"), send = $("#exSend");
    if (prev) prev.disabled = exStep === 0;
    if (next) next.hidden = exStep === exSteps.length - 1;
    if (send) send.hidden = exStep !== exSteps.length - 1;
  }

  function resetExamen(clearText) {
    if (clearText) $$("#sheet-examen .ex-input").forEach((t) => { t.value = ""; });
    if (exDone) exDone.hidden = true;
    if (exWrap) exWrap.hidden = false;
    showExStep(0);
  }

  /* 빛 입자 — 하루 성찰의 글을 금빛으로 흩날립니다 */
  function lightBurst(rect, n) {
    if (!fxCanvas || reduceMotion) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    fxCanvas.width = Math.floor(window.innerWidth * dpr);
    fxCanvas.height = Math.floor(window.innerHeight * dpr);
    const ctx = fxCanvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (fxWrap) fxWrap.style.opacity = "1";
    const r = (rect && rect.width) ? rect : { left: window.innerWidth / 2 - 120, top: window.innerHeight / 2, width: 240, height: 40 };
    const parts = [];
    for (let i = 0; i < (n || 130); i++) {
      parts.push({
        x: r.left + Math.random() * r.width,
        y: r.top + Math.random() * r.height,
        vx: (Math.random() - .5) * 28,
        vy: -40 - Math.random() * 115,
        r: 1.1 + Math.random() * 3.2,
        life: 0,
        max: 1.6 + Math.random() * 1.7
      });
    }
    const t0 = performance.now();
    let last = t0;
    cancelAnimationFrame(fxRaf);
    function frame(now) {
      const dt = Math.min(.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      let alive = 0;
      parts.forEach((p) => {
        p.life += dt;
        if (p.life > p.max) return;
        alive++;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy -= 9 * dt;
        p.vx += Math.sin((p.y + p.life * 80) * .02) * 10 * dt;
        const a = Math.max(0, 1 - p.life / p.max);
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.4);
        g.addColorStop(0, "rgba(255,250,224," + (a * .95) + ")");
        g.addColorStop(.42, "rgba(255,208,120," + (a * .58) + ")");
        g.addColorStop(1, "rgba(255,176,66,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3.4, 0, Math.PI * 2);
        ctx.fill();
      });
      if (alive > 0 && now - t0 < 5200) fxRaf = requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
    fxRaf = requestAnimationFrame(frame);
  }

  function releaseExamen() {
    if (exBusy) return;
    const inputs = $$("#sheet-examen .ex-input");
    const texts = inputs.map((t) => t.value.trim()).filter(Boolean);
    const finish = () => {
      exBusy = false;
      inputs.forEach((t) => { t.value = ""; });
      if (exWrap) exWrap.hidden = true;
      if (exDone) exDone.hidden = false;
      const body = $("#sheet-examen .sheet-body");
      if (body) body.scrollTop = 0;
      toast("적으신 글은 어디에도 남지 않고 빛이 되어 사라졌습니다");
    };
    if (reduceMotion || !exVeil) { finish(); return; }

    exBusy = true;
    const inner = exVeil.querySelector(".ex-veil-inner");
    if (inner) {
      inner.innerHTML = texts.length
        ? texts.map((t) => "<p>" + escapeHtml(t) + "</p>").join("")
        : "<p>마음으로 읽은 오늘을<br>주님께 그대로 맡깁니다.</p>";
    }
    exVeil.hidden = false;
    exVeil.classList.remove("fading");
    exVeil.classList.add("show");
    const rect = inner ? inner.getBoundingClientRect() : null;
    lightBurst(rect, 90);
    if (scene) scene.celebrateWorry();
    setTimeout(() => exVeil.classList.add("fading"), 900);
    setTimeout(() => {
      if (inner) lightBurst(inner.getBoundingClientRect(), 120);
    }, 1000);
    setTimeout(() => {
      exVeil.classList.remove("show", "fading");
      exVeil.hidden = true;
      if (inner) inner.innerHTML = "";
      finish();
    }, 2500);
  }

  const exPrev = $("#exPrev");
  if (exPrev) exPrev.addEventListener("click", () => showExStep(exStep - 1));
  const exNext = $("#exNext");
  if (exNext) exNext.addEventListener("click", () => showExStep(exStep + 1));
  const exSend = $("#exSend");
  if (exSend) exSend.addEventListener("click", releaseExamen);
  const exAgain = $("#exAgain");
  if (exAgain) exAgain.addEventListener("click", () => resetExamen(true));
  const exToEntrance = $("#exToEntrance");
  if (exToEntrance) exToEntrance.addEventListener("click", showEntrance);
  showExStep(0);
  setNpSize(false);

  /* ───────── 4. 걱정 비움 ───────── */
  let worrySel = "";
  $$("#worryChips .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      worrySel = chip.dataset.worry;
      $$("#worryChips .chip").forEach((c) => c.classList.toggle("on", c === chip));
    });
  });

  function resetWorryPanel() {
    const body = $("#worryBody");
    const done = $("#releaseDone");
    const formParts = [$("#worryChips"), $("#worryInput"), $("#releaseBtn"), body ? body.querySelector(".lead") : null, body ? body.querySelector(".field") : null];
    formParts.forEach((el) => { if (el) { el.hidden = false; if (el.style) el.style.display = ""; } });
    if (done) done.hidden = true;
    const input = $("#worryInput");
    if (input) input.value = "";
    worrySel = "";
    $$("#worryChips .chip").forEach((c) => c.classList.remove("on"));
  }

  const releaseBtn = $("#releaseBtn");
  if (releaseBtn) releaseBtn.addEventListener("click", () => {
    const input = $("#worryInput");
    const typed = input ? input.value.trim() : "";
    const text = typed || worrySel || "내 마음의 걱정";
    // 적은 글은 저장하지 않고 즉시 지웁니다.
    if (input) input.value = "";
    worrySel = "";

    dissolveWorry(text, releaseBtn);
    if (scene) scene.celebrateWorry();

    const body = $("#worryBody");
    const done = $("#releaseDone");
    if (body) {
      [body.querySelector(".lead"), $("#worryChips"), body.querySelector(".field"), $("#releaseBtn")].forEach((el) => {
        if (el) el.style.display = "none";
      });
    }
    setTimeout(() => { if (done) done.hidden = false; }, reduceMotion ? 0 : 900);
  });

  const worryAgain = $("#worryAgain");
  if (worryAgain) worryAgain.addEventListener("click", resetWorryPanel);

  /* 금빛 입자로 사라지는 연출 */
  const fxCanvas = $("#fx-canvas");
  const fxWrap = $("#fx-canvas-wrap");
  let fxRaf = 0;
  function dissolveWorry(text, originEl) {
    if (!fxCanvas || reduceMotion) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    fxCanvas.width = Math.floor(window.innerWidth * dpr);
    fxCanvas.height = Math.floor(window.innerHeight * dpr);
    const ctx = fxCanvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const r = originEl && originEl.getBoundingClientRect
      ? originEl.getBoundingClientRect()
      : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
    const ox = r.left + r.width / 2;
    const oy = r.top + r.height / 2;
    if (fxWrap) fxWrap.style.opacity = "1";

    const parts = [];
    const n = 150;
    for (let i = 0; i < n; i++) {
      parts.push({
        x: ox + (Math.random() - .5) * (r.width || 160),
        y: oy + (Math.random() - .5) * 26,
        vx: (Math.random() - .5) * 42,
        vy: -35 - Math.random() * 90,
        r: 1.2 + Math.random() * 3.4,
        life: 0,
        max: 1.5 + Math.random() * 1.3
      });
    }
    const t0 = performance.now();
    let last = t0;
    cancelAnimationFrame(fxRaf);

    function frame(now) {
      const dt = Math.min(.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      let alive = 0;
      parts.forEach((p) => {
        p.life += dt;
        if (p.life > p.max) return;
        alive++;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy -= 10 * dt;
        p.vx += Math.sin((p.y + p.life * 90) * .02) * 8 * dt;
        const a = Math.max(0, 1 - p.life / p.max);
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.2);
        g.addColorStop(0, "rgba(255,246,208," + (a * .95) + ")");
        g.addColorStop(.4, "rgba(255,203,110," + (a * .55) + ")");
        g.addColorStop(1, "rgba(255,170,60,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
      });
      if (alive > 0 && now - t0 < 4200) {
        fxRaf = requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    }
    fxRaf = requestAnimationFrame(frame);
  }

  /* ───────── 5. 종 울리기 · 삼종기도 ───────── */
  const bellBtn = $("#bellBtn");
  const bellNote = $("#bellNote");
  let bellBusy = 0;

  function ringBell(mode) {
    const ok = mode === "three" ? Bell.three() : Bell.one();
    if (!ok) { if (bellNote) bellNote.textContent = "이 브라우저에서는 종소리를 낼 수 없어요."; return; }
    if (bellBtn) {
      bellBtn.classList.remove("ringing");
      void bellBtn.offsetWidth;
      bellBtn.classList.add("ringing");
      setTimeout(() => bellBtn.classList.remove("ringing"), 2200);
    }
    if (bellNote) {
      bellNote.textContent = mode === "three"
        ? "종이 세 번 울립니다. 잠시 마음을 가다듬어 보세요."
        : "종이 맑게 울립니다. 여운이 사라질 때까지 가만히 들어 보세요.";
    }
    clearTimeout(bellBusy);
    bellBusy = setTimeout(() => {
      if (bellNote) bellNote.textContent = "언제든 다시 울릴 수 있어요.";
    }, mode === "three" ? 7200 : 3600);
  }
  if (bellBtn) bellBtn.addEventListener("click", () => ringBell("one"));
  const bellOne = $("#bellOne");
  if (bellOne) bellOne.addEventListener("click", () => ringBell("one"));
  const bellThree = $("#bellThree");
  if (bellThree) bellThree.addEventListener("click", () => ringBell("three"));

  /* 삼종기도 단계 */
  const ANGELUS = [
    {
      text: "주님의 천사가 마리아께 아뢰니\n성령으로 잉태하셨나이다.",
      hint: "성모송 한 번을 바칩니다."
    },
    {
      text: "“주님의 종이오니\n그대로 제게 이루어지소서!”",
      hint: "성모송 한 번을 바칩니다."
    },
    {
      text: "이에 말씀이 사람이 되시어\n저희 가운데 계시나이다.",
      hint: "성모송 한 번을 바칩니다."
    },
    {
      text: "천주의 성모님, 저희를 위하여 빌어주시어\n그리스도께서 약속하신 영원한 생명을 얻게 하소서.",
      hint: "성모님의 전구로 삼종기도의 계응을 마칩니다."
    },
    {
      text: "기도합시다.\n하느님, 천사의 아룀으로 성자께서 사람이 되심을 알았으니 성자의 수난과 십자가로 부활의 영광에 이르는 은총을 저희에게 내려 주소서. 우리 주 그리스도를 통하여 비나이다.\n아멘.",
      hint: "삼종기도를 마쳤습니다. 오늘 하루도 주님과 함께 걸어가소서."
    }
  ];
  let angelusStep = -1;
  const angelusBox = $("#angelusBox");
  const angelusText = $("#angelusText");
  const angelusHint = $("#angelusHint");
  const angelusStepNo = $("#angelusStepNo");
  const angelusToggle = $("#angelusToggle");
  const angelusPrev = $("#angelusPrev");
  const angelusNext = $("#angelusNext");
  const hailmaryBox = $("#hailmaryBox");
  const hailmaryText = $("#hailmaryText");
  const hailmaryToggle = $("#hailmaryToggle");
  if (hailmaryText) hailmaryText.textContent = HAIL_MARY;

  function renderAngelus() {
    if (!angelusBox) return;
    if (angelusStep < 0) { angelusBox.hidden = true; return; }
    angelusBox.hidden = false;
    const step = ANGELUS[angelusStep];
    if (angelusText) angelusText.textContent = step.text;
    if (angelusHint) angelusHint.textContent = step.hint;
    if (angelusStepNo) angelusStepNo.textContent = (angelusStep + 1) + " / " + ANGELUS.length;
    if (angelusPrev) angelusPrev.disabled = angelusStep === 0;
    if (angelusNext) angelusNext.textContent = angelusStep === ANGELUS.length - 1 ? "마침" : "다음";
    if (angelusToggle) angelusToggle.textContent = angelusStep < 0 ? "기도 시작" : "처음부터";
  }

  function startAngelus() {
    angelusStep = 0;
    renderAngelus();
    Bell.three();
    if (bellBtn) {
      bellBtn.classList.add("ringing");
      setTimeout(() => bellBtn.classList.remove("ringing"), 2200);
    }
    if (bellNote) bellNote.textContent = "종을 세 번 울리며 삼종기도를 시작합니다.";
  }

  if (angelusToggle) angelusToggle.addEventListener("click", () => {
    if (angelusStep < 0) startAngelus();
    else { angelusStep = 0; renderAngelus(); Bell.three(); }
  });
  if (angelusNext) angelusNext.addEventListener("click", () => {
    if (angelusStep < ANGELUS.length - 1) {
      angelusStep += 1;
      renderAngelus();
      Bell.one();
    } else {
      toast("삼종기도를 마쳤습니다 🙏");
      if (bellNote) bellNote.textContent = "삼종기도를 마쳤습니다. 잠시 조용히 머물러 보세요.";
    }
  });
  if (angelusPrev) angelusPrev.addEventListener("click", () => {
    if (angelusStep > 0) { angelusStep -= 1; renderAngelus(); }
  });
  if (hailmaryToggle) hailmaryToggle.addEventListener("click", () => {
    if (!hailmaryBox) return;
    hailmaryBox.hidden = !hailmaryBox.hidden;
    hailmaryToggle.textContent = hailmaryBox.hidden ? "성모송 전문 보기" : "성모송 접기";
  });

  const peaceHello = $("#peaceHello");
  if (peaceHello) peaceHello.addEventListener("click", () => {
    peaceHello.textContent = "평화가 함께하기를 🙏";
    toast("마음으로 평화의 인사를 건넸어요");
  });

  /* ───────── 6. 그리운 이 추모 초 ───────── */
  const MEM_KEY = "chapel_memorial_v1";
  let memorials = [];

  function loadMemorials() {
    try {
      const raw = localStorage.getItem(MEM_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      memorials = Array.isArray(arr) ? arr.filter((m) => m && (typeof m.name === "string" || typeof m.note === "string")) : [];
    } catch (e) { memorials = []; }
    renderMemList();
    renderMemPrayer();
    if (scene && memorials.length) scene.restoreMemorial(Math.min(memorials.length, 13));
  }
  function saveMemorials() {
    try { localStorage.setItem(MEM_KEY, JSON.stringify(memorials.slice(-40))); } catch (e) { /* 저장 실패는 조용히 */ }
  }
  function renderMemList() {
    const list = $("#memList");
    if (!list) return;
    if (!memorials.length) {
      list.innerHTML = '<p class="mem-empty">아직 켠 하얀 초가 없어요. 첫 초를 켜 보세요.</p>';
      return;
    }
    const shown = memorials.slice(-7).reverse();
    list.innerHTML =
      '<p class="tiny" style="margin:2px 0 4px">이 기기에 남은 추모 초 ' + memorials.length + "개</p>" +
      shown.map((m) => {
        const name = m.name ? escapeHtml(m.name) : "이름 없이 기억하는 이";
        const note = m.note ? '<span class="mem-note">' + escapeHtml(m.note) + "</span>" : "";
        return '<div class="mem-item"><span class="mem-flame" aria-hidden="true">🤍</span><span class="mem-body"><span class="mem-name">' +
          name + "</span>" + note + '</span><span class="when">' + fmtTime(m.ts) + "</span></div>";
      }).join("");
  }
  function renderMemPrayer() {
    const el = $("#memPrayerText");
    if (!el) return;
    const named = memorials.length ? memorials[memorials.length - 1].name : "";
    const who = named ? escapeHtml(named) : "이름을 부르지 못한 이";
    el.innerHTML =
      "주님, " + who + "에게 영원한 안식을 주소서.<br>" +
      "영원한 빛을 그에게 비추소서.<br>" +
      "세상을 떠난 모든 이와 함께<br>" +
      "하느님의 자비로 평화의 안식을 얻게 하소서. 아멘.";
  }

  const memLightBtn = $("#memLightBtn");
  if (memLightBtn) memLightBtn.addEventListener("click", () => {
    const nameInput = $("#memName");
    const noteInput = $("#memNote");
    const name = nameInput ? nameInput.value.trim() : "";
    const note = noteInput ? noteInput.value.trim() : "";
    const ok = scene ? scene.addMemorialCandle() : true;
    if (!ok) { toast("하얀 초 자리가 가득 찼어요. 마음속으로 기억해 주세요."); return; }
    memorials.push({ name: name, note: note, ts: Date.now() });
    saveMemorials();
    renderMemList();
    renderMemPrayer();
    if (nameInput) nameInput.value = "";
    if (noteInput) noteInput.value = "";
    toast(name ? name + " 님을 기억하며 초를 켰어요" : "그리운 이들을 기억하며 초를 켰어요");
  });

  const memClear = $("#memClear");
  let memArmed = 0;
  if (memClear) memClear.addEventListener("click", () => {
    if (!memorials.length) { toast("지울 기록이 없어요"); return; }
    if (!memArmed) {
      memArmed = Date.now();
      memClear.textContent = "정말 지우려면 한 번 더 눌러 주세요";
      setTimeout(() => {
        memArmed = 0;
        if (memClear) memClear.textContent = "이 기기의 추모 초 기록 지우기";
      }, 4000);
      return;
    }
    memArmed = 0;
    memorials = [];
    try { localStorage.removeItem(MEM_KEY); } catch (e) { /* 무시 */ }
    memClear.textContent = "이 기기의 추모 초 기록 지우기";
    renderMemList();
    renderMemPrayer();
    toast("이 기기의 기록을 지웠어요. 화면의 초는 이번 방문 동안 그대로 남습니다.");
  });

  /* ───────── 7. 신앙 한 줄 묵상 ───────── */
  let wordIdx = Math.floor(Math.random() * WORDS.length);
  function renderWord() {
    const w = WORDS[wordIdx % WORDS.length];
    const src = $("#wordSrc"), text = $("#wordText"), ref = $("#wordRef");
    if (src) src.textContent = w.kind === "quote" ? "올리비아의 묵상" : "복음 요지";
    if (text) text.textContent = w.text;
    if (ref) ref.textContent = w.ref;
  }
  const wordNext = $("#wordNext");
  if (wordNext) wordNext.addEventListener("click", () => {
    // 묵상과 복음 요지를 번갈아 보여 줍니다
    const cur = wordIdx % WORDS.length;
    const wantQuote = WORDS[cur].kind !== "quote";
    let next = null;
    for (let step = 1; step <= WORDS.length; step++) {
      const cand = (cur + step) % WORDS.length;
      if (wantQuote ? WORDS[cand].kind === "quote" : WORDS[cand].kind === "gist") { next = cand; break; }
    }
    wordIdx = next == null ? (cur + 1) % WORDS.length : next;
    renderWord();
  });
  const wordCopy = $("#wordCopy");
  if (wordCopy) wordCopy.addEventListener("click", () => copyWord(WORDS[wordIdx % WORDS.length]));
  const wordSave = $("#wordSave");
  if (wordSave) wordSave.addEventListener("click", () => saveWordCard(WORDS[wordIdx % WORDS.length]));

  /* ───────── 발걸음 수 (익명 방문 횟수) ─────────
     · 로그인·개인정보·기도 내용과 전혀 무관하게, 다녀간 횟수만 하나 더합니다.
     · 같은 탭(세션)에서는 새로고침해도 한 번만 셉니다(sessionStorage).
     · 서비스가 응답하지 않으면 숫자만 조용히 감춥니다 — 경당 기능에는 영향이 없습니다.
  */
  const STEPS_NS = "oliviassaem-chapel";
  const STEPS_NAME = "visits";
  const STEPS_FLAG = "chapel_steps_counted_v1";
  const STEPS_TIMEOUT = 6000;

  function stepsRequest(kind) {
    const url = "https://abacus.jasoncameron.dev/" + kind + "/" + STEPS_NS + "/" + STEPS_NAME;
    const ctrl = typeof AbortController === "function" ? new AbortController() : null;
    const timer = ctrl ? setTimeout(function () { ctrl.abort(); }, STEPS_TIMEOUT) : 0;
    const opts = { cache: "no-store", mode: "cors", credentials: "omit", referrerPolicy: "no-referrer" };
    if (ctrl) opts.signal = ctrl.signal;
    return fetch(url, opts).then(function (res) {
      if (timer) clearTimeout(timer);
      return res && res.ok ? res.json() : null;
    }).catch(function () {
      if (timer) clearTimeout(timer);
      return null;
    });
  }

  function countFootsteps() {
    const box = $("#visitorSteps");
    const label = $("#visitorStepsText");
    if (!box || !label) return;
    // 자동 캡처·봇(promo_capture.py 등)은 사람의 발걸음이 아니므로 세지도 보여 주지도 않습니다.
    if (navigator.webdriver) return;

    let counted = false;
    try { counted = sessionStorage.getItem(STEPS_FLAG) === "1"; } catch (e) { counted = false; }

    (counted ? stepsRequest("get") : stepsRequest("hit")).then(function (data) {
      // 세는 데 실패해도 보여 줄 숫자가 있으면 조용히 읽어 옵니다.
      if (data || counted) return data;
      return stepsRequest("get");
    }).then(function (data) {
      const num = data ? Number(data.value) : NaN;
      if (!isFinite(num) || num <= 0) { box.hidden = true; return; }
      if (!counted) { try { sessionStorage.setItem(STEPS_FLAG, "1"); } catch (e) { /* 무시 */ } }
      label.textContent = "지금까지 " + Math.floor(num).toLocaleString("ko-KR") + "번의 발걸음이 머물렀어요";
      box.hidden = false;
    }).catch(function () {
      box.hidden = true;
    });
  }

  /* ───────── 시작 ───────── */
  buildBeads();
  setMystery(weekdayMystery());
  resetRosary(true);
  loadCandles();
  loadMemorials();
  renderVerse();
  refreshBeads();
  renderToday();

  window.addEventListener("load", measureDock);
  setTimeout(measureDock, 400);
  countFootsteps();
})();
