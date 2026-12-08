<template>
  <svg
    class="pointer-events-none absolute inset-x-0 block h-10 w-full sm:h-14 lg:h-20"
    :class="[position === 'top' ? 'top-0 rotate-180' : 'bottom-0', fill]"
    viewBox="0 0 1440 80"
    preserveAspectRatio="none"
    aria-hidden="true"
    focusable="false"
  >
    <path
      fill="currentColor"
      d="M0 80V48C180 8 360 0 560 20s400 56 560 36c120-15 220-30 320-14v38H0Z"
    />
  </svg>
</template>

<script setup>
// Soft hill shape that sits on the edge of a dark section. `fill` is a text-color class
// matching the colour of the neighbouring light section.
defineOptions({ name: 'WaveDivider' })

defineProps({
  fill: { type: String, default: 'text-sand-50' },
  position: { type: String, default: 'bottom' }
})
</script>
