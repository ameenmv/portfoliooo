<template>
  <div id="portfolio-app">
    <!-- Preloader -->
    <div class="preloader" :class="{ hidden: !loading }">
      <div class="preloader-logo">
        <span class="pl-bracket">&lt;</span>
        <span class="pl-text">AH</span>
        <span class="pl-bracket">/&gt;</span>
      </div>
      <div class="preloader-bar">
        <div class="preloader-bar-fill"></div>
      </div>
      <div class="preloader-text">Deploying Portfolio...</div>
    </div>

    <!-- Cursor Glow -->
    <div class="cursor-glow" ref="cursorGlow"></div>

    <!-- Main Content -->
    <div :class="{ 'content-loaded': !loading }">
      <Navbar />
      <HeroSection />
      <div class="section-divider"></div>
      <AboutSection />
      <div class="section-divider"></div>
      <SkillsSection />
      <div class="section-divider"></div>
      <ProjectsSection />
      <div class="section-divider"></div>
      <JourneySection />
      <div class="section-divider"></div>
      <CertificationsSection />
      <div class="section-divider"></div>
      <ContactSection />
      <FooterSection />
      <ScrollToTop />
    </div>
  </div>
</template>

<script setup>
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { nextTick, onMounted, onUnmounted, ref } from 'vue'
import AboutSection from './components/AboutSection.vue'
import CertificationsSection from './components/CertificationsSection.vue'
import ContactSection from './components/ContactSection.vue'
import FooterSection from './components/FooterSection.vue'
import HeroSection from './components/HeroSection.vue'
import JourneySection from './components/JourneySection.vue'
import Navbar from './components/Navbar.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import ScrollToTop from './components/ScrollToTop.vue'
import SkillsSection from './components/SkillsSection.vue'

const loading = ref(true)
const cursorGlow = ref(null)

const handleMouseMove = (e) => {
  if (cursorGlow.value) {
    cursorGlow.value.style.left = e.clientX + 'px'
    cursorGlow.value.style.top = e.clientY + 'px'
  }
}

onMounted(async () => {
  // Preloader
  setTimeout(() => {
    loading.value = false
  }, 2200)

  // Cursor glow
  window.addEventListener('mousemove', handleMouseMove)

  await nextTick()

  // Wait for preloader to finish, then init GSAP
  setTimeout(() => {
    initGSAP()
  }, 2500)
})

onUnmounted(() => {
  window.removeEventListener('mousemove', handleMouseMove)
})

function initGSAP() {
  // ========== Section Dividers - scale in ==========
  gsap.utils.toArray('.section-divider').forEach((divider) => {
    gsap.fromTo(divider,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.2,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: divider,
          start: 'top 92%',
          toggleActions: 'play none none none',
        }
      }
    )
  })

  // ========== Section Headers - slide up with blur ==========
  gsap.utils.toArray('.section-header').forEach((header) => {
    const label = header.querySelector('.section-label')
    const title = header.querySelector('.section-title')
    const subtitle = header.querySelector('.section-subtitle')

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: header,
        start: 'top 85%',
        toggleActions: 'play none none none',
      }
    })

    if (label) tl.fromTo(label, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' })
    if (title) tl.fromTo(title, { opacity: 0, y: 40, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'power3.out' }, '-=0.3')
    if (subtitle) tl.fromTo(subtitle, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, '-=0.3')
  })

  // ========== About Section ==========
  const aboutCard = document.querySelector('.about-card')
  if (aboutCard) {
    gsap.fromTo(aboutCard,
      { opacity: 0, x: -80, rotateY: 10 },
      {
        opacity: 1, x: 0, rotateY: 0, duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: aboutCard, start: 'top 80%', toggleActions: 'play none none none' }
      }
    )
  }

  const approachCards = gsap.utils.toArray('.approach-card')
  if (approachCards.length) {
    gsap.fromTo(approachCards,
      { opacity: 0, y: 50, scale: 0.8 },
      {
        opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.15,
        ease: 'back.out(1.4)',
        scrollTrigger: { trigger: approachCards[0], start: 'top 85%', toggleActions: 'play none none none' }
      }
    )
  }

  const visualCard = document.querySelector('.visual-card')
  if (visualCard) {
    gsap.fromTo(visualCard,
      { opacity: 0, x: 80, rotateY: -10 },
      {
        opacity: 1, x: 0, rotateY: 0, duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: visualCard, start: 'top 80%', toggleActions: 'play none none none' }
      }
    )
  }

  // ========== Skills Section ==========
  const skillStats = gsap.utils.toArray('.skill-stat')
  if (skillStats.length) {
    gsap.fromTo(skillStats,
      { opacity: 0, y: 40, scale: 0.5 },
      {
        opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.1,
        ease: 'back.out(1.7)',
        scrollTrigger: { trigger: skillStats[0], start: 'top 85%', toggleActions: 'play none none none' }
      }
    )
  }

  const skillCategories = gsap.utils.toArray('.skill-category')
  skillCategories.forEach((cat, i) => {
    gsap.fromTo(cat,
      { opacity: 0, y: 60, rotateX: -15 },
      {
        opacity: 1, y: 0, rotateX: 0, duration: 0.7,
        delay: (i % 3) * 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: cat, start: 'top 88%', toggleActions: 'play none none none' }
      }
    )
  })

  // Skill bars animate on scroll
  gsap.utils.toArray('.skill-bar-fill').forEach((bar) => {
    const w = bar.style.width
    bar.style.width = '0%'
    gsap.to(bar, {
      width: w,
      duration: 1.5,
      ease: 'power2.out',
      scrollTrigger: { trigger: bar, start: 'top 90%', toggleActions: 'play none none none' }
    })
  })

  // Tool cloud chips
  const chips = gsap.utils.toArray('.cloud-chip')
  if (chips.length) {
    gsap.fromTo(chips,
      { opacity: 0, scale: 0, rotation: -20 },
      {
        opacity: 1, scale: 1, rotation: 0, duration: 0.4, stagger: 0.04,
        ease: 'back.out(1.5)',
        scrollTrigger: { trigger: chips[0], start: 'top 88%', toggleActions: 'play none none none' }
      }
    )
  }

  // ========== Projects Section ==========
  const projectCards = gsap.utils.toArray('.project-card')
  projectCards.forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 80, scale: 0.92 },
      {
        opacity: 1, y: 0, scale: 1, duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none none' }
      }
    )

    // Inner elements stagger
    const tools = card.querySelectorAll('.tool-tag')
    const steps = card.querySelectorAll('.pipeline-step')
    const challenges = card.querySelectorAll('.challenges-list li')

    if (steps.length) {
      gsap.fromTo(steps,
        { opacity: 0, x: -20 },
        {
          opacity: 1, x: 0, duration: 0.4, stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: { trigger: card, start: 'top 75%', toggleActions: 'play none none none' }
        }
      )
    }

    if (challenges.length) {
      gsap.fromTo(challenges,
        { opacity: 0, x: -15 },
        {
          opacity: 1, x: 0, duration: 0.3, stagger: 0.06,
          ease: 'power2.out',
          scrollTrigger: { trigger: card, start: 'top 70%', toggleActions: 'play none none none' }
        }
      )
    }

    if (tools.length) {
      gsap.fromTo(tools,
        { opacity: 0, scale: 0 },
        {
          opacity: 1, scale: 1, duration: 0.3, stagger: 0.05,
          ease: 'back.out(1.5)',
          scrollTrigger: { trigger: card, start: 'top 65%', toggleActions: 'play none none none' }
        }
      )
    }
  })

  // ========== Journey Section ==========
  const timelineItems = gsap.utils.toArray('.timeline-item')
  timelineItems.forEach((item, i) => {
    const isLeft = item.classList.contains('left')
    gsap.fromTo(item,
      { opacity: 0, x: isLeft ? -80 : 80, scale: 0.9 },
      {
        opacity: 1, x: 0, scale: 1, duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: item, start: 'top 82%', toggleActions: 'play none none none' }
      }
    )

    // Animate the node
    const node = item.querySelector('.timeline-node')
    if (node) {
      gsap.fromTo(node,
        { scale: 0, rotation: -180 },
        {
          scale: 1, rotation: 0, duration: 0.6,
          ease: 'back.out(2)',
          scrollTrigger: { trigger: item, start: 'top 85%', toggleActions: 'play none none none' }
        }
      )
    }
  })

  // ========== Certifications Section ==========
  const certCards = gsap.utils.toArray('.cert-card')
  certCards.forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 60, rotateY: -10 },
      {
        opacity: 1, y: 0, rotateY: 0, duration: 0.8,
        delay: i * 0.15,
        ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none none' }
      }
    )

    // Badge pop in
    const badge = card.querySelector('.cert-badge')
    if (badge) {
      gsap.fromTo(badge,
        { scale: 0, rotation: -90 },
        {
          scale: 1, rotation: 0, duration: 0.6,
          delay: i * 0.15 + 0.3,
          ease: 'elastic.out(1, 0.5)',
          scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none none' }
        }
      )
    }

    // Topics stagger
    const topics = card.querySelectorAll('.cert-topic')
    if (topics.length) {
      gsap.fromTo(topics,
        { opacity: 0, y: 10, scale: 0 },
        {
          opacity: 1, y: 0, scale: 1, duration: 0.3, stagger: 0.05,
          delay: i * 0.15 + 0.5,
          ease: 'back.out(1.5)',
          scrollTrigger: { trigger: card, start: 'top 80%', toggleActions: 'play none none none' }
        }
      )
    }
  })

  // ========== Contact Section ==========
  const infoCard = document.querySelector('.info-card')
  if (infoCard) {
    gsap.fromTo(infoCard,
      { opacity: 0, x: -70 },
      {
        opacity: 1, x: 0, duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: infoCard, start: 'top 80%', toggleActions: 'play none none none' }
      }
    )
  }

  const oppItems = gsap.utils.toArray('.opportunity-item')
  if (oppItems.length) {
    gsap.fromTo(oppItems,
      { opacity: 0, x: -30 },
      {
        opacity: 1, x: 0, duration: 0.5, stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: { trigger: oppItems[0], start: 'top 85%', toggleActions: 'play none none none' }
      }
    )
  }

  const channelItems = gsap.utils.toArray('.channel-item')
  if (channelItems.length) {
    gsap.fromTo(channelItems,
      { opacity: 0, x: -25 },
      {
        opacity: 1, x: 0, duration: 0.4, stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: { trigger: channelItems[0], start: 'top 85%', toggleActions: 'play none none none' }
      }
    )
  }

  const contactForm = document.querySelector('.contact-form')
  if (contactForm) {
    gsap.fromTo(contactForm,
      { opacity: 0, x: 70, rotateY: -8 },
      {
        opacity: 1, x: 0, rotateY: 0, duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: contactForm, start: 'top 80%', toggleActions: 'play none none none' }
      }
    )
  }

  // ========== Footer ==========
  const footer = document.querySelector('.footer')
  if (footer) {
    gsap.fromTo(footer,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: footer, start: 'top 90%', toggleActions: 'play none none none' }
      }
    )
  }

  // ========== Experience Pills ==========
  const pills = gsap.utils.toArray('.pill')
  if (pills.length) {
    gsap.fromTo(pills,
      { opacity: 0, x: -20, scale: 0.8 },
      {
        opacity: 1, x: 0, scale: 1, duration: 0.4, stagger: 0.08,
        ease: 'back.out(1.5)',
        scrollTrigger: { trigger: pills[0], start: 'top 88%', toggleActions: 'play none none none' }
      }
    )
  }

  ScrollTrigger.refresh()
}
</script>

<style>
#portfolio-app {
  min-height: 100vh;
  position: relative;
}

.content-loaded {
  animation: fade-in 0.8s ease forwards;
}
</style>
