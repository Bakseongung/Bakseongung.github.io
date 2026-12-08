/* 홈 시바견: 화면에 보일 때마다 프로젝트를 물어오는 장면을 한 번 재생, 강아지를 누르면 다시 */
(() => {
  const root = document.getElementById('fetch');
  if (!root) return;
  const dog = root.querySelector('.fetch-dog');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timer = 0;
  function reset() { clearTimeout(timer); root.classList.remove('run', 'arrived'); }
  function play() {
    if (still) return;
    reset(); void root.offsetWidth; root.classList.add('run');
    timer = setTimeout(() => root.classList.add('arrived'), 2350);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => es.forEach(e => { e.isIntersecting ? play() : reset(); }), { threshold: 0.4 }).observe(root);
  } else { root.classList.add('run', 'arrived'); }
  dog.addEventListener('click', play);
  dog.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(); } });
})();
