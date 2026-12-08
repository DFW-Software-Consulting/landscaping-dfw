<template>
  <section aria-label="Why choose us" class="relative z-10">
    <div class="container-x">
      <ul class="grid gap-5 py-10 md:grid-cols-3 lg:-mt-24 lg:py-0">
        <li
          v-for="(item, index) in highlights"
          :key="item.title"
          v-reveal="index * 100"
          class="group flex items-start gap-4 rounded-2xl bg-white p-6 shadow-card transition-[opacity,translate,transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift motion-reduce:hover:translate-y-0"
        >
          <span
            class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-forest-100 text-forest-700 transition duration-300 group-hover:bg-clay-600 group-hover:text-white"
          >
            <i :class="item.icon" aria-hidden="true"></i>
          </span>
          <div>
            <h2 class="font-sans text-lg font-semibold tracking-normal">{{ item.title }}</h2>
            <p class="mt-1 text-ink-muted">{{ item.description }}</p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { highlights } from '@/data/contentData'

defineOptions({ name: 'TopFeatures' })
</script>
