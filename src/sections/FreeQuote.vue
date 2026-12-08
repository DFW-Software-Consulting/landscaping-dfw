<template>
  <section
    id="quote"
    aria-labelledby="quote-title"
    class="section relative isolate overflow-hidden bg-gradient-to-b from-forest-900 to-forest-800 pt-28 text-white sm:pt-32 lg:pt-36"
  >
    <div
      class="pointer-events-none absolute -left-32 bottom-0 -z-10 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(217_138_99/0.25),transparent)]"
      aria-hidden="true"
    ></div>
    <div class="container-x grid items-start gap-10 lg:grid-cols-5 lg:gap-16">
      <div v-reveal class="lg:col-span-2">
        <p class="eyebrow !text-clay-300">{{ quoteForm.eyebrow }}</p>
        <h2 id="quote-title" class="section-title !text-white">
          <AccentText :text="quoteForm.title" :accent="quoteForm.accent" dark />
        </h2>
        <p class="mt-5 text-lg text-forest-100">{{ quoteForm.text }}</p>
        <p class="mt-8 font-semibold text-white">{{ quoteForm.contact.intro }}</p>
        <ul class="mt-4 space-y-3">
          <li>
            <a :href="metaData.phoneHref" class="contact-tile">
              <span class="contact-icon"><i class="fa-solid fa-phone" aria-hidden="true"></i></span>
              <span>
                <span class="contact-label">{{ quoteForm.contact.phone }}</span>
                <span class="contact-value">{{ metaData.phoneNumber }}</span>
              </span>
            </a>
          </li>
          <li>
            <a :href="`mailto:${metaData.email}`" class="contact-tile">
              <span class="contact-icon"
                ><i class="fa-solid fa-envelope" aria-hidden="true"></i
              ></span>
              <span>
                <span class="contact-label">{{ quoteForm.contact.email }}</span>
                <span class="contact-value">{{ metaData.email }}</span>
              </span>
            </a>
          </li>
          <li class="contact-tile">
            <span class="contact-icon"
              ><i class="fa-solid fa-location-dot" aria-hidden="true"></i
            ></span>
            <span>
              <span class="contact-label">{{ quoteForm.contact.address }}</span>
              <span class="contact-value">{{ metaData.address }}</span>
            </span>
          </li>
          <li class="contact-tile">
            <span class="contact-icon"><i class="fa-solid fa-clock" aria-hidden="true"></i></span>
            <span>
              <span class="contact-label">{{ quoteForm.contact.hours }}</span>
              <span class="contact-value">{{ metaData.hours }}</span>
            </span>
          </li>
        </ul>
      </div>

      <form
        v-reveal="120"
        class="rounded-2xl bg-white p-6 text-ink shadow-lift sm:p-8 lg:col-span-3"
        novalidate
        aria-labelledby="quote-title"
        @submit.prevent="submit"
      >
        <div class="grid gap-5 sm:grid-cols-2">
          <div>
            <label class="field-label" for="q-name">Name <span aria-hidden="true">*</span></label>
            <input
              id="q-name"
              v-model.trim="form.name"
              class="field"
              type="text"
              name="name"
              autocomplete="name"
              required
              :aria-invalid="!!errors.name"
              :aria-describedby="errors.name ? 'q-name-err' : undefined"
            />
            <p v-if="errors.name" id="q-name-err" class="field-error">{{ errors.name }}</p>
          </div>
          <div>
            <label class="field-label" for="q-email">Email <span aria-hidden="true">*</span></label>
            <input
              id="q-email"
              v-model.trim="form.email"
              class="field"
              type="email"
              name="email"
              autocomplete="email"
              required
              :aria-invalid="!!errors.email"
              :aria-describedby="errors.email ? 'q-email-err' : undefined"
            />
            <p v-if="errors.email" id="q-email-err" class="field-error">{{ errors.email }}</p>
          </div>
          <div>
            <label class="field-label" for="q-phone">Phone (optional)</label>
            <input
              id="q-phone"
              v-model.trim="form.phone"
              class="field"
              type="tel"
              name="phone"
              autocomplete="tel"
              :aria-invalid="!!errors.phone"
              :aria-describedby="errors.phone ? 'q-phone-err' : undefined"
            />
            <p v-if="errors.phone" id="q-phone-err" class="field-error">{{ errors.phone }}</p>
          </div>
          <div>
            <label class="field-label" for="q-service">Service</label>
            <select id="q-service" v-model="form.service" class="field" name="service">
              <option value="">Not sure yet</option>
              <option v-for="service in services" :key="service.title" :value="service.title">
                {{ service.title }}
              </option>
            </select>
          </div>
          <div class="sm:col-span-2">
            <label class="field-label" for="q-message">
              How can we help? <span aria-hidden="true">*</span>
            </label>
            <textarea
              id="q-message"
              v-model.trim="form.message"
              class="field"
              name="message"
              rows="4"
              required
              :aria-invalid="!!errors.message"
              :aria-describedby="errors.message ? 'q-message-err' : undefined"
            ></textarea>
            <p v-if="errors.message" id="q-message-err" class="field-error">{{ errors.message }}</p>
          </div>
        </div>

        <div class="mt-6 flex flex-wrap items-center gap-4">
          <button type="submit" class="btn-accent">{{ quoteForm.submitLabel }}</button>
          <p class="text-sm text-ink-muted"><span aria-hidden="true">*</span> Required</p>
        </div>

        <div role="status" aria-live="polite">
          <p
            v-if="sent"
            class="mt-5 rounded-lg border border-forest-300 bg-forest-50 p-4 font-medium text-forest-900"
          >
            <i class="fa-solid fa-circle-check mr-2 text-forest-600" aria-hidden="true"></i
            >{{ quoteForm.successMessage }}
          </p>
        </div>
      </form>
    </div>
  </section>
</template>

<script setup>
import AccentText from '@/components/AccentText.vue'
import { nextTick, reactive, ref } from 'vue'
import { metaData } from '@/data/metaData'
import { services } from '@/data/servicesData'
import { quoteForm } from '@/data/contentData'
import { isEmail, isPhone } from '@/utils/validation'

defineOptions({ name: 'QuoteSection' })

const blank = () => ({ name: '', email: '', phone: '', service: '', message: '' })
const form = reactive(blank())
const errors = reactive({})
const sent = ref(false)

const validate = () => {
  const found = {}
  if (!form.name) found.name = 'Please enter your name.'
  if (!form.email) found.email = 'Please enter your email address.'
  else if (!isEmail(form.email)) found.email = 'Enter a valid email, like name@example.com.'
  if (form.phone && !isPhone(form.phone)) found.phone = 'Enter a 10-digit phone number.'
  if (!form.message) found.message = 'Please tell us a little about your project.'
  Object.keys(errors).forEach((key) => delete errors[key])
  Object.assign(errors, found)
  return Object.keys(found)
}

const submit = async () => {
  sent.value = false
  const invalid = validate()
  if (invalid.length) {
    await nextTick()
    document.querySelector('#quote [aria-invalid="true"]')?.focus()
    return
  }
  // Demo only: nothing is sent anywhere.
  Object.assign(form, blank())
  sent.value = true
}
</script>

<style scoped>
.contact-tile {
  @apply flex items-center gap-4 rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10 transition duration-200;
}
a.contact-tile:hover {
  @apply bg-white/10 ring-white/30;
}
.contact-icon {
  @apply flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-clay-600 text-white;
}
.contact-label {
  @apply block text-xs font-semibold uppercase tracking-wider text-clay-300;
}
.contact-value {
  @apply block text-base font-semibold text-white;
}
</style>
