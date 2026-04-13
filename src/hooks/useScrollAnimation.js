import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * useScrollAnimation — Registers a GSAP ScrollTrigger animation on mount.
 * @param {Function} animationFn — Receives the element ref and returns a GSAP tween/timeline.
 * @param {Array} deps — Extra dependencies.
 */
export const useScrollAnimation = (animationFn, deps = []) => {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => animationFn(ref.current), ref);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
};

/**
 * Fade-up reveal for any element.
 */
export const useFadeUp = (delay = 0) => {
  return useScrollAnimation((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  });
};

/**
 * Stagger children reveal.
 */
export const useStaggerReveal = (selector = '.stagger-item', stagger = 0.1, deps = []) => {
  return useScrollAnimation((el) => {
    gsap.fromTo(
      el.querySelectorAll(selector),
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, deps);
};
