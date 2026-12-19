import confetti from 'canvas-confetti';

export function fireLoveConfetti(origin = { x: 0.5, y: 0.6 }) {
  confetti({
    particleCount: 55,
    spread: 75,
    origin,
    colors: ['#F29CB0', '#F9C6D0', '#FFD8BE', '#E5D9F2', '#FF6B8B'],
    scalar: 1.05,
  });
}

export function fireCelebrationBurst() {
  const end = Date.now() + 900;
  const colors = ['#F29CB0', '#FFD8BE', '#D8E8D4', '#E5D9F2', '#FF6B8B'];

  (function frame() {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.7 },
      colors,
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.7 },
      colors,
    });
    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}
