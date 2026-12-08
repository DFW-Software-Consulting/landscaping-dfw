<template>
  <section id="about" aria-labelledby="about-title" class="section">
    <div class="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
      <div v-reveal class="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
        <div
          class="absolute -bottom-4 -left-4 hidden h-full w-full rounded-3xl bg-clay-100 sm:block"
          aria-hidden="true"
        ></div>
        <div class="group relative overflow-hidden rounded-3xl shadow-lift">
          <img
            :src="about.image"
            :alt="about.imageAlt"
            width="500"
            height="1000"
            loading="lazy"
            class="aspect-[4/5] w-full object-cover object-top transition duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>
      </div>
      <div v-reveal class="lg:col-span-7">
        <p class="eyebrow">{{ about.eyebrow }}</p>
        <h2 id="about-title" class="section-title">
          <AccentText :text="about.title" :accent="about.accent" />
        </h2>
        <p v-for="paragraph in about.paragraphs" :key="paragraph" class="lead mt-5">
          {{ paragraph }}
        </p>

        <dl class="mt-8 grid grid-cols-3 gap-4 border-y border-sand-200 py-6">
          <div
            v-for="stat in about.stats"
            :key="stat.label"
            class="flex flex-col-reverse justify-end"
          >
            <dt class="text-sm text-ink-muted">{{ stat.label }}</dt>
            <dd class="font-display text-[1.625rem] font-bold text-forest-700 sm:text-5xl">
              <span class="sr-only">{{ stat.value }}</span>
              <span v-count-up="stat.value" aria-hidden="true">{{ stat.value }}</span>
            </dd>
          </div>
        </dl>

        <ul class="mt-8 grid gap-6 sm:grid-cols-2">
          <li
            v-for="(point, index) in about.points"
            :key="point.title"
            v-reveal="index * 100"
            class="flex gap-4"
          >
            <span
              class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-clay-100 text-xl text-clay-700"
            >
              <i :class="point.icon" aria-hidden="true"></i>
            </span>
            <div>
              <h3 class="font-sans text-lg font-semibold tracking-normal">{{ point.title }}</h3>
              <p class="mt-1 text-ink-muted">{{ point.description }}</p>
            </div>
          </li>
        </ul>

        <a :href="about.cta.href" class="btn-accent mt-10">
          {{ about.cta.label }}
          <i class="fa-solid fa-arrow-right text-sm" aria-hidden="true"></i>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import AccentText from '@/components/AccentText.vue'
import { about } from '@/data/contentData'

defineOptions({ name: 'AboutSection' })
</script>
