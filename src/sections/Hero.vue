<template>
  <section
    aria-labelledby="hero-title"
    class="relative isolate overflow-hidden bg-gradient-to-br from-forest-950 via-forest-900 to-forest-800 text-white"
  >
    <!-- Decorative background: glows and a faint contour-line pattern -->
    <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      <div
        class="absolute -left-32 top-10 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(closest-side,rgb(217_138_99/0.35),transparent)]"
      ></div>
      <div
        class="absolute -right-24 -top-24 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(closest-side,rgb(220_199_163/0.22),transparent)]"
      ></div>
      <svg class="absolute inset-0 h-full w-full text-sand-200 opacity-[0.07]" focusable="false">
        <defs>
          <pattern id="hero-contours" width="260" height="180" patternUnits="userSpaceOnUse">
            <g fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M-10 40C50 10 110 70 170 40S250 10 280 30" />
              <path d="M-10 80C50 50 110 110 170 80S250 50 280 70" />
              <path d="M-10 120C50 90 110 150 170 120S250 90 280 110" />
              <path d="M-10 160C50 130 110 190 170 160S250 130 280 150" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-contours)" />
      </svg>
    </div>

    <div
      class="container-x grid items-center gap-14 pb-28 pt-14 lg:grid-cols-12 lg:gap-12 lg:pb-40 lg:pt-24"
    >
      <div class="lg:col-span-7">
        <p class="eyebrow !text-clay-300 motion-safe:animate-fade-up">{{ hero.eyebrow }}</p>
        <h1
          id="hero-title"
          class="text-5xl font-bold leading-[1.04] tracking-[-0.03em] !text-white motion-safe:animate-fade-up sm:text-6xl lg:text-7xl"
          style="animation-delay: 0.08s"
        >
          <AccentText :text="hero.title" :accent="hero.accent" dark />
        </h1>
        <p
          class="mt-6 max-w-xl text-lg text-forest-100 motion-safe:animate-fade-up sm:text-xl"
          style="animation-delay: 0.16s"
        >
          {{ hero.text }}
        </p>
        <div
          class="mt-9 flex flex-wrap gap-4 motion-safe:animate-fade-up"
          style="animation-delay: 0.24s"
        >
          <a :href="hero.primaryCta.href" class="btn-accent">
            {{ hero.primaryCta.label }}
            <i class="fa-solid fa-arrow-right text-sm" aria-hidden="true"></i>
          </a>
          <a :href="hero.secondaryCta.href" class="btn-ghost">{{ hero.secondaryCta.label }}</a>
        </div>

        <div
          class="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-forest-100 motion-safe:animate-fade-up"
          style="animation-delay: 0.32s"
        >
          <p class="flex items-center gap-3">
            <StarRating :value="rating.value" class="text-gold-400" />
            <span>
              <span class="font-semibold text-white">{{ rating.value }}</span> {{ ratingLabel }}
            </span>
          </p>
          <a
            :href="metaData.phoneHref"
            class="inline-flex items-center gap-2 font-semibold text-white underline decoration-clay-300 decoration-2 underline-offset-4 hover:decoration-white"
          >
            <i class="fa-solid fa-phone text-clay-300" aria-hidden="true"></i>
            <span class="sr-only">{{ hero.phoneLabel }}</span>
            {{ metaData.phoneNumber }}
          </a>
        </div>
      </div>

      <div class="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
        <div class="motion-safe:animate-fade-up" style="animation-delay: 0.2s">
          <div class="relative">
            <div
              class="absolute -inset-6 rounded-full bg-clay-500/30 blur-3xl"
              aria-hidden="true"
            ></div>
            <div
              class="absolute inset-0 translate-x-4 translate-y-4 rounded-t-[999px] rounded-b-[2rem] border-2 border-clay-300/50 sm:translate-x-6 sm:translate-y-6"
              aria-hidden="true"
            ></div>
            <img
              :src="hero.image"
              :alt="hero.imageAlt"
              width="1920"
              height="1080"
              fetchpriority="high"
              class="relative aspect-[4/5] w-full rounded-t-[999px] rounded-b-[2rem] object-cover shadow-2xl ring-1 ring-white/25"
            />
          </div>
        </div>

        <div
          class="absolute -left-2 bottom-8 motion-safe:animate-fade-up sm:-left-8"
          style="animation-delay: 0.5s"
        >
          <div class="proof-card motion-safe:animate-float">
            <span class="proof-icon bg-forest-100 text-forest-700">
              <i class="fa-solid fa-house-chimney" aria-hidden="true"></i>
            </span>
            <p>
              <span class="proof-value">{{ projects.value }}</span>
              <span class="proof-label">{{ projects.label }}</span>
            </p>
          </div>
        </div>
        <div
          class="absolute -right-2 top-10 motion-safe:animate-fade-up sm:-right-6"
          style="animation-delay: 0.65s"
        >
          <div class="proof-card motion-safe:animate-float [animation-delay:-3s]">
            <span class="proof-icon bg-gold-400/20 text-gold-500">
              <i class="fa-solid fa-star" aria-hidden="true"></i>
            </span>
            <p>
              <span class="proof-value">{{ rating.value }}</span>
              <span class="proof-label">{{ rating.label }}</span>
            </p>
          </div>
        </div>
      </div>
    </div>

    <WaveDivider fill="text-sand-50" />
  </section>
</template>

<script setup>
import AccentText from '@/components/AccentText.vue'
import StarRating from '@/components/StarRating.vue'
import WaveDivider from '@/components/WaveDivider.vue'
import { hero, getStat } from '@/data/contentData'
import { metaData } from '@/data/metaData'

defineOptions({ name: 'HeroSection' })

const rating = getStat('rating')
const projects = getStat('projects')
const ratingLabel = rating.label.toLowerCase()
</script>

<style scoped>
.proof-card {
  @apply flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-lift backdrop-blur;
}
.proof-icon {
  @apply flex h-10 w-10 shrink-0 items-center justify-center rounded-full;
}
.proof-value {
  @apply block font-display text-2xl font-bold leading-none text-forest-900;
}
.proof-label {
  @apply mt-1 block text-xs font-medium text-ink-muted;
}
</style>
