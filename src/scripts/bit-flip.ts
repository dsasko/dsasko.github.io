/**
 * "A byte/8 about me": hovering "byte/8" scrambles it into "bit"; leaving the heading scrambles it
 * back. Below 1024px it follows scroll instead, flipping as the heading passes mid-screen.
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

const heading = root?.closest<HTMLElement>('h2');
let isBit = false;

function flip(next: boolean) {
  if (next === isBit) return;
  isBit = next;
  play(isBit ? toBit : toByte);
}

// Matches $lg in _layout.scss, where the page leaves its stacked layout.
const narrow = window.matchMedia('(max-width: 1023px)');

/*
 * Entering "byte/8" starts the flip, but only leaving the whole heading flips it back. "bit" is
 * narrower than "byte/8", so a pointer on the word's right edge would otherwise fall off the
 * shrinking word, flip it back, land on it again as it grows, and loop.
 */
root?.addEventListener('pointerenter', () => {
  if (!narrow.matches) flip(true);
});

heading?.addEventListener('pointerleave', () => {
  if (!narrow.matches) flip(false);
});

// Narrow: "bit" while the heading is above the middle of the screen, "byte/8" while it is below.
let scrollFrame = 0;

function followScroll() {
  scrollFrame = 0;
  if (!heading || !narrow.matches) return;
  const { top, height } = heading.getBoundingClientRect();
  const middle = top + height / 2;
  // On tall screens the heading starts above the middle, so there it flips after a short scroll.
  const line = Math.min(window.innerHeight / 2, middle + window.scrollY - 80);
  flip(middle < line);
}

window.addEventListener(
  'scroll',
  () => {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(followScroll);
  },
  { passive: true },
);
narrow.addEventListener('change', () => {
  if (narrow.matches) followScroll();
  else flip(false);
});
followScroll();
