/* 데모 영상 플레이어 (라이브 스트리밍 화면 느낌, 라이트/다크는 사이트 테마를 따름) */
(() => {
  const box = document.getElementById('demo');
  if (!box) return;
  const list = box.querySelector('.demo-list'), frame = document.getElementById('demo-frame');
  const poster = document.getElementById('demo-poster');
  const title = document.getElementById('demo-title'), desc = document.getElementById('demo-desc');
  const items = window.ECLIPSE_DEMOS || [];
  let cur = -1, lastFocus = null;
  list.innerHTML = '<p class="demo-list-h">시연 영상 <span>' + items.length + '</span></p>' + items.map((v, i) =>
    `<button class="demo-item" type="button" data-i="${i}"><span class="demo-th"><img src="${v.img}" alt="" loading="lazy"><em>DEMO</em></span>` +
    `<span class="demo-meta"><strong>${v.t}</strong><small>${v.who}</small>${v.me ? '<i>내 파트</i>' : ''}</span></button>`).join('');
  function play(i) {
    if (i === cur) return; cur = i; const v = items[i];
    const mobile = matchMedia('(max-width: 820px)').matches;
    poster.hidden = !mobile; frame.hidden = mobile;
    if (mobile) {
      frame.src = 'about:blank';
      poster.href = 'https://drive.google.com/file/d/' + v.id + '/view';
      poster.querySelector('img').src = v.img;
    } else {
      frame.src = 'https://drive.google.com/file/d/' + v.id + '/preview';
    }
    title.textContent = v.t; desc.textContent = v.who + ' — ' + v.d;
    list.querySelectorAll('.demo-item').forEach((b, k) => b.classList.toggle('on', k === i));
  }
  function open() { lastFocus = document.activeElement; box.hidden = false; document.documentElement.classList.add('demo-lock'); window.__fit && window.__fit(); play(cur < 0 ? 0 : cur); box.querySelector('.demo-x').focus({ preventScroll: true }); }
  function close() { box.hidden = true; document.documentElement.classList.remove('demo-lock'); window.__fit && window.__fit(); frame.src = 'about:blank'; cur = -1; lastFocus && lastFocus.focus(); }
  list.addEventListener('click', e => { const b = e.target.closest('.demo-item'); if (b) play(+b.dataset.i); });
  box.addEventListener('click', e => { if (e.target.closest('[data-close]')) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) close(); });
  document.addEventListener('click', e => { if (e.target.closest('.demo-open')) { e.preventDefault(); open(); } });
})();
