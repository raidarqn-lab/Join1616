(() => {
  const film = document.querySelector('.saloon-film');
  const scene = document.querySelector('.scene');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let readyToPlay = false;
  const ready = new Promise(resolve => {
    film.addEventListener('loadeddata', () => {
      readyToPlay = true;
      scene.classList.add('video-ready');
      resolve();
    }, {once:true});
    film.addEventListener('error', resolve, {once:true});
  });
  const resume = () => { if (!reduced.matches) film.play().catch(() => {}); };
  film.addEventListener('ended', () => { film.currentTime = 6; resume(); });
  window.createRaidAnimation = () => ({
    ready,
    play() { if (readyToPlay) { film.currentTime = 0; resume(); } },
    finish() { if (readyToPlay) { if (film.currentTime < 6) film.currentTime = 6; if (reduced.matches) film.pause(); else resume(); } },
    destroy() { film.pause(); }
  });
  window.createCowboyAnimation = () => ({ready:Promise.resolve(),play(){},finish(){},destroy(){}});
  document.addEventListener('visibilitychange', () => { if (document.hidden) film.pause(); else resume(); });
})();
