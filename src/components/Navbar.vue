<template>
  <nav class="navbar" :class="{ scrolled: isScrolled, hidden: isHidden }">
    <div class="container navbar-content">
      <a href="#hero" class="navbar-logo" id="navbar-logo" @click.prevent="scrollTo('#hero')">
        <span class="logo-bracket">&lt;</span>
        <span class="logo-text">AH</span>
        <span class="logo-slash">/</span>
        <span class="logo-bracket">&gt;</span>
      </a>

      <ul class="navbar-links" :class="{ active: mobileMenuOpen }">
        <li v-for="link in navLinks" :key="link.href">
          <a :href="link.href" :id="'nav-' + link.href.replace('#', '')" class="nav-link"
            :class="{ active: activeSection === link.href.replace('#', '') }"
            @click.prevent="scrollTo(link.href); closeMobile()">
            <i :class="link.icon"></i>
            {{ link.label }}
          </a>
        </li>
      </ul>

      <button class="mobile-toggle" id="mobile-menu-toggle" @click="mobileMenuOpen = !mobileMenuOpen"
        :class="{ active: mobileMenuOpen }" aria-label="Toggle menu">
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  </nav>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const isScrolled = ref(false)
const isHidden = ref(false)
const mobileMenuOpen = ref(false)
const activeSection = ref('hero')
let lastScrollY = 0

const navLinks = [
  { href: '#hero', label: 'Home', icon: 'fas fa-home' },
  { href: '#about', label: 'About', icon: 'fas fa-user' },
  { href: '#skills', label: 'Skills', icon: 'fas fa-code' },
  { href: '#projects', label: 'Projects', icon: 'fas fa-rocket' },
  { href: '#journey', label: 'Journey', icon: 'fas fa-road' },
  { href: '#certifications', label: 'Certs', icon: 'fas fa-certificate' },
  { href: '#contact', label: 'Contact', icon: 'fas fa-envelope' },
]

const handleScroll = () => {
  const currentScrollY = window.scrollY
  isScrolled.value = currentScrollY > 50
  isHidden.value = currentScrollY > lastScrollY && currentScrollY > 300
  lastScrollY = currentScrollY

  // Update active section
  const sections = navLinks.map(l => l.href.replace('#', ''))
  for (let i = sections.length - 1; i >= 0; i--) {
    const el = document.getElementById(sections[i])
    if (el && el.offsetTop - 200 <= currentScrollY) {
      activeSection.value = sections[i]
      break
    }
  }
}

const closeMobile = () => {
  mobileMenuOpen.value = false
}

const scrollTo = (target) => {
  const el = document.querySelector(target)
  if (el) {
    const y = el.getBoundingClientRect().top + window.scrollY - 70
    window.scrollTo({ top: y, behavior: 'smooth' })
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 20px 0;
  transition: all var(--transition-normal);
  backdrop-filter: blur(0px);
}

.navbar.scrolled {
  padding: 12px 0;
  background: rgba(10, 14, 23, 0.85);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border-color);
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.3);
}

.navbar.hidden {
  transform: translateY(-100%);
}

.navbar-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.navbar-logo {
  font-family: var(--font-mono);
  font-size: 1.5rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 2px;
  transition: var(--transition-normal);
}

.logo-bracket {
  color: var(--accent-cyan);
}

.logo-text {
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.logo-slash {
  color: var(--accent-blue);
}

.navbar-logo:hover {
  transform: scale(1.05);
}

.navbar-links {
  display: flex;
  align-items: center;
  gap: 8px;
}

.nav-link {
  font-family: var(--font-primary);
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text-secondary);
  padding: 8px 16px;
  border-radius: var(--radius-full);
  transition: all var(--transition-normal);
  display: flex;
  align-items: center;
  gap: 6px;
  position: relative;
}

.nav-link i {
  font-size: 0.8rem;
}

.nav-link:hover,
.nav-link.active {
  color: var(--accent-cyan);
  background: rgba(0, 212, 255, 0.1);
}

.nav-link.active {
  box-shadow: 0 0 15px rgba(0, 212, 255, 0.15);
}

.mobile-toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  z-index: 1001;
}

.mobile-toggle span {
  display: block;
  width: 24px;
  height: 2px;
  background: var(--text-primary);
  border-radius: 2px;
  transition: var(--transition-normal);
}

.mobile-toggle.active span:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}

.mobile-toggle.active span:nth-child(2) {
  opacity: 0;
}

.mobile-toggle.active span:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}

@media (max-width: 900px) {
  .mobile-toggle {
    display: flex;
  }

  .navbar-links {
    position: fixed;
    top: 0;
    right: -100%;
    width: 280px;
    height: 100vh;
    background: rgba(10, 14, 23, 0.97);
    backdrop-filter: blur(20px);
    flex-direction: column;
    justify-content: center;
    gap: 12px;
    padding: 24px;
    transition: right var(--transition-normal);
    border-left: 1px solid var(--border-color);
  }

  .navbar-links.active {
    right: 0;
  }

  .nav-link {
    font-size: 1.05rem;
    padding: 14px 24px;
    width: 100%;
    justify-content: flex-start;
  }
}
</style>
