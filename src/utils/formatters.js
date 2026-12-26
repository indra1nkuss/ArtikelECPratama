/**
 * Animate numeric KPI text using GSAP when available.
 */
export function animateKpiCounter(el, targetVal, prefix = '', suffix = '', isFloat = false) {
  if (!el) return;
  if (typeof gsap !== 'undefined') {
    const obj = { val: 0 };
    gsap.to(obj, {
      val: targetVal,
      duration: 1.2,
      ease: 'power2.out',
      onUpdate: () => {
        el.textContent = isFloat
          ? `${prefix}${obj.val.toFixed(1)}${suffix}`
          : `${prefix}${Math.floor(obj.val).toLocaleString('id-ID')}${suffix}`;
      }
    });
  } else {
    el.textContent = isFloat
      ? `${prefix}${targetVal.toFixed(1)}${suffix}`
      : `${prefix}${Math.floor(targetVal).toLocaleString('id-ID')}${suffix}`;
  }
}
