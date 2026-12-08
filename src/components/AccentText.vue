<template>
  <template v-if="parts[1]"
    >{{ parts[0] }}<span :class="dark ? 'accent-text-dark' : 'accent-text'">{{ parts[1] }}</span
    >{{ parts[2] }}</template
  >
  <template v-else>{{ text }}</template>
</template>

<script setup>
import { computed } from 'vue'
import { splitAccent } from '@/utils/accent'

defineOptions({ name: 'AccentText' })

const props = defineProps({
  text: { type: String, required: true },
  accent: { type: String, default: '' },
  dark: { type: Boolean, default: false }
})

const parts = computed(() => splitAccent(props.text, props.accent))
</script>
