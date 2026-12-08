// Shared by the motion directives: true when animating is allowed
// (IntersectionObserver exists and the user has not asked for reduced motion).
export const canAnimate = () =>
  typeof IntersectionObserver !== 'undefined' &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches
