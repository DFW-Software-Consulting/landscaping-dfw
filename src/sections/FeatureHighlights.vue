<template>
  <section aria-labelledby="banner-title" class="relative isolate overflow-hidden text-white">
    <img
      :src="banner.image"
      alt=""
      width="1920"
      height="1080"
      loading="lazy"
      class="absolute inset-0 -z-20 h-full w-full object-cover"
    />
    <div
      class="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950/95 via-forest-900/90 to-forest-800/60"
      aria-hidden="true"
    ></div>
    <div
      class="absolute -right-20 bottom-0 -z-10 h-96 w-96 rounded-full bg-[radial-gradient(closest-side,rgb(217_138_99/0.3),transparent)]"
      aria-hidden="true"
    ></div>
    <WaveDivider fill="text-white" position="top" />
    <div class="container-x py-28 sm:py-36 lg:py-44">
      <div v-reveal class="max-w-2xl">
        <p class="eyebrow !text-clay-300">{{ banner.eyebrow }}</p>
        <h2 id="banner-title" class="section-title !text-white">
          <AccentText :text="banner.title" :accent="banner.accent" dark />
        </h2>
        <ul class="mt-8 space-y-4 text-lg text-forest-50">
          <li v-for="bullet in banner.bullets" :key="bullet" class="flex gap-3">
            <i class="fa-solid fa-circle-check mt-1.5 text-forest-300" aria-hidden="true"></i>
            <span>{{ bullet }}</span>
          </li>
        </ul>
        <div class="mt-10 flex flex-wrap gap-4">
          <a :href="banner.cta.href" class="btn-accent">
            {{ banner.cta.label }}
            <i class="fa-solid fa-arrow-right text-sm" aria-hidden="true"></i>
          </a>
          <a :href="metaData.phoneHref" class="btn-ghost">
            <i class="fa-solid fa-phone text-sm" aria-hidden="true"></i>
            <span class="sr-only">{{ banner.phoneLabel }}</span>
            {{ metaData.phoneNumber }}
          </a>
        </div>
      </div>
    </div>
    <WaveDivider fill="text-sand-50" />
  </section>
</template>

<script setup>
import AccentText from '@/components/AccentText.vue'
import WaveDivider from '@/components/WaveDivider.vue'
import { banner } from '@/data/contentData'
import { metaData } from '@/data/metaData'

defineOptions({ name: 'FeatureHighlight' })
</script>
