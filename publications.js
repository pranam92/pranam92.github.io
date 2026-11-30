(() => {
  const panel = document.querySelector('.publications-panel');
  if (!panel || panel.dataset.ready) return;
  panel.dataset.ready = 'true';
  const toggle = panel.querySelector('.motion-toggle');
  const videos = [...panel.querySelectorAll('video[data-src]')];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reducedMotion.matches;
  const visible = new Set();
  const update = () => {
    toggle.hidden = false;
    toggle.textContent = paused ? 'Play animations' : 'Pause animations';
    toggle.setAttribute('aria-pressed', String(paused));
    videos.forEach(video => {
      if (!paused && !document.hidden && visible.has(video)) {
        if (!video.getAttribute('src')) {
          video.src = video.dataset.src;
          video.muted = true;
          video.load();
        }
        video.play().catch(() => {});
      } else video.pause();
    });
  };
  // The viewport observer includes clipping by the independently scrolling panel.
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target));
    update();
  }, { threshold: .05 });
  videos.forEach(video => observer.observe(video));
  toggle.addEventListener('click', () => { paused = !paused; update(); });
  reducedMotion.addEventListener('change', event => { paused = event.matches; update(); });
  document.addEventListener('visibilitychange', update);
  update();
})();
