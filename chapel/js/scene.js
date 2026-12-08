/* 엠마오 · 동행의 작은 경당 — 3D 성당 장면 (Three.js, 로컬 번들) */
(function () {
  "use strict";

  const canvas = document.getElementById("chapel-canvas");
  if (!canvas || !window.THREE) return;

  const isSmall = window.matchMedia("(max-width: 720px)").matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: !isSmall, alpha: false, powerPreference: "high-performance" });
  } catch (e) {
    document.body.classList.add("no-webgl");
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 200);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmall ? 1.6 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const clock = new THREE.Clock();

  /* ───────── 캔버스 텍스처 ───────── */
  function makeTexture(w, h, draw, srgb) {
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    const ctx = c.getContext("2d");
    draw(ctx, w, h);
    const t = new THREE.CanvasTexture(c);
    if (srgb !== false) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }

  const stoneTex = makeTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = "#F2E7D2"; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) {
      const x = Math.random() * w, y = Math.random() * h, r = Math.random() * 2.4 + .3;
      ctx.fillStyle = Math.random() < .5 ? "rgba(255,255,255,.16)" : "rgba(150,116,74,.06)";
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = "rgba(150,116,74,.17)"; ctx.lineWidth = 2;
    for (let y = 0; y <= h; y += 128) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      const off = (y / 128) % 2 ? 0 : 128;
      for (let x = off; x <= w; x += 256) {
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 128); ctx.stroke();
      }
    }
  });
  stoneTex.wrapS = stoneTex.wrapT = THREE.RepeatWrapping;
  stoneTex.repeat.set(3, 2);

  const floorTex = makeTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = "#C7AB86"; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 4200; i++) {
      const x = Math.random() * w, y = Math.random() * h, r = Math.random() * 1.9 + .3;
      ctx.fillStyle = Math.random() < .5 ? "rgba(255,248,228,.18)" : "rgba(104,78,50,.09)";
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = "rgba(104,78,50,.26)"; ctx.lineWidth = 3;
    for (let i = 0; i <= 4; i++) {
      ctx.beginPath(); ctx.moveTo(i * 128, 0); ctx.lineTo(i * 128, h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * 128); ctx.lineTo(w, i * 128); ctx.stroke();
    }
  });
  floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
  floorTex.repeat.set(6, 9);

  const woodTex = makeTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = "#C99563"; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) {
      ctx.strokeStyle = `rgba(${70 + Math.random() * 45},${40 + Math.random() * 28},16,${.08 + Math.random() * .14})`;
      ctx.lineWidth = .6 + Math.random() * 2;
      const y0 = Math.random() * h;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 8) {
        const y = y0 + Math.sin(x * .05 + i) * 2.4;
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  });
  woodTex.wrapS = woodTex.wrapT = THREE.RepeatWrapping;

  const glassTex = makeTexture(512, 800, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const left = 38, right = w - 38, bottom = h - 18;
    const archR = (right - left) / 2, archCy = 44 + archR;
    function archPath(inset) {
      const l = left + inset, r = right - inset, b = bottom - inset, rad = archR - inset, cy = archCy;
      ctx.beginPath();
      ctx.moveTo(l, b); ctx.lineTo(l, cy);
      ctx.arc(w / 2, cy, rad, Math.PI, 0, false);
      ctx.lineTo(r, b); ctx.closePath();
    }
    // 석재 테두리
    archPath(0); ctx.fillStyle = "#C7B08A"; ctx.fill();
    archPath(5); ctx.fillStyle = "#E0CFB0"; ctx.fill();
    archPath(19); ctx.fillStyle = "#1E1209"; ctx.fill();
    archPath(24); ctx.fillStyle = "#0E1828"; ctx.fill();

    ctx.save(); archPath(24); ctx.clip();
    // 유리 바탕 (깊은 청색)
    const g0 = ctx.createLinearGradient(0, 60, 0, h);
    g0.addColorStop(0, "#1B3566"); g0.addColorStop(.5, "#22406F"); g0.addColorStop(1, "#16294D");
    ctx.fillStyle = g0; ctx.fillRect(0, 0, w, h);

    // 세로 창 3개 -------------------------------------------------
    const palettes = [
      ["#1F4E8C", "#3A6BB0", "#7FA6DC", "#2C7C82", "#E0B45C"],
      ["#8E2C44", "#B8485F", "#E08A8C", "#D9A03C", "#F0D08A"],
      ["#1D5E57", "#33807A", "#8FC0B4", "#C9A24E", "#2F5B9E"]
    ];
    const lw = 118, gap = 12;
    const x0 = w / 2 - (lw * 3 + gap * 2) / 2;
    for (let i = 0; i < 3; i++) {
      const cx0 = x0 + i * (lw + gap), cx1 = cx0 + lw, topY = 330, peakY = 292;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx0, bottom - 26); ctx.lineTo(cx0, topY);
      ctx.quadraticCurveTo(cx0, peakY, (cx0 + cx1) / 2, peakY);
      ctx.quadraticCurveTo(cx1, peakY, cx1, topY);
      ctx.lineTo(cx1, bottom - 26); ctx.closePath();
      const g = ctx.createLinearGradient(cx0, peakY, cx1, bottom);
      g.addColorStop(0, palettes[i][0]); g.addColorStop(.5, palettes[i][2]); g.addColorStop(1, palettes[i][1]);
      ctx.fillStyle = g; ctx.fill();
      ctx.clip();
      // 다이아몬드 유리 한 장 한 장
      const step = 26;
      for (let y = peakY - step, row = 0; y < bottom; y += step * .75, row++) {
        for (let x = cx0 - step + (row % 2 ? step / 2 : 0); x < cx1 + step; x += step) {
          ctx.fillStyle = palettes[i][(row + Math.round(x / step)) % palettes[i].length];
          ctx.globalAlpha = .30 + Math.random() * .28;
          ctx.beginPath();
          ctx.moveTo(x, y - step * .42); ctx.lineTo(x + step * .5, y); ctx.lineTo(x, y + step * .42); ctx.lineTo(x - step * .5, y);
          ctx.closePath(); ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      // 납선
      ctx.strokeStyle = "rgba(24,14,8,.72)"; ctx.lineWidth = 2.6;
      for (let y = peakY - step; y < bottom; y += step * .75) {
        for (let x = cx0 - step; x < cx1 + step; x += step) {
          ctx.beginPath();
          ctx.moveTo(x, y - step * .42); ctx.lineTo(x + step * .5, y); ctx.lineTo(x, y + step * .42); ctx.lineTo(x - step * .5, y);
          ctx.closePath(); ctx.stroke();
        }
      }
      // 창 내부 테두리
      ctx.strokeStyle = "rgba(30,18,10,.8)"; ctx.lineWidth = 6;
      ctx.strokeRect(cx0 - 4, peakY - 40, lw + 8, bottom);
      ctx.restore();
    }
    // 세로 석재 창살
    for (let i = 0; i < 2; i++) {
      const mx = x0 + lw + gap / 2 + i * (lw + gap);
      ctx.fillStyle = "#D5C4A4";
      ctx.fillRect(mx - 5, 316, 10, bottom - 342);
      ctx.fillStyle = "rgba(70,48,26,.25)";
      ctx.fillRect(mx + 3, 316, 3, bottom - 342);
    }
    // 아래 창틀
    ctx.fillStyle = "#D9C8A8"; ctx.fillRect(left, bottom - 30, right - left, 30);
    ctx.fillStyle = "rgba(90,64,36,.35)"; ctx.fillRect(left, bottom - 34, right - left, 5);

    // 장미창 ----------------------------------------------------
    const rcx = w / 2, rcy = 196, rr = 84;
    ctx.fillStyle = "#E8D3A4"; ctx.beginPath(); ctx.arc(rcx, rcy, rr + 8, 0, Math.PI * 2); ctx.fill();
    const petalCols = ["#2B5AA0", "#A83A4C", "#C98B34", "#2F7A6C", "#7C4A8A", "#B85A34"];
    for (let i = 0; i < 12; i++) {
      const a0 = (i / 12) * Math.PI * 2, a1 = ((i + 1) / 12) * Math.PI * 2;
      ctx.beginPath(); ctx.moveTo(rcx, rcy);
      ctx.arc(rcx, rcy, rr, a0 + .035, a1 - .035); ctx.closePath();
      ctx.fillStyle = petalCols[i % petalCols.length];
      ctx.globalAlpha = .92; ctx.fill(); ctx.globalAlpha = 1;
      ctx.strokeStyle = "rgba(24,14,8,.8)"; ctx.lineWidth = 2.5; ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(rcx, rcy, rr * .34, 0, Math.PI * 2);
    ctx.fillStyle = "#F6D783"; ctx.fill();
    ctx.strokeStyle = "rgba(24,14,8,.85)"; ctx.lineWidth = 3; ctx.stroke();
    ctx.strokeStyle = "rgba(30,18,10,.55)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(rcx, rcy, rr + 4, 0, Math.PI * 2); ctx.stroke();

    // 아주 옅은 빛 번짐
    const gg = ctx.createRadialGradient(rcx, 420, 30, rcx, 460, 420);
    gg.addColorStop(0, "rgba(255,236,186,.22)"); gg.addColorStop(1, "rgba(255,236,186,0)");
    ctx.fillStyle = gg; ctx.fillRect(0, 0, w, h);
    ctx.restore();

    // 창 주변 석재 테두리 하이라이트
    archPath(0); ctx.strokeStyle = "rgba(255,246,224,.55)"; ctx.lineWidth = 3; ctx.stroke();
  });

  /* 따뜻한 금빛 스테인드글라스 (제대 양옆·양쪽 벽) */
  const warmGlassTex = makeTexture(384, 768, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const left = 20, right = w - 20, bottom = h - 12;
    const archR = (right - left) / 2, archCy = archR + 26;
    function archPath(inset) {
      const l = left + inset, r = right - inset, b = bottom - inset, rad = archR - inset, cy = archCy;
      ctx.beginPath(); ctx.moveTo(l, b); ctx.lineTo(l, cy);
      ctx.arc(w / 2, cy, rad, Math.PI, 0, false); ctx.lineTo(r, b); ctx.closePath();
    }
    archPath(0); ctx.fillStyle = "#DAC9A8"; ctx.fill();
    archPath(6); ctx.fillStyle = "#F3E6C9"; ctx.fill();
    archPath(16); ctx.fillStyle = "#3A2610"; ctx.fill();
    archPath(21); ctx.fillStyle = "#7A4A18"; ctx.fill();

    ctx.save(); archPath(21); ctx.clip();
    const g0 = ctx.createLinearGradient(0, 40, 0, h);
    g0.addColorStop(0, "#FBE7AE"); g0.addColorStop(.45, "#F2C878"); g0.addColorStop(1, "#DFA452");
    ctx.fillStyle = g0; ctx.fillRect(0, 0, w, h);

    const pal = ["#FBE7B4", "#E9B75C", "#D98C4A", "#C4674E", "#8FB6A2", "#F3D08A", "#C9A24E"];
    const step = 44;
    for (let y = archCy - archR, row = 0; y < bottom; y += step * .72, row++) {
      for (let x = -step + (row % 2 ? step / 2 : 0); x < w + step; x += step) {
        ctx.fillStyle = pal[(row * 3 + Math.round(x / step) + 1) % pal.length];
        ctx.globalAlpha = .30 + Math.random() * .26;
        ctx.beginPath();
        ctx.moveTo(x, y - step * .40); ctx.lineTo(x + step * .5, y);
        ctx.lineTo(x, y + step * .40); ctx.lineTo(x - step * .5, y);
        ctx.closePath(); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    ctx.strokeStyle = "rgba(58,32,12,.52)"; ctx.lineWidth = 2.4;
    for (let y = archCy - archR; y < bottom; y += step * .72) {
      for (let x = -step; x < w + step; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, y - step * .40); ctx.lineTo(x + step * .5, y);
        ctx.lineTo(x, y + step * .40); ctx.lineTo(x - step * .5, y);
        ctx.closePath(); ctx.stroke();
      }
    }
    // 위쪽 둥근 메달리온 — 금빛 바탕에 빛나는 십자
    const mx = w / 2, my = archCy + 18, mr = 62;
    ctx.beginPath(); ctx.arc(mx, my, mr + 7, 0, Math.PI * 2);
    ctx.fillStyle = "#F7D98E"; ctx.fill();
    ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI * 2);
    const gm = ctx.createRadialGradient(mx, my - 14, 4, mx, my, mr);
    gm.addColorStop(0, "#FFF6DA"); gm.addColorStop(1, "#E8AE4E");
    ctx.fillStyle = gm; ctx.fill();
    ctx.strokeStyle = "rgba(58,32,12,.7)"; ctx.lineWidth = 3; ctx.stroke();
    ctx.strokeStyle = "#B4562C"; ctx.lineWidth = 9; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(mx, my - 34); ctx.lineTo(mx, my + 34); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(mx - 24, my - 8); ctx.lineTo(mx + 24, my - 8); ctx.stroke();

    // 가로 창살 두 개
    ctx.fillStyle = "rgba(70,44,18,.34)";
    [archCy + 190, archCy + 380].forEach((yy) => { if (yy < bottom - 20) ctx.fillRect(left, yy, right - left, 7); });
    const gg = ctx.createRadialGradient(w / 2, 300, 20, w / 2, 360, 400);
    gg.addColorStop(0, "rgba(255,242,200,.28)"); gg.addColorStop(1, "rgba(255,236,186,0)");
    ctx.fillStyle = gg; ctx.fillRect(0, 0, w, h);
    ctx.restore();

    archPath(0); ctx.strokeStyle = "rgba(255,248,226,.6)"; ctx.lineWidth = 3; ctx.stroke();
  });

  const glowTex = makeTexture(256, 256, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, "rgba(255,236,190,1)");
    g.addColorStop(.28, "rgba(255,206,130,.55)");
    g.addColorStop(.62, "rgba(255,170,80,.16)");
    g.addColorStop(1, "rgba(255,150,60,0)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  }, false);

  const flameTex = makeTexture(128, 192, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h * .66, 2, w / 2, h * .6, h * .5);
    g.addColorStop(0, "rgba(255,255,244,1)");
    g.addColorStop(.22, "rgba(255,240,190,.98)");
    g.addColorStop(.5, "rgba(255,186,88,.7)");
    g.addColorStop(.78, "rgba(255,130,40,.18)");
    g.addColorStop(1, "rgba(255,110,20,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(w / 2, h * .58, w * .34, h * .42, 0, 0, Math.PI * 2); ctx.fill();
  }, false);

  const beamTex = makeTexture(128, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "rgba(255,244,214,.85)");
    g.addColorStop(.35, "rgba(255,232,186,.42)");
    g.addColorStop(.8, "rgba(255,224,170,.10)");
    g.addColorStop(1, "rgba(255,220,160,0)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    const gx = ctx.createLinearGradient(0, 0, w, 0);
    gx.addColorStop(0, "rgba(0,0,0,1)"); gx.addColorStop(.22, "rgba(0,0,0,0)");
    gx.addColorStop(.78, "rgba(0,0,0,0)"); gx.addColorStop(1, "rgba(0,0,0,1)");
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = gx; ctx.fillRect(0, 0, w, h);
  }, false);

  const dustTex = makeTexture(64, 64, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, "rgba(255,244,214,.95)");
    g.addColorStop(.4, "rgba(255,226,170,.45)");
    g.addColorStop(1, "rgba(255,210,140,0)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  }, false);

  const shadowTex = makeTexture(128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, "rgba(50,24,10,.85)");
    g.addColorStop(.5, "rgba(50,24,10,.38)");
    g.addColorStop(1, "rgba(50,24,10,0)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  }, false);

  /* ───────── 재질 ───────── */
  const M = {};
  function mats() {
    M.stone = new THREE.MeshStandardMaterial({ map: stoneTex, color: 0xF8ECD6, roughness: .9, metalness: 0 });
    M.stoneDark = new THREE.MeshStandardMaterial({ map: stoneTex, color: 0xE4CFAC, roughness: .93, metalness: 0 });
    M.floor = new THREE.MeshStandardMaterial({ map: floorTex, color: 0xDCC4A2, roughness: .82, metalness: 0 });
    M.wood = new THREE.MeshStandardMaterial({ map: woodTex, color: 0xEFCDA4, roughness: .66, metalness: .02 });
    M.woodDark = new THREE.MeshStandardMaterial({ map: woodTex, color: 0xCC9C6A, roughness: .72 });
    M.cloth = new THREE.MeshStandardMaterial({ color: 0xF8EFDD, roughness: .95 });
    M.gold = new THREE.MeshStandardMaterial({ color: 0xD9AE5C, roughness: .32, metalness: .85, emissive: 0x6b4a12, emissiveIntensity: .35 });
    M.brass = new THREE.MeshStandardMaterial({ color: 0xA97B34, roughness: .42, metalness: .8 });
    M.carpet = new THREE.MeshStandardMaterial({ color: 0x9A5B55, roughness: .96 });
    M.wax = new THREE.MeshStandardMaterial({ color: 0xFFF3DC, roughness: .6, emissive: 0x3a2408, emissiveIntensity: .25 });
    M.waxCold = new THREE.MeshStandardMaterial({ color: 0xEFE2CB, roughness: .75 });
    M.leaf = new THREE.MeshStandardMaterial({ color: 0x4F6B44, roughness: .9 });
    M.petal = new THREE.MeshStandardMaterial({ color: 0xFFF6E4, roughness: .85, emissive: 0x2a1c0c, emissiveIntensity: .1 });
    M.candleMetal = new THREE.MeshStandardMaterial({ color: 0x5C4227, roughness: .45, metalness: .7 });
  }
  mats();

  /* ───────── 조명 ───────── */
  const ambient = new THREE.AmbientLight(0xFFE6C4, 0.9);
  const hemi = new THREE.HemisphereLight(0xFFF3DA, 0x6B4A34, 0.55);
  const key = new THREE.DirectionalLight(0xFFD9A0, 1.7);
  key.position.set(4, 11, -3);
  const altarLight = new THREE.PointLight(0xFFC37A, 6, 14, 1.7);
  altarLight.position.set(0, 2.9, -6.5);
  const standLight = new THREE.PointLight(0xFFB963, 5, 9, 1.8);
  standLight.position.set(3.3, 1.9, -3.9);
  const windowLight = new THREE.PointLight(0xFFE3B4, 2.4, 26, 1.4);
  windowLight.position.set(0, 5.6, -6.8);
  const aisleL = new THREE.PointLight(0xFFD79A, 1.4, 24, 1.6);
  aisleL.position.set(-7.6, 5.4, -4.4);
  const aisleR = new THREE.PointLight(0xFFD79A, 1.4, 24, 1.6);
  aisleR.position.set(7.6, 5.4, -4.4);
  const fillLight = new THREE.PointLight(0xFFE2BE, 1.1, 20, 1.5);
  fillLight.position.set(0, 3.2, 7.4);
  scene.add(ambient, hemi, key, altarLight, standLight, windowLight, aisleL, aisleR, fillLight);

  scene.fog = new THREE.FogExp2(0xE3B48C, 0.0125);
  /* ───────── 건축 ───────── */
  const root = new THREE.Group();
  scene.add(root);

  function box(w, h, d, mat, x, y, z, parent) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    (parent || root).add(m);
    return m;
  }

  const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: .5, depthWrite: false });
  function contactShadow(x, z, w, d, y) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), shadowMat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, y || 0.008, z);
    m.renderOrder = 1;
    root.add(m);
  }

  // 바닥
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(34, 46), M.floor);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0, -1);
  root.add(floor);

  // 벽
  box(26, 18, 0.7, M.stone, 0, 9, -10.4);
  const wallL = box(0.7, 18, 34, M.stoneDark, -10.6, 9, -1);
  const wallR = box(0.7, 18, 34, M.stoneDark, 10.6, 9, -1);
  // 천장
  box(26, 0.5, 34, M.stoneDark, 0, 13.2, -1);

  // 아치 리브
  for (let i = 0; i < 4; i++) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(8.6, 0.16, 6, 40, Math.PI), M.stoneDark);
    rib.position.set(0, 2.2, -8 + i * 4.4);
    root.add(rib);
  }

  // 스테인드글라스 창
  const windowGroup = new THREE.Group();
  const glassMat = new THREE.MeshStandardMaterial({
    map: glassTex, emissive: 0xFFEFD0, emissiveMap: glassTex, emissiveIntensity: .5,
    transparent: true, roughness: .5, metalness: 0,
    color: 0xFFFFFF, side: THREE.DoubleSide
  });
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 6.85), glassMat);
  glass.position.set(0, 6.45, -10.0);
  windowGroup.add(glass);

  // 창틀 석재 (세로 기둥 + 아치 + 창대)
  box(0.42, 4.9, 0.55, M.stoneDark, -2.28, 5.5, -9.9, windowGroup);
  box(0.42, 4.9, 0.55, M.stoneDark, 2.28, 5.5, -9.9, windowGroup);
  const arch = new THREE.Mesh(new THREE.TorusGeometry(2.26, 0.22, 8, 40, Math.PI), M.stone);
  arch.position.set(0, 7.9, -9.9);
  windowGroup.add(arch);
  box(5.2, 0.26, 0.8, M.stone, 0, 3.02, -9.88, windowGroup);
  box(5.6, 0.16, 0.95, M.stoneDark, 0, 2.86, -9.84, windowGroup);
  root.add(windowGroup);

  /* ── 제대 양옆 따뜬한 금빛 스테인드글라스 ── */
  const warmGlassMat = new THREE.MeshStandardMaterial({
    map: warmGlassTex, emissive: 0xFFE0A8, emissiveMap: warmGlassTex, emissiveIntensity: .72,
    transparent: true, roughness: .45, metalness: 0, color: 0xFFFFFF, side: THREE.DoubleSide
  });
  const FLANK_X = [-4.4, 4.4];
  FLANK_X.forEach((x) => {
    const g = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 4.8), warmGlassMat);
    g.position.set(x, 5.55, -9.99);
    root.add(g);
    // 석재 창틀 — 기둥·아치·창대
    box(0.22, 3.56, 0.30, M.stone, x - 1.08, 4.93, -9.96);
    box(0.22, 3.56, 0.30, M.stone, x + 1.08, 4.93, -9.96);
    const a = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.12, 8, 30, Math.PI), M.stone);
    a.position.set(x, 6.71, -9.96);
    root.add(a);
    box(2.62, 0.16, 0.38, M.stone, x, 3.06, -9.96);
  });

  /* ── 양쪽 벽 따뜬한 스테인드글라스 ── */
  [-1, 1].forEach((s) => {
    [-6.4, -1.8].forEach((z) => {
      const g = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 4.0), warmGlassMat);
      g.position.set(s * 10.18, 6.1, z);
      g.rotation.y = s > 0 ? -Math.PI / 2 : Math.PI / 2;
      root.add(g);
      box(0.26, 0.16, 2.3, M.stone, s * 10.14, 4.05, z);
      box(0.26, 4.4, 0.16, M.stone, s * 10.14, 6.2, z - 1.06);
      box(0.26, 4.4, 0.16, M.stone, s * 10.14, 6.2, z + 1.06);
    });
  });

  /* ── 아치 리브를 받치는 기둥 ── */
  for (let i = 0; i < 4; i++) {
    const z = -8 + i * 4.4;
    [-1, 1].forEach((s) => {
      box(0.5, 2.3, 0.5, M.stoneDark, s * 8.6, 1.15, z);
      box(0.64, 0.18, 0.64, M.stone, s * 8.6, 2.3, z);
    });
  }

  /* ── 매달린 성화등(성소 램프) ── */
  const lamp = new THREE.Group();
  lamp.position.set(2.95, 0, -7.4);
  lamp.scale.setScalar(0.85);
  const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 4.9, 6), M.brass);
  chain.position.set(0, 8.9, 0);
  lamp.add(chain);
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.26, 0.34, 12), M.gold);
  cup.position.set(0, 6.68, 0);
  lamp.add(cup);
  const lampGlass = new THREE.Mesh(new THREE.SphereGeometry(0.155, 14, 10), new THREE.MeshStandardMaterial({
    color: 0xE2613A, emissive: 0xFF7A32, emissiveIntensity: 1.5, roughness: .4, transparent: true, opacity: .92
  }));
  lampGlass.position.set(0, 6.86, 0);
  lamp.add(lampGlass);
  const lampCap = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.22, 12), M.gold);
  lampCap.position.set(0, 7.02, 0);
  lamp.add(lampCap);
  const lampGlow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTex, color: 0xFFA860, transparent: true, opacity: .55,
    blending: THREE.AdditiveBlending, depthWrite: false
  }));
  lampGlow.position.set(0, 6.86, 0);
  lampGlow.scale.set(1.6, 1.6, 1);
  lamp.add(lampGlow);
  root.add(lamp);

  // 벽 기둥과 벽촛대
  [-5.25, 5.25].forEach((x) => {
    box(0.62, 9.6, 0.36, M.stoneDark, x, 4.9, -10.12);
    box(0.86, 0.28, 0.5, M.stone, x, 9.72, -10.06);
    box(0.86, 0.24, 0.5, M.stone, x, 0.32, -10.06);
  });
  const wallFlames = [];
  [-4.35, 4.35].forEach((x) => {
    box(0.34, 0.06, 0.34, M.brass, x, 3.06, -9.74);
    box(0.06, 0.26, 0.30, M.brass, x, 3.19, -9.86);
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.34, 12), M.wax);
    c.position.set(x, 3.26, -9.72);
    root.add(c);
    wallFlames.push(makeFlame(x, 3.48, -9.72, 0.16));
  });

  // 십자가 (제대 뒤 벽)
  const crossGroup = new THREE.Group();
  crossGroup.position.set(0, 4.35, -9.72);
  box(0.22, 3.0, 0.18, M.woodDark, 0, 0, 0, crossGroup);
  box(1.62, 0.22, 0.18, M.woodDark, 0, 0.66, 0, crossGroup);
  box(0.30, 0.06, 0.20, M.gold, 0.62, 0.66, 0, crossGroup);
  box(0.30, 0.06, 0.20, M.gold, -0.62, 0.66, 0, crossGroup);
  root.add(crossGroup);

  // 십자가 뒤 금빛 광휘
  const crossGlow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTex, color: 0xFFD79A, transparent: true, opacity: .62,
    blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false
  }));
  crossGlow.position.set(0, 4.7, -9.9);
  crossGlow.scale.set(7.2, 7.2, 1);
  root.add(crossGlow);

  // 제대 단
  box(9.4, 0.18, 5.6, M.stoneDark, 0, 0.09, -6.9);
  box(8.0, 0.30, 4.4, M.stone, 0, 0.28, -6.9);
  box(7.4, 0.24, 3.8, M.stoneDark, 0, 0.50, -6.9);
  contactShadow(0, -6.9, 11.5, 7.2, 0.006);

  // 제대
  box(4.9, 1.16, 1.28, M.woodDark, 0, 1.10, -7.0);
  box(5.15, 0.11, 1.48, M.stone, 0, 1.73, -7.0);
  box(4.7, 1.08, 0.07, M.cloth, 0, 1.11, -6.34);
  box(4.7, 0.14, 0.08, M.gold, 0, 1.48, -6.33);
  box(4.7, 0.10, 0.075, M.gold, 0, 0.72, -6.32);
  // 제대 위 천
  box(4.95, 0.05, 1.36, M.cloth, 0, 1.80, -7.0);
  // 제대 앞 금테 장식
  box(0.06, 1.05, 0.05, M.gold, -1.9, 1.11, -6.30);
  box(0.06, 1.05, 0.05, M.gold, 1.9, 1.11, -6.30);
  box(0.05, 0.52, 0.03, M.gold, 0, 1.16, -6.29);
  box(0.30, 0.05, 0.03, M.gold, 0, 1.30, -6.29);

  // 감실
  box(0.70, 0.70, 0.46, M.gold, 0, 2.18, -7.22);
  box(0.54, 0.54, 0.05, M.brass, 0, 2.18, -6.98);
  box(0.10, 0.15, 0.06, M.gold, 0, 2.18, -6.95);

  // 제대 십자가
  box(0.075, 0.86, 0.075, M.gold, 0, 2.50, -6.96);
  box(0.46, 0.075, 0.075, M.gold, 0, 2.72, -6.96);

  // 제대 꽃
  const flowers = new THREE.Group();
  [[-2.15, 0], [2.15, 0]].forEach(([x]) => {
    const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.28, 12), M.gold);
    vase.position.set(x, 1.97, -7.0); flowers.add(vase);
    for (let i = 0; i < 7; i++) {
      const p = new THREE.Mesh(new THREE.SphereGeometry(0.10 + Math.random() * 0.04, 8, 6), M.petal);
      p.position.set(x + Math.cos(i * 2.1) * 0.16, 2.20 + Math.sin(i * 1.7) * 0.13, -7.0 + Math.sin(i * 2.6) * 0.14);
      flowers.add(p);
    }
    for (let i = 0; i < 3; i++) {
      const l = new THREE.Mesh(new THREE.SphereGeometry(0.07, 6, 5), M.leaf);
      l.position.set(x + (i - 1) * 0.13, 2.08, -6.94);
      flowers.add(l);
    }
  });
  root.add(flowers);

  // 제대 초 2개
  const altarCandles = [];
  [-1.62, 1.62].forEach((x) => {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.52, 14), M.wax);
    c.position.set(x, 2.08, -7.0);
    root.add(c);
    const candlestick = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 0.07, 14), M.gold);
    candlestick.position.set(x, 1.84, -7.0);
    root.add(candlestick);
    altarCandles.push(makeFlame(x, 2.41, -7.0, 0.22));
  });

  // 마룻길 카펫
  const carpet = box(2.2, 0.03, 9.6, M.carpet, 0, 0.02, 1.0);
  carpet.material = M.carpet;

  // 의자
  for (const side of [-1, 1]) {
    for (let r = 0; r < 4; r++) {
      const z = 1.3 + r * 1.62;
      const x = side * 3.2;
      const bench = new THREE.Group();
      box(3.8, 0.12, 0.46, M.wood, 0, 0.50, 0, bench);
      box(3.8, 0.62, 0.09, M.wood, 0, 0.92, -0.24, bench);
      box(3.92, 0.10, 0.17, M.woodDark, 0, 1.26, -0.25, bench);
      box(0.10, 1.18, 0.62, M.woodDark, -1.9, 0.59, -0.08, bench);
      box(0.10, 1.18, 0.62, M.woodDark, 1.9, 0.59, -0.08, bench);
      box(0.12, 0.50, 0.40, M.woodDark, -1.72, 0.25, 0.05, bench);
      box(0.12, 0.50, 0.40, M.woodDark, 1.72, 0.25, 0.05, bench);
      box(3.8, 0.07, 0.14, M.woodDark, 0, 0.20, 0.35, bench);
      bench.position.set(x, 0, z);
      root.add(bench);
      contactShadow(x, z + 0.04, 4.6, 1.2);
    }
  }

  // 봉헌초 촛대
  const stand = new THREE.Group();
  stand.position.set(3.3, 0, -3.9);
  stand.rotation.y = -0.42;
  box(1.9, 0.10, 1.05, M.candleMetal, 0, 0.05, 0, stand);
  [-0.78, 0.78].forEach((x) => {
    box(0.09, 2.30, 0.09, M.candleMetal, x, 1.15, -0.34, stand);
    box(0.09, 2.30, 0.09, M.candleMetal, x, 1.15, 0.34, stand);
  });
  const shelfY = [0.92, 1.44, 1.96];
  shelfY.forEach((y) => box(1.74, 0.06, 0.62, M.candleMetal, 0, y, 0, stand));
  // 촛대 위 장식 십자
  box(0.06, 0.44, 0.06, M.brass, 0, 2.55, -0.34, stand);
  box(0.26, 0.06, 0.06, M.brass, 0, 2.68, -0.34, stand);
  root.add(stand);
  contactShadow(3.3, -3.9, 3.0, 2.2);

  const votiveSlots = [];
  shelfY.forEach((y) => {
    [-0.66, -0.40, -0.13, 0.13, 0.40, 0.66].forEach((x) => {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.05, 12), new THREE.MeshStandardMaterial({ color: 0x8E2F2A, roughness: .45, metalness: .3 }));
      cup.position.set(x, y + 0.05, 0);
      stand.add(cup);
      const wick = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.052, 0.14, 10), M.waxCold);
      wick.position.set(x, y + 0.15, 0);
      stand.add(wick);
      votiveSlots.push({ x, y: y + 0.15, z: 0, wax: wick, lit: false, flame: null });
    });
  });

  function makeFlame(x, y, z, scale, tint) {
    const flameColor = (tint && tint.flame) || 0xFFE8C0;
    const haloColor = (tint && tint.halo) || 0xFFC47A;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({
      map: flameTex, color: flameColor, transparent: true, opacity: 1,
      blending: THREE.AdditiveBlending, depthWrite: false
    }));
    s.position.set(x, y, z);
    s.scale.set(scale * .72, scale * 1.25, 1);
    s.userData.base = scale;
    s.userData.phase = Math.random() * Math.PI * 2;
    root.add(s);
    // 부드러운 빛무리
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTex, color: haloColor, transparent: true, opacity: .45,
      blending: THREE.AdditiveBlending, depthWrite: false
    }));
    halo.position.set(x, y + scale * .1, z);
    halo.scale.set(scale * 7, scale * 7, 1);
    halo.userData.base = scale * 7;
    halo.userData.phase = s.userData.phase;
    root.add(halo);
    s.userData.halo = halo;
    return s;
  }

  const flames = altarCandles.concat(wallFlames);
  const bursts = [];
  let beamBase = 0.22;
  let glowBase = 0.55;
  let altarBase = 7.5;
  let standBase = 7.0;

  function lightSlot(index, animate) {
    const slot = votiveSlots[index];
    if (!slot || slot.lit) return false;
    slot.lit = true;
    slot.wax.material = M.wax;
    const world = new THREE.Vector3(slot.x, slot.y + 0.10, slot.z);
    stand.localToWorld(world);
    slot.flame = makeFlame(world.x, world.y, world.z, 0.17);
    slot.flame.userData.spawn = performance.now();
    flames.push(slot.flame);
    if (animate) {
      const flare = new THREE.Sprite(new THREE.SpriteMaterial({
        map: glowTex, color: 0xFFC46A, transparent: true, opacity: .9,
        blending: THREE.AdditiveBlending, depthWrite: false
      }));
      flare.position.copy(world);
      flare.scale.set(.4, .4, 1);
      root.add(flare);
      bursts.push({ sprite: flare, t0: performance.now(), dur: 1500, kind: "flare" });
    }
    standBase = Math.min(11, standBase + 0.7);
    return true;
  }

  // 처음부터 켜져 있는 초 (초 위치 계산을 위해 월드 행렬을 먼저 갱신)
  root.updateMatrixWorld(true);
  [0, 3, 7, 9, 12, 16].forEach((i) => lightSlot(i, false));

  /* ───────── 그리운 이 추모 초 (제대 앞 하얀 초) ───────── */
  const MEM_WAX = new THREE.MeshStandardMaterial({ color: 0xFFFDF4, roughness: .58, emissive: 0x33291a, emissiveIntensity: .2 });
  const MEM_DISH = new THREE.MeshStandardMaterial({ color: 0xE3D6BC, roughness: .5, metalness: .35 });
  const memorialSlots = [];
  const MEM_SPOTS = [
    [-1.84, -3.35], [-1.34, -3.58], [-0.83, -3.72], [-0.28, -3.78],
    [0.28, -3.78], [0.83, -3.72], [1.34, -3.58], [1.84, -3.35],
    [-1.60, -2.80], [-0.80, -3.00], [0, -3.06], [0.80, -3.00], [1.60, -2.80]
  ];
  MEM_SPOTS.forEach(([x, z], i) => {
    const baseY = (Math.abs(x) < 1.15 ? 0.035 : 0) + 0.018;
    const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.145, 0.03, 14), MEM_DISH);
    dish.position.set(x, baseY, z);
    dish.visible = false;
    root.add(dish);
    const height = 0.24 + (i % 3) * 0.035;
    const wax = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.078, height, 16), MEM_WAX);
    wax.position.set(x, baseY + 0.015 + height / 2, z);
    wax.visible = false;
    root.add(wax);
    const wick = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.028, 6), new THREE.MeshStandardMaterial({ color: 0x2a2118, roughness: .9 }));
    wick.position.set(x, baseY + 0.015 + height + 0.011, z);
    wick.visible = false;
    root.add(wick);
    memorialSlots.push({ x, z, topY: baseY + 0.015 + height + 0.02, lit: false, flame: null, parts: [dish, wax, wick] });
  });

  function lightMemorial(index, animate) {
    const slot = memorialSlots[index];
    if (!slot || slot.lit) return false;
    slot.lit = true;
    slot.parts.forEach((m) => { m.visible = true; });
    slot.flame = makeFlame(slot.x, slot.topY + 0.06, slot.z, 0.13, { flame: 0xFFF7E6, halo: 0xFFE0B4 });
    slot.flame.userData.spawn = performance.now();
    flames.push(slot.flame);
    if (animate) {
      const flare = new THREE.Sprite(new THREE.SpriteMaterial({
        map: glowTex, color: 0xFFF1D2, transparent: true, opacity: .85,
        blending: THREE.AdditiveBlending, depthWrite: false
      }));
      flare.position.set(slot.x, slot.topY + 0.08, slot.z);
      flare.scale.set(.34, .34, 1);
      root.add(flare);
      bursts.push({ sprite: flare, t0: performance.now(), dur: 1600, kind: "flare" });
    }
    return true;
  }

  // 먼지·빛 입자
  const dustCount = isSmall ? 190 : 300;
  const dustGeo = new THREE.BufferGeometry();
  const dustPos = new Float32Array(dustCount * 3);
  const dustSeed = new Float32Array(dustCount);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = (Math.random() - .5) * 13;
    dustPos[i * 3 + 1] = Math.random() * 9 + .3;
    dustPos[i * 3 + 2] = Math.random() * 15 - 10;
    dustSeed[i] = Math.random() * Math.PI * 2;
  }
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  const dustMat = new THREE.PointsMaterial({
    map: dustTex, size: 0.072, transparent: true, opacity: .5,
    blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true,
    color: 0xFFE3B0
  });
  const dust = new THREE.Points(dustGeo, dustMat);
  root.add(dust);

  // 빛줄기
  const beams = new THREE.Group();
  function addBeam(from, to, width, color, k, opacity) {
    const beamMat = new THREE.MeshBasicMaterial({
      map: beamTex, transparent: true, opacity: opacity == null ? .17 : opacity, depthWrite: false,
      blending: THREE.AdditiveBlending, side: THREE.DoubleSide, color
    });
    const dir = new THREE.Vector3().subVectors(to, from);
    const len = dir.length();
    const m = new THREE.Mesh(new THREE.PlaneGeometry(width, len), beamMat);
    m.position.copy(from).add(to).multiplyScalar(.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    m.userData.phase = Math.random() * Math.PI * 2;
    m.userData.k = k == null ? 1 : k;
    beams.add(m);
    return m;
  }
  // 후면 큰 창에서 쏟아지는 빛
  [[-1.15, 0xFFC8B0], [0, 0xFFE2A8], [1.15, 0x9FC2FF]].forEach(([bx, color]) => {
    addBeam(new THREE.Vector3(bx, 9.2, -9.9), new THREE.Vector3(bx * 2.4, 0.05, -1.6), 1.15, color, 1, .17);
  });
  // 제대 양쪽 창에서 — 은은한 황금빛 빛줄기
  FLANK_X.forEach((x) => {
    addBeam(new THREE.Vector3(x, 8.3, -9.9), new THREE.Vector3(x * 0.44, 0.05, -2.9), 1.6, 0xFFD79A, 1.0, .20);
  });
  // 양쪽 벽 창에서
  [-1, 1].forEach((s) => {
    [-6.4, -1.8].forEach((z) => {
      addBeam(new THREE.Vector3(s * 10.05, 7.6, z), new THREE.Vector3(s * 3.1, 0.06, z + 1.5), 1.35, 0xFFCB92, .45, .14);
    });
  });
  root.add(beams);

  // 바닥에 내려앗는 빛무리
  const poolMat = new THREE.MeshBasicMaterial({
    map: glowTex, color: 0xFFD89E, transparent: true, opacity: .17,
    blending: THREE.AdditiveBlending, depthWrite: false
  });
  [[-4.2, -5.4, 5.6, 7.4], [4.2, -5.4, 5.6, 7.4], [0, -1.2, 4.6, 6.4]].forEach(([x, z, w, d]) => {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(w, d), poolMat);
    p.rotation.x = -Math.PI / 2;
    p.position.set(x, 0.016, z);
    p.renderOrder = 2;
    root.add(p);
  });

  /* ───────── 시간대 ───────── */
  const TIME = {
    day: {
      bg: 0xF4EBD9, fog: 0xF3E9D6, fogD: 0.0072,
      amb: [1.50, 0xFFF8EA], hemi: [1.05, 0xFFFCEE, 0xC8AE8C],
      key: [2.8, 0xFFF3D4], win: [3.0, 0xFFF3D6], winEm: .62,
      altar: [4.6, 0xFFD3A0], stand: [3.4, 0xFFB978], beam: .26, dust: .42,
      exposure: 1.02, glow: .34
    },
    sunset: {
      bg: 0xF0C79C, fog: 0xF0C79C, fogD: 0.0092,
      amb: [1.15, 0xFFDCB4], hemi: [.85, 0xFFD8AE, 0x8A5638],
      key: [2.6, 0xFFB874], win: [3.0, 0xFFCE92], winEm: .60,
      altar: [8.6, 0xFFBB7C], stand: [7.6, 0xFFB46A], beam: .32, dust: .62,
      exposure: 1.02, glow: .62
    },
    night: {
      bg: 0x2A2544, fog: 0x2C2648, fogD: 0.0118,
      amb: [.48, 0xB4ACD4], hemi: [.42, 0x6C5E92, 0x2E2236],
      key: [.60, 0xC4BEEA], win: [2.2, 0xCBD2FF], winEm: .50,
      altar: [9.6, 0xFFB97C], stand: [9.4, 0xFFB471], beam: .13, dust: .70,
      exposure: 1.12, glow: .90
    }
  };

  let timeKey = "sunset";
  let tween = null;

  function lerp(a, b, t) { return a + (b - a) * t; }
  function lerpColorTo(target, c1, c2, t) { target.copy(c1).lerp(c2, t); }

  function applyTime(mode, instant) {
    const t = TIME[mode] || TIME.sunset;
    timeKey = mode;
    document.body.classList.remove("time-day", "time-sunset", "time-night");
    document.body.classList.add("time-" + mode);

    const from = {
      bg: renderer.getClearColor(new THREE.Color()).clone(),
      fog: scene.fog.color.clone(),
      fogD: scene.fog.density,
      amb: [ambient.intensity, ambient.color.clone()],
      hemi: [hemi.intensity, hemi.color.clone(), hemi.groundColor.clone()],
      key: [key.intensity, key.color.clone()],
      win: [windowLight.intensity, windowLight.color.clone()],
      winEm: glassMat.emissiveIntensity,
      altar: [altarLight.intensity, altarLight.color.clone()],
      stand: [standLight.intensity, standLight.color.clone()],
      beam: beams.children[0].material.opacity,
      dust: dustMat.opacity,
      exposure: renderer.toneMappingExposure,
      glow: crossGlow.material.opacity
    };
    const to = {
      bg: new THREE.Color(t.bg), fog: new THREE.Color(t.fog), fogD: t.fogD,
      amb: [t.amb[0], new THREE.Color(t.amb[1])],
      hemi: [t.hemi[0], new THREE.Color(t.hemi[1]), new THREE.Color(t.hemi[2])],
      key: [t.key[0], new THREE.Color(t.key[1])],
      win: [t.win[0], new THREE.Color(t.win[1])],
      winEm: t.winEm,
      altar: [t.altar[0], new THREE.Color(t.altar[1])],
      stand: [t.stand[0], new THREE.Color(t.stand[1])],
      beam: t.beam, dust: t.dust, exposure: t.exposure, glow: t.glow
    };
    if (instant) {
      tween = null;
      commit(to, 1, from);
      return;
    }
    tween = { from, to, t0: performance.now(), dur: 1100 };
  }

  function commit(to, k, from) {
    const c = new THREE.Color();
    const bgc = from ? from.bg.clone().lerp(to.bg, k) : to.bg.clone();
    renderer.setClearColor(bgc, 1);
    scene.fog.color.copy(from ? from.fog.clone().lerp(to.fog, k) : to.fog);
    scene.fog.density = from ? lerp(from.fogD, to.fogD, k) : to.fogD;
    ambient.intensity = from ? lerp(from.amb[0], to.amb[0], k) : to.amb[0];
    ambient.color.copy(from ? from.amb[1].clone().lerp(to.amb[1], k) : to.amb[1]);
    hemi.intensity = from ? lerp(from.hemi[0], to.hemi[0], k) : to.hemi[0];
    hemi.color.copy(from ? from.hemi[1].clone().lerp(to.hemi[1], k) : to.hemi[1]);
    hemi.groundColor.copy(from ? from.hemi[2].clone().lerp(to.hemi[2], k) : to.hemi[2]);
    key.intensity = from ? lerp(from.key[0], to.key[0], k) : to.key[0];
    key.color.copy(from ? from.key[1].clone().lerp(to.key[1], k) : to.key[1]);
    windowLight.intensity = from ? lerp(from.win[0], to.win[0], k) : to.win[0];
    windowLight.color.copy(from ? from.win[1].clone().lerp(to.win[1], k) : to.win[1]);
    glassMat.emissiveIntensity = from ? lerp(from.winEm, to.winEm, k) : to.winEm;
    warmGlassMat.emissiveIntensity = from ? lerp(from.winEm, to.winEm, k) * 1.2 : to.winEm * 1.2;
    altarLight.intensity = from ? lerp(from.altar[0], to.altar[0], k) : to.altar[0];
    altarLight.color.copy(from ? from.altar[1].clone().lerp(to.altar[1], k) : to.altar[1]);
    standLight.intensity = from ? lerp(from.stand[0], to.stand[0], k) : to.stand[0];
    standLight.color.copy(from ? from.stand[1].clone().lerp(to.stand[1], k) : to.stand[1]);
    beamBase = from ? lerp(from.beam, to.beam, k) : to.beam;
    beams.children.forEach((b) => { b.material.opacity = beamBase * (b.userData.k || 1); });
    dustMat.opacity = from ? lerp(from.dust, to.dust, k) : to.dust;
    renderer.toneMappingExposure = from ? lerp(from.exposure, to.exposure, k) : to.exposure;
    glowBase = from ? lerp(from.glow, to.glow, k) : to.glow;
    crossGlow.material.opacity = glowBase;
    altarBase = from ? lerp(from.altar[0], to.altar[0], k) : to.altar[0];
    standBase = from ? lerp(from.stand[0], to.stand[0], k) : to.stand[0];
  }


  /* ───────── 카메라 ───────── */
  const PRESETS = {
    overview: { pos: [0, 3.35, 11.8], target: [0, 2.55, -6.4], fov: 46 },
    altar: { pos: [0, 3.05, 6.4], target: [0, 3.25, -6.9], fov: 45 },
    candles: { pos: [0.9, 2.1, 1.5], target: [3.3, 1.45, -3.8], fov: 42 },
    memorial: { pos: [0, 2.55, 4.3], target: [0, 0.95, -3.3], fov: 46 },
    rosary: { pos: [0, 2.85, 7.4], target: [0, 2.4, -6.2], fov: 46 }
  };
  const camState = { pos: new THREE.Vector3(), target: new THREE.Vector3(), fov: 46, anim: null };
  let currentPreset = "overview";

  function presetVectors(name) {
    const p = PRESETS[name] || PRESETS.overview;
    const target = new THREE.Vector3(...p.target);
    const pos = new THREE.Vector3(...p.pos);
    const aspect = window.innerWidth / window.innerHeight;
    if (aspect < 1) {
      const k = Math.min(1.55, Math.max(1, Math.pow(1 / aspect, 0.34)));
      pos.sub(target).multiplyScalar(k).add(target);
    }
    return { pos, target, fov: p.fov };
  }

  function setPreset(name, instant, dur) {
    currentPreset = name;
    const v = presetVectors(name);
    if (instant) {
      camState.pos.copy(v.pos);
      camState.target.copy(v.target);
      camState.fov = v.fov;
      camera.fov = v.fov; camera.updateProjectionMatrix();
      camera.position.copy(v.pos); camera.lookAt(v.target);
      camState.anim = null;
      return;
    }
    camState.anim = {
      fromPosState: camState.pos.clone(), toPos: v.pos.clone(),
      fromTarget: camState.target.clone(), toTarget: v.target.clone(),
      fromFov: camera.fov, toFov: v.fov, t0: performance.now(), dur: dur || 1500
    };
  }

  /* 문을 열고 막 들어선 듯한 낮은 시선에서 제대 쪽으로 걸어 들어가기 */
  function enterWalk(ms) {
    const v = presetVectors("overview");
    currentPreset = "overview";
    const startTarget = new THREE.Vector3(0, 2.30, -7.6);
    const startPos = new THREE.Vector3(0, 1.90, v.pos.z + 3.4);
    camState.pos.copy(startPos);
    camState.target.copy(startTarget);
    camera.fov = 56; camera.updateProjectionMatrix();
    camera.position.copy(camState.pos);
    camera.lookAt(camState.target);
    camState.anim = {
      fromPosState: startPos.clone(), toPos: v.pos.clone(),
      fromTarget: startTarget.clone(), toTarget: v.target.clone(),
      fromFov: 56, toFov: v.fov, t0: performance.now(), dur: ms || 2400
    };
  }

  const easeInOut = (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  /* ───────── 버스트 연출 ───────── */
  function celebrateWorry() {
    for (let i = 0; i < 3; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({
        map: glowTex, color: 0xFFCF84, transparent: true, opacity: .85,
        blending: THREE.AdditiveBlending, depthWrite: false
      }));
      s.position.set(3.3 + (Math.random() - .5) * .9, 1.4 + Math.random() * 1.0, -3.9 + (Math.random() - .5) * .5);
      s.scale.set(.5, .5, 1);
      root.add(s);
      bursts.push({ sprite: s, t0: performance.now() + i * 120, dur: 1900, kind: "flare" });
    }
  }

  /* ───────── 루프 ───────── */
  const tmpColor = new THREE.Color();

  function update(dt, now) {
    if (tween) {
      const k = Math.min(1, (now - tween.t0) / tween.dur);
      commit(tween.to, k, tween.from);
      if (k >= 1) tween = null;
    }
    if (camState.anim) {
      const a = camState.anim;
      const k = Math.min(1, (now - a.t0) / a.dur);
      const e = easeInOut(k);
      camState.pos.lerpVectors(a.fromPosState, a.toPos, e);
      camState.target.lerpVectors(a.fromTarget, a.toTarget, e);
      camera.fov = lerp(a.fromFov, a.toFov, e);
      camera.updateProjectionMatrix();
      if (k >= 1) camState.anim = null;
    }
    const bobY = Math.sin(now * 0.00035) * 0.035;
    camera.position.set(camState.pos.x, camState.pos.y + bobY, camState.pos.z);
    camera.lookAt(camState.target);

    // 촛불 흔들림
    for (let i = 0; i < flames.length; i++) {
      const f = flames[i];
      if (!f) continue;
      const p = f.userData.phase || 0;
      const base = f.userData.base || .1;
      const s = base * (1 + Math.sin(now * 0.006 + p) * 0.10 + Math.sin(now * 0.017 + p * 2.3) * 0.06);
      f.scale.set(s * .72, s * (1.25 + Math.sin(now * 0.009 + p) * .07), 1);
      f.material.rotation = Math.sin(now * 0.002 + p) * 0.09;
      if (f.userData.halo) {
        const hb = f.userData.halo.userData.base;
        f.userData.halo.scale.set(hb * (1 + Math.sin(now * 0.005 + p) * 0.08), hb * (1 + Math.sin(now * 0.005 + p) * 0.08), 1);
        f.userData.halo.material.opacity = .38 + Math.sin(now * 0.007 + p) * .07;
      }
      if (f.userData.spawn) {
        const age = (now - f.userData.spawn) / 900;
        if (age < 1) { const g = 1 + (1 - age) * 0.9; f.scale.multiplyScalar(g); }
        else f.userData.spawn = 0;
      }
    }
    altarLight.intensity = altarBase * (1 + Math.sin(now * 0.004) * 0.05 + Math.sin(now * 0.011) * 0.03);
    standLight.intensity = standBase * (1 + Math.sin(now * 0.005 + 1.4) * 0.06);
    aisleL.intensity = windowLight.intensity * 0.45;
    aisleR.intensity = windowLight.intensity * 0.45;

    // 먼지
    const arr = dustGeo.attributes.position.array;
    for (let i = 0; i < dustCount; i++) {
      const s = dustSeed[i];
      arr[i * 3 + 1] += dt * (0.10 + (i % 5) * 0.02);
      arr[i * 3] += Math.sin(now * 0.0004 + s) * dt * 0.05;
      if (arr[i * 3 + 1] > 9.4) arr[i * 3 + 1] = 0.2;
    }
    dustGeo.attributes.position.needsUpdate = true;

    // 빛줄기 숨쉬음
    beams.children.forEach((b) => {
      b.material.opacity = beamBase * (b.userData.k || 1) * (0.9 + Math.sin(now * 0.0006 + b.userData.phase) * 0.12);
    });
    poolMat.opacity = 0.10 + beamBase * 0.6;
    lampGlow.material.opacity = .42 + Math.sin(now * 0.0018) * .10;

    // 버스트
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      const k = (now - b.t0) / b.dur;
      if (k < 0) continue;
      if (k >= 1) {
        root.remove(b.sprite);
        b.sprite.material.dispose();
        bursts.splice(i, 1);
        continue;
      }
      const sc = b.sprite.userData.s0 || b.sprite.scale.x;
      b.sprite.scale.set(sc * (1 + k * 3.2), sc * (1 + k * 3.2), 1);
      b.sprite.material.opacity = .8 * (1 - k);
      b.sprite.position.y += dt * 0.5;
    }

    crossGlow.material.opacity = glowBase + Math.sin(now * 0.0008) * 0.05;
  }

  function onResize() {
    const w = window.innerWidth, h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmall ? 1.6 : 2));
    if (!camState.anim) {
      const v = presetVectors(currentPreset);
      camState.pos.copy(v.pos); camState.target.copy(v.target);
      camera.fov = v.fov; camera.updateProjectionMatrix();
    }
  }

  window.addEventListener("resize", onResize);
  window.addEventListener("orientationchange", () => setTimeout(onResize, 220));

  function loop() {
    requestAnimationFrame(loop);
    const dt = Math.min(0.05, clock.getDelta());
    const now = performance.now();
    update(dt, now);
    try { renderer.render(scene, camera); window.__chapelRenderOk = (window.__chapelRenderOk || 0) + 1; } catch (e) { window.__chapelRenderError = String((e && e.message) || e); }
  }

  // 시작
  applyTime("sunset", true);
  const first = presetVectors("overview");
  camState.target.copy(first.target);
  camState.pos.copy(first.pos).sub(first.target).multiplyScalar(1.16).add(first.target);
  camState.fov = first.fov;
  camera.fov = first.fov;
  camera.updateProjectionMatrix();
  camera.position.copy(camState.pos);
  camera.lookAt(camState.target);
  setPreset("overview", false);
  loop();

  window.ChapelScene = {
    setPreset,
    enterWalk,
    applyTime,
    addMemorialCandle() {
      const idx = memorialSlots.findIndex((s) => !s.lit);
      if (idx < 0) return false;
      return lightMemorial(idx, true);
    },
    restoreMemorial(n) {
      let lit = 0;
      for (let i = 0; i < memorialSlots.length && lit < n; i++) {
        if (!memorialSlots[i].lit && lightMemorial(i, false)) lit++;
      }
      return lit;
    },
    memorialCount() { return memorialSlots.filter((s) => s.lit).length; },
    restoreCandles(n) {
      let lit = 0;
      for (let i = 0; i < votiveSlots.length && lit < n; i++) {
        if (!votiveSlots[i].lit && lightSlot(i, false)) lit++;
      }
      return lit;
    },
    addCandle(intent) {
      // 비어 있는 촛대 자리 중 앞줄부터
      const order = [];
      for (let i = 0; i < votiveSlots.length; i++) if (!votiveSlots[i].lit) order.push(i);
      if (!order.length) return false;
      const idx = order[0];
      const ok = lightSlot(idx, true);
      if (ok) {
        // 새 초 주변 금빛 반짝임
        const slot = votiveSlots[idx];
        const w = new THREE.Vector3(slot.x, slot.y, slot.z);
        stand.localToWorld(w);
        for (let i = 0; i < 2; i++) {
          const s = new THREE.Sprite(new THREE.SpriteMaterial({
            map: glowTex, color: 0xFFD79A, transparent: true, opacity: .85,
            blending: THREE.AdditiveBlending, depthWrite: false
          }));
          s.position.copy(w).add(new THREE.Vector3((Math.random() - .5) * .35, Math.random() * .2, (Math.random() - .5) * .3));
          s.scale.set(.28, .28, 1);
          root.add(s);
          bursts.push({ sprite: s, t0: performance.now() + i * 80, dur: 1300, kind: "flare" });
        }
      }
      return ok;
    },
    celebrateWorry,
    litCount() { return votiveSlots.filter((s) => s.lit).length; },
    isReady() { return true; }
  };
})();
