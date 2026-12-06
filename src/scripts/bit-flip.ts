/**
 * "A byte/8 about me": hovering "byte/8" scrambles it into "bit"; leaving the heading scrambles it
 * back.
 * Both directions take exactly DURATION and always play the same frames: each sequence is built
 * once from a fixed seed, with positions settling left to right on their target character.
 * Under reduced motion the swap is instant. Screen readers always hear "bit" from a visually
 * hidden copy, so the accessible name never changes.
 */

const root = document.querySelector<HTMLElement>('[data-bit-flip]');
const text = root?.querySelector<HTMLElement>('.bit-flip__text');

const BYTE = 'byte/8';
const BIT = 'bit';
const GLYPHS = 'abcdefghijklmnopqrstuvwxyz01/';
const DURATION = 400;
const FRAMES = 10;

// Small seeded generator, so the scramble looks random but is identical every time.
function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

function sequence(from: string, to: string, seed: number) {
  const random = seeded(seed);
  const settleAt = [...to].map((_, i) => Math.round(FRAMES * (0.4 + (0.6 * (i + 1)) / to.length)));
  return Array.from({ length: FRAMES }, (_, index) => {
    const frame = index + 1;
    const length = Math.round(from.length + ((to.length - from.length) * frame) / FRAMES);
    return Array.from({ length }, (_, i) =>
      i < to.length && frame >= settleAt[i] ? to[i] : GLYPHS[Math.floor(random() * GLYPHS.length)],
    );
  });
}

const toBit = sequence(BYTE, BIT, 7);
const toByte = sequence(BIT, BYTE, 11);

// "/" and "8" keep their muted slash and superscript look, even mid-scramble.
function render(chars: string[]) {
  if (!text) return;
  const head = chars.slice(0, 4).join('');
  const [slash, eight] = chars.slice(4);
  text.innerHTML =
    slash === undefined
      ? head
      : `${head}<span class="bit">${slash}${eight === undefined ? '' : `<sup>${eight}</sup>`}</span>`;
}

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let raf = 0;

function play(frames: string[][]) {
  cancelAnimationFrame(raf);
  if (reducedMotion.matches) {
    render(frames[frames.length - 1]);
    return;
  }
  const start = performance.now();
  let shown = -1;
  const tick = (now: number) => {
    // The first frame shows at once and the last lands exactly at DURATION.
    const progress = Math.min(1, (now - start) / DURATION);
    const index = Math.floor(progress * (frames.length - 1));
    if (index !== shown) {
      shown = index;
      render(frames[index]);
    }
    if (now - start < DURATION) raf = requestAnimationFrame(tick);
    else render(frames[frames.length - 1]);
  };
  raf = requestAnimationFrame(tick);
}

/*
 * Entering "byte/8" starts the flip, but only leaving the whole heading flips it back. "bit" is
 * narrower than "byte/8", so a pointer on the word's right edge would otherwise fall off the
 * shrinking word, flip it back, land on it again as it grows, and loop.
 */
const heading = root?.closest<HTMLElement>('h2');
let isBit = false;

root?.addEventListener('pointerenter', () => {
  if (isBit) return;
  isBit = true;
  play(toBit);
});

heading?.addEventListener('pointerleave', () => {
  if (!isBit) return;
  isBit = false;
  play(toByte);
});
