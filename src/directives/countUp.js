// v-count-up="'1,800+'": counts the number up when the element scrolls into view.
// Put it on an aria-hidden visual element; keep the final value in an sr-only sibling.
// The element always ends with exactly the given text. With reduced motion or no
// IntersectionObserver it keeps the final text and never animates.
import { canAnimate } from './canAnimate'

const DURATION = 1200

const parse = (text) => {
  const match = /^(\D*)([\d,]*\.?\d+)(\D*)$/.exec(text)
  if (!match) return null
  const [, prefix, number, suffix] = match
  const decimals = number.includes('.') ? number.split('.')[1].length : 0
  return {
    prefix,
    suffix,
    decimals,
    grouped: number.includes(','),
    end: Number(number.replace(/,/g, ''))
  }
}

const format = (parts, value) =>
  parts.prefix +
  value.toLocaleString('en-US', {
    minimumFractionDigits: parts.decimals,
    maximumFractionDigits: parts.decimals,
    useGrouping: parts.grouped
  }) +
  parts.suffix

export const countUp = {
  mounted(el, binding) {
    const finalText = String(binding.value)
    const parts = parse(finalText)
    if (!parts || !canAnimate()) return

    const run = () => {
      const start = performance.now()
      const tick = (now) => {
        const t = Math.min((now - start) / DURATION, 1)
        const eased = 1 - Math.pow(1 - t, 3)
        el.textContent = t < 1 ? format(parts, parts.end * eased) : finalText
        if (t < 1) el._countUpRaf = requestAnimationFrame(tick)
      }
      el._countUpRaf = requestAnimationFrame(tick)
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        io.disconnect()
        run()
      },
      { threshold: 0.6 }
    )
    el.textContent = format(parts, 0)
    io.observe(el)
    el._countUpObserver = io
  },
  unmounted(el) {
    el._countUpObserver?.disconnect()
    cancelAnimationFrame(el._countUpRaf)
  }
}
