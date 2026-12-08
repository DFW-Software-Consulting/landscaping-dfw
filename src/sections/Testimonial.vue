<template>
  <section
    id="reviews"
    aria-labelledby="reviews-title"
    class="section relative bg-sand-100 pb-28 sm:pb-32 lg:pb-36"
  >
    <div class="container-x">
      <SectionHeading id="reviews-title" v-bind="reviewsIntro" />

      <div v-reveal class="mt-8 flex justify-center">
        <p
          class="inline-flex items-center gap-3 rounded-full bg-white px-5 py-2.5 shadow-card ring-1 ring-sand-200"
        >
          <StarRating :value="rating.value" class="text-gold-500" />
          <span class="font-display text-xl font-bold text-forest-900">{{ rating.value }}</span>
          <span class="text-sm font-medium text-ink-muted">{{ rating.label }}</span>
        </p>
      </div>

      <div class="mx-auto mt-10 max-w-5xl">
        <CardCarousel
          :items="testimonials"
          label="Customer reviews"
          grid-class="md:grid-cols-2"
          :autoplay="true"
        >
          <template #default="{ item }">
            <figure
              class="group relative flex w-full flex-col overflow-hidden rounded-3xl bg-white p-8 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-10"
            >
              <i
                class="fa-solid fa-quote-left text-5xl text-clay-300 transition-colors duration-300 group-hover:text-clay-400"
                aria-hidden="true"
              ></i>
              <blockquote
                class="relative mt-4 flex-1 font-display text-xl leading-snug text-forest-950 sm:text-2xl"
              >
                {{ item.text }}
              </blockquote>
              <figcaption class="mt-8 flex items-center gap-4 border-t border-sand-200 pt-6">
                <img
                  :src="item.image"
                  :alt="item.imageAlt"
                  width="64"
                  height="64"
                  loading="lazy"
                  class="h-16 w-16 rounded-full object-cover ring-4 ring-clay-100"
                />
                <div>
                  <p class="text-lg font-semibold text-forest-900">{{ item.name }}</p>
                  <p class="text-sm text-ink-muted">{{ item.detail }}</p>
                </div>
              </figcaption>
            </figure>
          </template>
        </CardCarousel>
      </div>

      <CtaStrip :cta="reviewsCta" />
    </div>
    <WaveDivider fill="text-forest-900" />
  </section>
</template>

<script setup>
import CardCarousel from '@/components/CardCarousel.vue'
import CtaStrip from '@/components/CtaStrip.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import StarRating from '@/components/StarRating.vue'
import WaveDivider from '@/components/WaveDivider.vue'
import { testimonials } from '@/data/testimonialData'
import { getStat, reviewsCta, reviewsIntro } from '@/data/contentData'

defineOptions({ name: 'TestimonialSection' })

const rating = getStat('rating')
</script>
