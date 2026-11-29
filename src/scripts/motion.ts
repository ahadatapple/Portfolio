// Scroll and reveal animations for the whole site.
//
// [data-reveal]   rises into view once, when it enters the viewport.
// [data-scroll]   gets --p from 0 to 1 as it travels through the viewport.
// [data-sticky]   gets --p from 0 to 1 while its sticky child is pinned.
// [data-steps]    a pinned section that steps through [data-step] items.
// [data-carousel] an auto-advancing, swipeable slider.
// [data-live]     gets .live while on screen, once the page has settled,
//                 so looping animations only run where they can be seen.
//
// Everything is skipped for people who ask for reduced motion.

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (n: number) => Math.min(1, Math.max(0, n));

// Reveal once.
const revealables = document.querySelectorAll<HTMLElement>('[data-reveal]');
if (reduce || !('IntersectionObserver' in window)) {
  revealables.forEach((el) => el.classList.add('is-in'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.08 },
  );
  revealables.forEach((el) => io.observe(el));
}

// Pinned steps.
interface Steps {
  root: HTMLElement;
  items: HTMLElement[];
  marks: HTMLElement[];
  current: number;
}

const steps: Steps[] = [...document.querySelectorAll<HTMLElement>('[data-steps]')].map((root) => {
  const items = [...root.querySelectorAll<HTMLElement>('[data-step]')];
  const marks = [...root.querySelectorAll<HTMLElement>('[data-step-mark]')];
  marks.forEach((mark, i) =>
    mark.addEventListener('click', () => {
      const travel = root.offsetHeight - window.innerHeight;
      const top = root.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + travel * ((i + 0.5) / items.length), behavior: reduce ? 'auto' : 'smooth' });
    }),
  );
  return { root, items, marks, current: -1 };
});

function setStep(s: Steps, index: number) {
  if (index === s.current) return;
  s.current = index;
  s.items.forEach((item, i) => {
    item.classList.toggle('is-active', i === index);
    item.toggleAttribute('inert', i !== index);
  });
  s.marks.forEach((mark, i) => {
    mark.classList.toggle('is-done', i < index);
    mark.classList.toggle('is-active', i === index);
    mark.setAttribute('aria-current', i === index ? 'step' : 'false');
  });
}

// With reduced motion the steps are laid out one after another, all visible.
if (reduce) steps.forEach((s) => s.items.forEach((item) => item.classList.add('is-active')));
else steps.forEach((s) => setStep(s, 0));

// Scroll-linked progress.
const scrollers = [...document.querySelectorAll<HTMLElement>('[data-scroll]')];
const stickies = [...document.querySelectorAll<HTMLElement>('[data-sticky]')];
let queued = false;

function update() {
  queued = false;
  const vh = window.innerHeight;
  for (const el of scrollers) {
    const r = el.getBoundingClientRect();
    if (r.bottom < -vh || r.top > 2 * vh) continue;
    el.style.setProperty('--p', clamp((vh - r.top) / (r.height + vh)).toFixed(4));
  }
  for (const el of stickies) {
    const r = el.getBoundingClientRect();
    if (r.bottom < -vh || r.top > 2 * vh) continue;
    el.style.setProperty('--p', clamp(-r.top / Math.max(1, r.height - vh)).toFixed(4));
  }
  for (const s of reduce ? [] : steps) {
    const r = s.root.getBoundingClientRect();
    const p = clamp(-r.top / Math.max(1, r.height - vh));
    const n = s.items.length;
    const index = Math.min(n - 1, Math.floor(p * n));
    setStep(s, index);
    const within = clamp(p * n - index);
    s.root.style.setProperty('--step', within.toFixed(4));
  }
}

function queue() {
  if (!queued) {
    queued = true;
    requestAnimationFrame(update);
  }
}

if (!reduce) {
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
}
update();

// Carousels.
for (const root of document.querySelectorAll<HTMLElement>('[data-carousel]')) {
  const track = root.querySelector<HTMLElement>('[data-track]')!;
  const slides = [...track.children] as HTMLElement[];
  const marks = [...root.querySelectorAll<HTMLButtonElement>('[data-slide]')];
  const delay = 5200;
  let index = 0;
  let timer = 0;
  let visible = false;
  let paused = false;

  const show = (i: number, scroll = true) => {
    index = (i + slides.length) % slides.length;
    marks.forEach((mark, j) => {
      mark.classList.toggle('is-active', j === index);
      mark.disabled = j === index;
      // Restart the progress fill.
      mark.classList.remove('is-running');
    });
    if (!reduce && visible && !paused) {
      void marks[index]?.offsetWidth;
      marks[index]?.classList.add('is-running');
    }
    if (scroll) {
      const slide = slides[index];
      track.scrollTo({ left: slide.offsetLeft - track.offsetLeft - (track.clientWidth - slide.clientWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
    }
  };

  const schedule = () => {
    window.clearTimeout(timer);
    if (reduce || !visible || paused) return;
    timer = window.setTimeout(() => show(index + 1), delay);
  };

  marks.forEach((mark, i) =>
    mark.addEventListener('click', () => {
      show(i);
      schedule();
    }),
  );

  // Swiping by hand updates the indicator.
  let settle = 0;
  track.addEventListener(
    'scroll',
    () => {
      window.clearTimeout(settle);
      settle = window.setTimeout(() => {
        const centre = track.scrollLeft + track.clientWidth / 2;
        let best = 0;
        slides.forEach((slide, i) => {
          const c = slide.offsetLeft - track.offsetLeft + slide.clientWidth / 2;
          const bc = slides[best].offsetLeft - track.offsetLeft + slides[best].clientWidth / 2;
          if (Math.abs(c - centre) < Math.abs(bc - centre)) best = i;
        });
        if (best !== index) {
          show(best, false);
          schedule();
        }
      }, 120);
    },
    { passive: true },
  );

  root.addEventListener('pointerenter', () => {
    paused = true;
    show(index, false);
    schedule();
  });
  root.addEventListener('pointerleave', () => {
    paused = false;
    show(index, false);
    schedule();
  });
  root.addEventListener('focusin', () => {
    paused = true;
    schedule();
  });
  root.addEventListener('focusout', () => {
    paused = false;
    schedule();
  });

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    show(index, false);
    schedule();
  }).observe(root);

  show(0, false);
}

// Looping animations run only while visible, and only after load settles.
const live = [...document.querySelectorAll<HTMLElement>('[data-live]')];
if (!reduce && live.length) {
  const start = () => {
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) entry.target.classList.toggle('live', entry.isIntersecting);
    });
    live.forEach((el) => io.observe(el));
  };
  if (document.readyState === 'complete') window.setTimeout(start, 2500);
  else window.addEventListener('load', () => window.setTimeout(start, 2500), { once: true });
}

// Tilt [data-tilt] toward the pointer, on devices with a fine pointer.
const tilts = [...document.querySelectorAll<HTMLElement>('[data-tilt]')];
if (!reduce && tilts.length && window.matchMedia('(pointer: fine)').matches) {
  let frame = 0;
  window.addEventListener(
    'pointermove',
    (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = event.clientX / window.innerWidth - 0.5;
        const y = event.clientY / window.innerHeight - 0.5;
        for (const el of tilts) {
          el.style.setProperty('--tilt-y', `${(x * 22).toFixed(2)}deg`);
          el.style.setProperty('--tilt-x', `${(-y * 12).toFixed(2)}deg`);
        }
      });
    },
    { passive: true },
  );
}
