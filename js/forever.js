const elements = document.querySelectorAll(
  ".rotate, .slide-left, .scale, .glow, .pulse, .wave, .explode"
);

function triggerAnimations() {
  const trigger = window.innerHeight * 0.85;

  elements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < trigger) {
      el.style.animationPlayState = "running";
    }
  });
}

elements.forEach(el => {
  el.style.animationPlayState = "paused";
});

window.addEventListener("scroll", triggerAnimations);
triggerAnimations();
