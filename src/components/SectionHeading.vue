<template>
  <div v-reveal class="mx-auto max-w-2xl" :class="align === 'center' ? 'text-center' : ''">
    <p class="eyebrow">{{ eyebrow }}</p>
    <h2 :id="id" class="section-title">
      <AccentText :text="title" :accent="accent" />
    </h2>
    <p v-if="text" class="lead mt-5">{{ text }}</p>
  </div>
</template>

<script setup>
import AccentText from './AccentText.vue'

defineOptions({ name: 'SectionHeading' })

defineProps({
  eyebrow: { type: String, required: true },
  title: { type: String, required: true },
  accent: { type: String, default: '' },
  text: { type: String, default: '' },
  id: { type: String, default: undefined },
  align: { type: String, default: 'center' }
})
</script>
