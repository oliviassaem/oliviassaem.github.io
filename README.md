# 올리비아의 스튜디오 — 통합 갤러리 (GitHub Pages 시안)

70대 올리비아 작가(이용란 바울라)의 글과 그림, 매일미사 복음 3D 영상을 한자리에 모은
정적 웹사이트입니다. `deed.page`에 나뉘어 있던 세 갤러리(시화전 · 3D 카드관 · 복음 보관방)를
하나로 합치고, ‘올리비아의 서재’와 ‘작가 소개’를 더했습니다.

- 주소(배포 후): https://oliviassaem.github.io/
- 폴더: 이 폴더의 내용을 **저장소 루트**에 그대로 올리면 됩니다. (`index.html`이 맨 앞에 옵니다)

## 폴더 구조

```
index.html                     전체 페이지 (한 장)
assets/css/site.css            디자인 (한지 크림 · 진먹 · 금빛 · 딥 버건디)
assets/js/site.js              감상 창(모달) · 배경음악 · 등장 효과
assets/js/data.js              감상 창에 들어갈 글·영상 목록 (JSON)
assets/audio/olivia_piano_meditation.mp3   자작 피아노 「묵상」 (48초 · 192kbps)
images/                        표지·시화·포스터 (모두 1,000px 이하로 줄여 둠)
  author.jpg                   《70대 언니》 표지 캐릭터 (4:5 크롭)
  book_*.jpg                   부크크 표지 (종이/전자)
  ebook_*.jpg                  리디북스 표지 11종
  poems/poem_01~20.jpg         사계절 시화 20점
  rosary/rosary_01~20.jpg      묵주 에세이 20점
  gospel/{id}.jpg              복음 영상 포스터 16장
  media/*.jpg                  미디어 아트 포스터 7장
videos/gospel/{id}.mp4         복음 3D 영상 16편 (합계 약 16MB)
videos/media/*.mp4             미디어 아트 영상 7편 (합계 약 14MB)
videos/moonlight_flip_34.mp4   《달빛 아래 노란 드레스》 3:4 책넘김 (11.6MB)
.nojekyll                      GitHub Pages가 Jekyll 처리를 하지 않도록
```

전체 약 **59MB**, 가장 큰 파일 11.6MB — GitHub Pages의 파일당 100MB 제한 안에 넉넉히 들어옵니다.
영상은 `preload="none"` + 포스터 방식이라 첫 화면에서 내려받는 양은 이미지 몇 장뿐입니다.

## 새 복음 영상 추가하기

1. 영상과 포스터를 넣습니다.
   - `videos/gospel/새id.mp4`
   - `images/gospel/새id.jpg` (9:16, 폭 540px 권장)
2. `assets/js/data.js`에 항목을 하나 더합니다.

```js
"새id": {
  "kind": "video",
  "src": "videos/gospel/새id.mp4",
  "poster": "images/gospel/새id.jpg",
  "kicker": "2026.12.01 (화) · 연중 제34주간 화요일 · 마르코 13,33-37",
  "title": "제목",
  "text": "<p>설명</p>",
  "note": "48초 · 540×960 · BGM · …"
}
```

3. `index.html`의 `<div class="films">` 안에 카드를 하나 더합니다.

```html
<button class="film" type="button" data-open="새id" aria-label="제목 영상 재생">
  <span class="thumb">
    <img src="images/gospel/새id.jpg" alt="" loading="lazy" width="540" height="960">
    <span class="date">2026.12.01</span>
    <span class="play"><i>▶</i></span>
  </span>
  <b>제목</b>
  <small>마르코 13,33-37 · 48초</small>
</button>
```

4. 오늘의 복음(`.today`)을 새 영상으로 바꾸려면 `#todayVideo`의 `poster`·`<source src>`와
   제목·절·설명을 함께 고칩니다.

## 배포 (사용자 승인 뒤에)

사용자 사이트 주소가 `https://oliviassaem.github.io/`이므로 **저장소 이름은 반드시 `oliviassaem.github.io`**여야 합니다.

```bash
cd work_github_pages
git init -b main
git add .
git commit -m "올리비아의 스튜디오 — 통합 갤러리 첫 배포"
gh repo create oliviassaem/oliviassaem.github.io --public --source=. --push
gh api -X POST repos/oliviassaem/oliviassaem.github.io/pages \
  -f "source[branch]=main" -f "source[path]=/"
```

1~2분 뒤 `https://oliviassaem.github.io/`에서 열립니다.

## 글과 그림의 출처

- 글 · 시 · 에세이: 이용란(바울라)
- 그림 · 영상: 이용란과 AI 비서 ‘피클’이 함께 제작
- 복음 원문: 한국천주교주교회의 매일미사
- 배경음악: 자작 피아노 「묵상」 (권리 주장 없음) — 옛 갤러리의 쇼팽 녹턴은 쓰지 않습니다
- 영상별 음원: 각 작품의 안내 문구에 표기 (CC0 · CC BY 4.0 등)
