import { useEffect, type RefObject } from "react";

/*
 * Apple-style spring { duration: 0.5, bounce: 0.2 } as stiffness and damping (mass 1):
 * stiffness = (2π / duration)², damping = (1 − bounce) · 4π / duration.
 */
const STIFFNESS = ((2 * Math.PI) / 0.5) ** 2;
const DAMPING = ((1 - 0.2) * 4 * Math.PI) / 0.5;

type Spring = { value: number; velocity: number; target: number };
const spring = (): Spring => ({ value: 0, velocity: 0, target: 0 });

/** Card tilt at the hero's edge, in degrees, and its drift in px. */
const TILT_X = 6;
const TILT_Y = 4;
const DRIFT = 8;

/**
 * Decorative pointer effect for the hero: a soft light that follows the cursor across the
 * board lines, and a slight 3D tilt of the code card toward it. Mouse and trackpad only;
 * skipped entirely for touch and for reduced motion.
 */
export function useHeroPointer(heroRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const glow = hero.querySelector<HTMLElement>(".hero-glow");
    const card = hero.querySelector<HTMLElement>(".code-card");
    if (!glow || !card) return;

    const nx = spring(); // pointer position, -1 … 1 across the hero
    const ny = spring();
    const gx = spring(); // light position in px
    const gy = spring();
    const go = spring(); // light opacity
    const all = [nx, ny, gx, gy, go];
    let frame = 0;
    let last = 0;

    const render = () => {
      const x = nx.value;
      const y = ny.value;
      card.style.transform = `perspective(900px) translate(${x * DRIFT}px, ${y * DRIFT}px) rotateX(${-y * TILT_Y}deg) rotateY(${x * TILT_X}deg)`;
      glow.style.transform = `translate(${gx.value}px, ${gy.value}px)`;
      glow.style.opacity = String(Math.max(0, Math.min(1, go.value)));
    };

    const tick = (now: number) => {
      const dt = Math.min((now - (last || now)) / 1000, 1 / 30);
      last = now;
      let moving = false;
      for (const s of all) {
        const force = -STIFFNESS * (s.value - s.target) - DAMPING * s.velocity;
        s.velocity += force * dt;
        s.value += s.velocity * dt;
        if (Math.abs(s.velocity) > 0.001 || Math.abs(s.value - s.target) > 0.001) moving = true;
      }
      render();
      frame = moving ? requestAnimationFrame(tick) : 0;
      if (!moving) last = 0;
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = hero.getBoundingClientRect();
      const half = glow.offsetWidth / 2;
      nx.target = ((e.clientX - r.left) / r.width) * 2 - 1;
      ny.target = ((e.clientY - r.top) / r.height) * 2 - 1;
      const entering = go.target === 0 && go.value < 0.01;
      gx.target = e.clientX - r.left - half;
      gy.target = e.clientY - r.top - half;
      if (entering) {
        // appear where the pointer enters, rather than sliding in from the corner
        gx.value = gx.target;
        gy.value = gy.target;
      }
      go.target = 1;
      wake();
    };
    const onLeave = () => {
      nx.target = 0;
      ny.target = 0;
      go.target = 0;
      wake();
    };

    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
      card.style.transform = "";
      glow.style.opacity = "0";
    };
  }, [heroRef]);
}
