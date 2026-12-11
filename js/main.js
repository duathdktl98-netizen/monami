/* 모나미 리디자인 — 메가 메뉴, 제품 탭, 화면 맞춤 */
(() => {
  // 1920px 디자인을 화면 너비에 맞춰 축소
  const page = document.getElementById("page");
  const fit = () => page.style.setProperty("--z", Math.min(1, document.documentElement.clientWidth / 1920));
  new ResizeObserver(fit).observe(document.documentElement); fit();

  // 메가 메뉴: 상단 메뉴(또는 펼쳐진 하위 메뉴)에 마우스를 올리면 열림, 헤더를 벗어나면 닫힘
  const hd = document.getElementById("hd");
  const cols = [...document.querySelectorAll("#mega ul")];
  const open = i => { hd.classList.add("open"); cols.forEach((c, k) => c.classList.toggle("cur", k === i)); };
  const close = () => { hd.classList.remove("open"); cols.forEach(c => c.classList.remove("cur")); };
  document.querySelectorAll(".gnb a").forEach(a => {
    const i = +a.dataset.m;
    a.addEventListener("mouseenter", () => open(i));
    a.addEventListener("focus", () => open(i));
  });
  cols.forEach((c, i) => c.addEventListener("mouseenter", () => open(i)));
  hd.addEventListener("mouseleave", close);
  hd.addEventListener("focusout", e => { if (!hd.contains(e.relatedTarget)) close(); });
  addEventListener("keydown", e => { if (e.key === "Escape") close(); });

  // Make Your Mark 사진: 각 카드가 화면에 25% 들어오면 등장, 화면 아래로 완전히 벗어나면 초기화 → 다시 내리면 또 재생
  const cards = document.querySelectorAll(".card.rv");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) cards.forEach(c => c.classList.add("in"));
  else {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.intersectionRatio >= .25) e.target.classList.add("in");
      else if (!e.isIntersecting && e.boundingClientRect.top > 0) e.target.classList.remove("in");
    }), {threshold: [0, .25]});
    cards.forEach(c => io.observe(c));
  }

  // Best Product 탭: 선택 표시만 바뀌고, 아래 슬라이드 막대는 움직이지 않고 고정 (실제 제품 바꾸기는 아직 없음)
  const tabs = [...document.querySelectorAll("#tabs button")];
  tabs.forEach(b => b.addEventListener("click", () => {
    tabs.forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); });
  }));

  // Desk Mates: 이미지 묶음을 한 번 더 붙여서 자동 슬라이드가 끊김 없이 이어지게 함
  const track = document.getElementById("newTrack");
  [...track.children].forEach(img => { const c = img.cloneNode(); c.setAttribute("aria-hidden", "true"); track.append(c); });
})();
