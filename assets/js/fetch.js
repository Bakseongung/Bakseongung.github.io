/* 홈 시바견: 화면에 보일 때마다 프로젝트를 물어오는 장면을 한 번 재생, 강아지를 누르면 다시 */
(() => {
  const root = document.getElementById('fetch');
  if (!root) return;
  const dog = root.querySelector('.fetch-dog');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timer = [];
  function reset() { [].concat(timer).forEach(clearTimeout); root.classList.remove('run', 'arrived', 'pull', 'done'); }
  function play() {
    if (still) return;
    reset(); void root.offsetWidth; root.classList.add('run');
    const small = matchMedia('(max-width: 820px)').matches;
    const t1 = setTimeout(() => root.classList.add('arrived'), 2350);
    const t2 = setTimeout(() => root.classList.add('pull'), small ? 3300 : 3500);
    const t3 = setTimeout(() => root.classList.add('done'), small ? 3500 : 5500);
    timer = [t1, t2, t3];
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => es.forEach(e => { e.isIntersecting ? play() : reset(); }), { threshold: 0.4 }).observe(root);
  } else { root.classList.add('run', 'arrived'); }
  dog.addEventListener('click', play);
  dog.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(); } });
})();
