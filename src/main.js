import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { createApp } from 'vue'
import App from './App.vue'
import './style.css'

gsap.registerPlugin(ScrollTrigger)

// Make available globally
window.gsap = gsap
window.ScrollTrigger = ScrollTrigger

const app = createApp(App)
app.mount('#app')
