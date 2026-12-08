<template>
  <div
    v-reveal
    class="relative isolate mt-14 overflow-hidden rounded-3xl p-8 sm:p-10 lg:mt-16"
    :class="
      dark
        ? 'bg-gradient-to-br from-forest-900 to-forest-800 text-white'
        : 'border border-sand-200 bg-white shadow-card'
    "
  >
    <div
      v-if="dark"
      class="absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-clay-500/30 blur-3xl"
      aria-hidden="true"
    ></div>
    <div class="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
      <div class="max-w-xl">
        <h3
          class="font-display text-2xl font-bold tracking-tight sm:text-3xl"
          :class="dark ? '!text-white' : ''"
        >
          {{ cta.title }}
        </h3>
        <p class="mt-2 text-lg" :class="dark ? 'text-forest-100' : 'text-ink-muted'">
          {{ cta.text }}
        </p>
      </div>
      <a :href="cta.action.href" class="btn-accent shrink-0">
        {{ cta.action.label }}
        <i class="fa-solid fa-arrow-right text-sm" aria-hidden="true"></i>
      </a>
    </div>
  </div>
</template>

<script setup>
defineOptions({ name: 'CtaStrip' })

defineProps({
  cta: { type: Object, required: true },
  dark: { type: Boolean, default: false }
})
</script>
