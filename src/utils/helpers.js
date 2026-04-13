/**
 * Animated counter utility — counts from 0 to target over a duration.
 * @param {Object} options
 * @param {number} options.target
 * @param {number} options.duration   ms
 * @param {Function} options.onUpdate  called with current value
 * @param {Function} options.onComplete
 */
export const animateCounter = ({ target, duration = 2000, onUpdate, onComplete }) => {
  const start = performance.now();
  const step = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease-out
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(eased * target);
    onUpdate(current);
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      onComplete?.();
    }
  };
  requestAnimationFrame(step);
};

/**
 * Clamp a number between min and max.
 */
export const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

/**
 * Simple email validation.
 */
export const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
