import { useEffect, useRef, useState } from 'react';

const canMatch = typeof window !== 'undefined' && 'matchMedia' in window;
export const prefersReducedMotion = () => canMatch && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const hasFinePointer = () => canMatch && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/**
 * Reveals every [data-reveal] element once it scrolls into view.
 * Content stays visible without JS: elements are only hidden when the
 * `reveal-ready` class is present on <html>, which this hook adds.
 */
export function useScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return undefined;
    root.classList.add('reveal-ready');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    const observeAll = () => document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach((el) => observer.observe(el));
    observeAll();
    // Elements that mount later (e.g. after a skills filter change) are picked up too.
    const mutations = new MutationObserver(observeAll);
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => { observer.disconnect(); mutations.disconnect(); root.classList.remove('reveal-ready'); };
  }, []);
}

/** Returns the id of the section currently in the middle of the viewport. */
export function useActiveSection(ids) {
  const [active, setActive] = useState('');
  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

/** Scroll progress (0–1) and whether the page has been scrolled past `offset`. */
export function useScrollState(offset = 24) {
  const [state, setState] = useState({ progress: 0, scrolled: false, y: 0 });
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      setState({ progress: max > 0 ? Math.min(1, y / max) : 0, scrolled: y > offset, y });
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(frame); };
  }, [offset]);
  return state;
}

/**
 * Subtle 3D tilt following the pointer. Writes CSS variables
 * (--rx, --ry, --mx, --my) so styling stays in CSS.
 * Disabled for touch devices and reduced-motion users.
 */
export function useTilt(max = 6) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !hasFinePointer()) return undefined;
    let frame = 0;
    let last = null;
    const apply = () => {
      frame = 0;
      if (!last) return;
      const rect = el.getBoundingClientRect();
      const x = (last.clientX - rect.left) / rect.width;
      const y = (last.clientY - rect.top) / rect.height;
      el.style.setProperty('--rx', `${((0.5 - y) * max).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${((x - 0.5) * max).toFixed(2)}deg`);
      el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
    };
    const onMove = (e) => { last = e; if (!frame) frame = requestAnimationFrame(apply); };
    const onEnter = () => el.classList.add('is-tilting');
    const onLeave = () => {
      last = null;
      el.classList.remove('is-tilting');
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    };
    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointerenter', onEnter);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(frame);
    };
  }, [max]);
  return ref;
}

/** Counts from 0 to `target` once the element scrolls into view. */
export function useCountUp(target, duration = 1200) {
  const ref = useRef(null);
  const [value, setValue] = useState(prefersReducedMotion() ? target : 0);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) { setValue(target); return undefined; }
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        setValue(Math.round(target * (1 - (1 - t) ** 3)));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    observer.observe(el);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [target, duration]);
  return [ref, value];
}
