<template>
  <!-- Decorative: the adjacent text carries the score. Colour comes from the text colour class on the root. -->
  <span class="relative inline-flex" aria-hidden="true">
    <span class="flex gap-0.5 opacity-30">
      <i v-for="n in 5" :key="n" class="fa-solid fa-star"></i>
    </span>
    <span
      data-star-fill
      class="absolute inset-y-0 left-0 overflow-hidden"
      :style="{ width: `${fill}%` }"
    >
      <span class="flex w-max gap-0.5">
        <i v-for="n in 5" :key="n" class="fa-solid fa-star"></i>
      </span>
    </span>
  </span>
</template>

<script setup>
import { computed } from 'vue'

defineOptions({ name: 'StarRating' })

const props = defineProps({
  // Score such as 4.9 or "4.9"; filled in proportion to `max`.
  value: { type: [Number, String], required: true },
  max: { type: Number, default: 5 }
})

const fill = computed(() => Math.min(Math.max((parseFloat(props.value) / props.max) * 100, 0), 100))
</script>
