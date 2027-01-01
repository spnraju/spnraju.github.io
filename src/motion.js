const STAGGER_MS = 300;

// Lives on <html> like the theme, so prerendered markup hydrates the same with animations on or off.
export function toggleMotion() {
  const root = document.documentElement;
  const motion = root.dataset.motion === 'on' ? 'off' : 'on';
  root.dataset.motion = motion;
  try {
    localStorage.setItem('portfolio-motion', motion);
  } catch (e) {
    console.warn('Storage access restricted:', e);
  }
}

function replay({ currentTarget: keyword }) {
  if (keyword.getAnimations({ subtree: true }).length > 0) return;
  keyword.style.removeProperty('--kw-delay');
  keyword.classList.remove('kw-play');
  // Without a reflow in between, the browser sees no change and does not restart the animation.
  void keyword.offsetWidth;
  keyword.classList.add('kw-play');
}

export function playKeywordsInView() {
  const keywords = document.querySelectorAll('.kw');
  const observer = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach(({ target }, index) => {
      target.style.setProperty('--kw-delay', `${index * STAGGER_MS}ms`);
      target.classList.add('kw-play');
      observer.unobserve(target);
    });
  }, { threshold: 1 });

  keywords.forEach((keyword) => {
    observer.observe(keyword);
    keyword.addEventListener('pointerenter', replay);
  });
  return () => {
    observer.disconnect();
    keywords.forEach((keyword) => keyword.removeEventListener('pointerenter', replay));
  };
}
