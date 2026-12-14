/**
 * Hero: Augen folgen dem Cursor (nur Maus/Stift, nur innerhalb des Heros)
 * und Idle-Animationen pausieren, sobald der Hero aus dem Viewport ist.
 * Schreibt pro Frame nur die CSS-Eigenschaft `translate` der Pupillen.
 */

import "./journey-line";

type Pupil = {
  el: SVGGraphicsElement;
  /** Ruheposition (Mittelpunkt) in SVG-Einheiten */
  x: number;
  y: number;
  /** maximale Auslenkung in SVG-Einheiten */
  max: number;
  /** optional: Brillenglas, in dem die Pupille bleiben muss */
  socket?: { x: number; y: number; r: number };
};

// a = Radfahrer, b = Blauer Typ, c = Herr im Nadelstreifen, d = Frau mit Brille (SVG-Einheiten der 620er-Zeichnung)
const MAX: Record<string, number> = { a: 1.7, b: 2.1, c: 1.6, d: 3.2 };

// Brillengläser der Frau mit Brille (Mittelpunkt, erlaubter Radius für den Pupillenmittelpunkt)
const LENSES = [
  { x: 376.5, y: 74.8, r: 6.2 },
  { x: 401.85, y: 70.85, r: 6.2 },
];

/** Volle Auslenkung ab dieser Distanz (SVG-Einheiten) */
const REACH = 95;

const hero = document.querySelector<HTMLElement>("[data-hero]");
const svg = hero?.querySelector<SVGSVGElement>(".scene__base");

if (hero && svg) {
  // --- Animationen pausieren, wenn außerhalb des Viewports ---
  let inView = true;
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    hero.classList.toggle("is-offscreen", !inView);
  }).observe(hero);

  // --- Augen ---
  let pupils: Pupil[] | null = null;
  let inverse: DOMMatrix | null = null;
  let pointer: { x: number; y: number } | null = null;
  let frame = 0;

  const collect = (): Pupil[] =>
    Object.entries(MAX).flatMap(([key, max]) =>
      Array.from(svg.querySelectorAll<SVGGraphicsElement>(`.eye--${key}`), (el) => {
        const b = el.getBBox();
        const x = b.x + b.width / 2;
        const y = b.y + b.height / 2;
        const socket = key === "d" ? LENSES.reduce((a, l) => (Math.hypot(l.x - x, l.y - y) < Math.hypot(a.x - x, a.y - y) ? l : a)) : undefined;
        return { el, x, y, max, socket };
      }),
    );

  const invalidate = () => (inverse = null);

  const render = () => {
    frame = 0;
    if (!pointer || !inView) return;
    pupils ??= collect();
    inverse ??= svg.getScreenCTM()?.inverse() ?? null;
    if (!inverse) return;

    const p = new DOMPoint(pointer.x, pointer.y).matrixTransform(inverse);

    for (const pupil of pupils) {
      const dx = p.x - pupil.x;
      const dy = p.y - pupil.y;
      const dist = Math.hypot(dx, dy) || 1;
      const k = (pupil.max * Math.min(1, dist / REACH)) / dist;
      let ox = dx * k;
      let oy = dy * k;

      if (pupil.socket) {
        // im Brillenglas halten
        const s = pupil.socket;
        const cx = pupil.x + ox - s.x;
        const cy = pupil.y + oy - s.y;
        const d = Math.hypot(cx, cy);
        if (d > s.r) {
          ox = s.x + (cx / d) * s.r - pupil.x;
          oy = s.y + (cy / d) * s.r - pupil.y;
        }
      }

      pupil.el.style.translate = `${ox.toFixed(2)}px ${oy.toFixed(2)}px`;
    }
  };

  const reset = () => {
    pointer = null;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    pupils?.forEach((p) => (p.el.style.translate = ""));
  };

  hero.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "touch") return; // Touch: keine Augenbewegung
      pointer = { x: e.clientX, y: e.clientY };
      frame ||= requestAnimationFrame(render);
    },
    { passive: true },
  );
  hero.addEventListener("pointerleave", reset, { passive: true });

  addEventListener("scroll", invalidate, { passive: true });
  addEventListener("resize", invalidate, { passive: true });
  // Intro-Animation verschiebt die Szene – danach Matrix neu berechnen
  svg.closest(".scene")?.addEventListener("animationend", invalidate);
}

const sheet = document.getElementById("hero-sheet");
const sheetContent = document.querySelector<HTMLElement>(".sheet__content");
if (sheet) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    sheet.classList.add("is-revealed");
  } else {
    const revealSheet = () => sheet.classList.add("is-revealed");
    const sheetReveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          revealSheet();
          sheetReveal.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px 12% 0px" },
    );
    sheetReveal.observe(sheetContent ?? sheet);
  }
}

/* Mobil: grüne Fläche mindestens so hoch wie Text + Illustration. Die Szene klebt unten und
   landet am Ende des Heros – so liegt sie danach unter dem Text statt über dem Button. */
const stage = document.getElementById("hero-stage");
if (hero && sheetContent && stage) {
  const mobile = matchMedia("(max-width: 640px)");
  const fitSheet = () => {
    if (!mobile.matches) return hero.style.removeProperty("--sheet-fit");
    hero.style.setProperty("--sheet-fit", `${Math.ceil(sheetContent.offsetHeight + stage.offsetHeight)}px`);
  };
  const fitObserver = new ResizeObserver(fitSheet);
  fitObserver.observe(sheetContent);
  fitObserver.observe(stage);
  mobile.addEventListener("change", fitSheet);
}

const processCards = document.querySelectorAll<HTMLElement>(".process-card");

if (processCards.length) {
  const cardReveal = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-inview");
        cardReveal.unobserve(entry.target);
      }
    },
    { threshold: 0.38, rootMargin: "0px 0px -8% 0px" },
  );
  processCards.forEach((card) => cardReveal.observe(card));
}

/* Forum-Zähler: zählt beim Einblenden einmalig von 0 hoch (Endwert steht im HTML) */
const counters = document.querySelectorAll<HTMLElement>(".forum-card__num[data-count]");
if (counters.length && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const countUp = (el: HTMLElement) => {
    const target = Number(el.dataset.count) || 0;
    const start = performance.now();
    const dur = 1100;
    const tick = (now: number) => {
      const t = Math.min((now - start) / dur, 1);
      el.textContent = String(Math.round(target * (1 - (1 - t) ** 3)));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const counterReveal = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        countUp(entry.target as HTMLElement);
        counterReveal.unobserve(entry.target);
      }
    },
    { threshold: 0.6 },
  );
  counters.forEach((el) => {
    el.textContent = "0";
    counterReveal.observe(el);
  });
}

