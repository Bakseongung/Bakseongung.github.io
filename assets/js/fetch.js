/* 홈 산타: 화면에 보일 때마다 썰매가 대표 프로젝트를 내려놓는 장면을 한 번 재생, ↻를 누르면 다시 */
(() => {
  const root = document.getElementById('fetch');
  if (!root) return;
  const snow = root.querySelector('.fetch-snow');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timer = [];
  for (let k = 0; k < 18; k++) {
    const f = document.createElement('i'), s = 3 + Math.random() * 4;
    f.style.cssText = 'left:' + (Math.random() * 100).toFixed(1) + '%;width:' + s.toFixed(1) + 'px;height:' + s.toFixed(1) + 'px;animation-duration:' + (6 + Math.random() * 6).toFixed(1) + 's;animation-delay:-' + (Math.random() * 10).toFixed(1) + 's;--sx:' + (Math.random() * 30 - 10).toFixed(0) + 'px';
    snow.appendChild(f);
  }
  function reset() { timer.forEach(clearTimeout); timer = []; root.classList.remove('run', 'arrived', 'pull', 'done'); }
  function play() {
    if (still) return;
    reset(); void root.offsetWidth; root.classList.add('run');
    timer = [
      setTimeout(() => root.classList.add('arrived'), 2250),
      setTimeout(() => root.classList.add('pull'), 3500),
      setTimeout(() => root.classList.add('done'), 4300)
    ];
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => es.forEach(e => { e.isIntersecting ? play() : reset(); }), { threshold: 0.4 }).observe(root);
  } else { root.classList.add('run', 'arrived', 'pull', 'done'); }
  root.querySelector('.fetch-replay').addEventListener('click', play);
})();
