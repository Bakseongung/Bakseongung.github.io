/* 프로젝트 페이지의 Skills를 접고 펼치는 버튼 (처음엔 펼쳐진 상태) */
(() => {
  let n = 0;
  document.querySelectorAll('section.page').forEach(sec => {
    if (sec.dataset.route === 'about') return;
    const map = sec.querySelector('.skillmap');
    if (!map) return;
    let head = map.previousElementSibling;
    while (head && !(head.matches('h2') || head.classList.contains('skills-label'))) head = head.previousElementSibling;
    if (!head) return;
    const id = 'skmap-' + (++n);
    map.id = id; head.classList.add('sk-head');
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'sk-toggle'; btn.setAttribute('aria-controls', id); btn.setAttribute('aria-expanded', 'true');
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M6 9l6 6 6-6"/></svg><span>접기</span>';
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      map.classList.toggle('is-collapsed', open);
      btn.querySelector('span').textContent = open ? '펼치기' : '접기';
    });
    head.appendChild(btn);
  });
})();
