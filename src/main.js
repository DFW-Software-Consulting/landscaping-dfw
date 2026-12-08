import '@fortawesome/fontawesome-free/css/fontawesome.min.css'
import '@fortawesome/fontawesome-free/css/solid.min.css'
import '@fortawesome/fontawesome-free/css/brands.min.css'
import './assets/tailwind.css'

import { createApp } from 'vue'
import App from './App.vue'
import { reveal } from './directives/reveal'
import { countUp } from './directives/countUp'

createApp(App).directive('reveal', reveal).directive('count-up', countUp).mount('#app')
