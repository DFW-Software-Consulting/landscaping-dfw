<template>
  <Transition name="bar">
    <nav
      v-show="visible"
      aria-label="Quick actions"
      class="fixed inset-x-0 bottom-0 z-40 border-t border-sand-200 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-12px_rgb(29_42_33/0.25)] backdrop-blur md:hidden"
    >
      <div class="container-x flex gap-3 py-2.5">
        <a :href="metaData.phoneHref" class="btn-outline flex-1 !py-2.5">
          <i class="fa-solid fa-phone" aria-hidden="true"></i>
          {{ mobileBar.call }}
          <span class="sr-only">{{ metaData.phoneNumber }}</span>
        </a>
        <a href="#quote" class="btn-accent flex-1 !py-2.5">{{ mobileBar.quote }}</a>
      </div>
    </nav>
  </Transition>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { metaData } from '@/data/metaData'
import { mobileBar } from '@/data/contentData'

defineOptions({ name: 'MobileCtaBar' })

// Hidden while the quote section is on screen so it never covers the form.
const visible = ref(true)
let observer = null

onMounted(() => {
  const target = document.getElementById('quote')
  if (!target || typeof IntersectionObserver === 'undefined') return
  observer = new IntersectionObserver(([entry]) => (visible.value = !entry.isIntersecting))
  observer.observe(target)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<style scoped>
.bar-enter-active,
.bar-leave-active {
  transition:
    transform 0.3s ease-out,
    opacity 0.3s ease-out;
}
.bar-enter-from,
.bar-leave-to {
  transform: translateY(100%);
  opacity: 0;
}
</style>
