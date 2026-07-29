(() => {
  const ribbons = document.querySelectorAll('.ribbon');

  // Keep the duplicated marquee content aligned when the viewport changes.
  const fitMarquee = () => {
    ribbons.forEach((ribbon) => {
      const track = ribbon.querySelector('.marquee');
      if (!track) return;
      track.style.setProperty('--track-width', `${track.scrollWidth / 2}px`);
    });
  };

  window.addEventListener('resize', fitMarquee, { passive: true });
  fitMarquee();
})();
