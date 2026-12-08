// v-reveal: fade/slide an element up once as it scrolls into view.
// The hidden state is applied from JS only, so content is visible without JS,
// and it is skipped entirely when reduced motion is on or IntersectionObserver is missing.
// Optional binding value: delay in milliseconds (for staggering siblings).
import { canAnimate } from './canAnimate'

let observer = null

const getObserver = () => {
  if (observer) return observer
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const el = entry.target
        observer.unobserve(el)
        el.classList.remove('reveal-hidden')
        // Drop the transition afterwards so hover transitions on the element work normally.
        const delay = Number(el.dataset.revealDelay || 0)
        el._revealTimer = setTimeout(() => {
          el.classList.remove('reveal')
          el.style.transitionDelay = ''
        }, 750 + delay)
      })
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  )
  return observer
}

export const reveal = {
  mounted(el, binding) {
    if (!canAnimate()) return
    const delay = Number(binding.value) || 0
    el.dataset.revealDelay = String(delay)
    if (delay) el.style.transitionDelay = `${delay}ms`
    el.classList.add('reveal', 'reveal-hidden')
    getObserver().observe(el)
  },
  unmounted(el) {
    observer?.unobserve(el)
    clearTimeout(el._revealTimer)
  }
}
