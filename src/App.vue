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
    gsap.to(cursorGlow.value, {
      left: e.clientX,
      top: e.clientY,
      duration: 0.4,
      ease: 'power2.out',
    })
  }
}

onMounted(async () => {
  setTimeout(() => { loading.value = false }, 2200)
  window.addEventListener('mousemove', handleMouseMove)
  await nextTick()
  setTimeout(() => { initGSAP() }, 2600)
})

onUnmounted(() => {
  window.removeEventListener('mousemove', handleMouseMove)
})

function initGSAP() {

  // ============================================================
  //  SECTION DIVIDERS — line draws from center
  // ============================================================
  gsap.utils.toArray('.section-divider').forEach(d => {
    gsap.fromTo(d,
      { scaleX: 0, opacity: 0 },
      {
        scaleX: 1, opacity: 0.25, duration: 1.4, ease: 'power4.inOut',
        scrollTrigger: { trigger: d, start: 'top 93%' }
      })
  })

  // ============================================================
  //  SECTION HEADERS — cascading title reveal
  // ============================================================
  gsap.utils.toArray('.section-header').forEach(h => {
    const tl = gsap.timeline({
      scrollTrigger: { trigger: h, start: 'top 84%' }
    })
    const label = h.querySelector('.section-label')
    const title = h.querySelector('.section-title')
    const sub = h.querySelector('.section-subtitle')
    if (label) tl.fromTo(label,
      { opacity: 0, y: 25, letterSpacing: '12px' },
      { opacity: 1, y: 0, letterSpacing: '3px', duration: 0.7, ease: 'power3.out' })
    if (title) tl.fromTo(title,
      { opacity: 0, y: 50, scale: 0.9, filter: 'blur(8px)' },
      { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: 0.8, ease: 'power3.out' }, '-=0.4')
    if (sub) tl.fromTo(sub,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' }, '-=0.35')
  })

  // ============================================================
  //  ABOUT SECTION
  // ============================================================
  const aboutCard = document.querySelector('.about-card')
  if (aboutCard) {
    gsap.fromTo(aboutCard,
      { opacity: 0, x: -90, rotateY: 12 },
      {
        opacity: 1, x: 0, rotateY: 0, duration: 1.1, ease: 'power3.out',
        scrollTrigger: { trigger: aboutCard, start: 'top 82%' }
      })
  }

  // Approach cards — 3D flip in
  gsap.utils.toArray('.approach-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 60, rotateX: -25, scale: 0.85 },
      {
        opacity: 1, y: 0, rotateX: 0, scale: 1, duration: 0.75,
        delay: i * 0.18, ease: 'back.out(1.4)',
        scrollTrigger: { trigger: card, start: 'top 87%' }
      })
  })

  // Visual card
  const visualCard = document.querySelector('.visual-card')
  if (visualCard) {
    gsap.fromTo(visualCard,
      { opacity: 0, x: 90, rotateY: -12 },
      {
        opacity: 1, x: 0, rotateY: 0, duration: 1.1, ease: 'power3.out',
        scrollTrigger: { trigger: visualCard, start: 'top 82%' }
      })
  }

  // Focus items
  gsap.utils.toArray('.focus-item').forEach((item, i) => {
    gsap.fromTo(item,
      { opacity: 0, y: 35, scale: 0.8 },
      {
        opacity: 1, y: 0, scale: 1, duration: 0.55, delay: i * 0.1,
        ease: 'back.out(1.6)',
        scrollTrigger: { trigger: item, start: 'top 88%' }
      })
  })

  // Experience pills — bounce in
  gsap.utils.toArray('.pill').forEach((pill, i) => {
    gsap.fromTo(pill,
      { opacity: 0, scale: 0, rotation: gsap.utils.random(-30, 30) },
      {
        opacity: 1, scale: 1, rotation: 0, duration: 0.5,
        delay: i * 0.07, ease: 'elastic.out(1, 0.6)',
        scrollTrigger: { trigger: pill, start: 'top 90%' }
      })
  })

  // Code block lines
  gsap.utils.toArray('.code-line').forEach((line, i) => {
    gsap.fromTo(line,
      { opacity: 0, x: -30 },
      {
        opacity: 1, x: 0, duration: 0.35, delay: i * 0.06,
        ease: 'power2.out',
        scrollTrigger: { trigger: line, start: 'top 92%' }
      })
  })

  // ============================================================
  //  SKILLS SECTION
  // ============================================================

  // Skill stats — pop bounce
  gsap.utils.toArray('.skill-stat').forEach((stat, i) => {
    gsap.fromTo(stat,
      { opacity: 0, scale: 0, rotation: -45 },
      {
        opacity: 1, scale: 1, rotation: 0, duration: 0.7,
        delay: i * 0.12, ease: 'elastic.out(1, 0.5)',
        scrollTrigger: { trigger: stat, start: 'top 87%' }
      })
  })

  // Skill categories — staggered 3D
  gsap.utils.toArray('.skill-category').forEach((cat, i) => {
    gsap.fromTo(cat,
      { opacity: 0, y: 70, rotateX: -20, transformPerspective: 600 },
      {
        opacity: 1, y: 0, rotateX: 0, duration: 0.8,
        delay: (i % 3) * 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: cat, start: 'top 86%' }
      })

    // Inner skill bars animate width
    cat.querySelectorAll('.skill-bar-fill').forEach(bar => {
      const w = bar.style.width
      gsap.set(bar, { width: '0%' })
      gsap.to(bar, {
        width: w, duration: 1.4, ease: 'power2.out',
        scrollTrigger: { trigger: bar, start: 'top 92%' }
      })
    })

    // Inner skill items fade in
    cat.querySelectorAll('.skill-item').forEach((item, j) => {
      gsap.fromTo(item,
        { opacity: 0, x: -20 },
        {
          opacity: 1, x: 0, duration: 0.4, delay: j * 0.08,
          ease: 'power2.out',
          scrollTrigger: { trigger: cat, start: 'top 82%' }
        })
    })
  })

  // Cloud chips — random scatter in
  gsap.utils.toArray('.cloud-chip').forEach((chip, i) => {
    gsap.fromTo(chip,
      { opacity: 0, scale: 0, x: gsap.utils.random(-40, 40), y: gsap.utils.random(-30, 30) },
      {
        opacity: 1, scale: 1, x: 0, y: 0, duration: 0.5,
        delay: i * 0.04, ease: 'back.out(1.7)',
        scrollTrigger: { trigger: chip, start: 'top 90%' }
      })
  })

  // ============================================================
  //  PROJECTS SECTION
  // ============================================================
  gsap.utils.toArray('.project-card').forEach((card, i) => {
    // Card entrance
    gsap.fromTo(card,
      { opacity: 0, y: 90, scale: 0.88, rotateX: -8 },
      {
        opacity: 1, y: 0, scale: 1, rotateX: 0, duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 85%' }
      })

    // Pipeline steps — domino
    card.querySelectorAll('.pipeline-step').forEach((step, j) => {
      gsap.fromTo(step,
        { opacity: 0, x: -25, scale: 0.7 },
        {
          opacity: 1, x: 0, scale: 1, duration: 0.45,
          delay: j * 0.1, ease: 'back.out(1.3)',
          scrollTrigger: { trigger: card, start: 'top 75%' }
        })
    })

    // Challenges — slide in
    card.querySelectorAll('.challenges-list li').forEach((li, j) => {
      gsap.fromTo(li,
        { opacity: 0, x: -20 },
        {
          opacity: 1, x: 0, duration: 0.35, delay: j * 0.08,
          ease: 'power2.out',
          scrollTrigger: { trigger: card, start: 'top 72%' }
        })
    })

    // Tool tags — pop
    card.querySelectorAll('.tool-tag').forEach((tag, j) => {
      gsap.fromTo(tag,
        { opacity: 0, scale: 0, rotation: gsap.utils.random(-15, 15) },
        {
          opacity: 1, scale: 1, rotation: 0, duration: 0.35,
          delay: j * 0.05, ease: 'back.out(2)',
          scrollTrigger: { trigger: card, start: 'top 68%' }
        })
    })

    // CTA arrow
    const cta = card.querySelector('.project-cta')
    if (cta) {
      gsap.fromTo(cta,
        { opacity: 0, x: -15 },
        {
          opacity: 1, x: 0, duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: { trigger: card, start: 'top 65%' }
        })
    }
  })

  // ============================================================
  //  JOURNEY SECTION
  // ============================================================
  const progressBar = document.querySelector('.timeline-progress-bar')
  if (progressBar) {
    gsap.fromTo(progressBar,
      { scaleY: 0, transformOrigin: 'top' },
      {
        scaleY: 1, duration: 2, ease: 'none',
        scrollTrigger: {
          trigger: '.timeline',
          start: 'top 70%',
          end: 'bottom 30%',
          scrub: 1.5,
        }
      })
  }

  gsap.utils.toArray('.timeline-item').forEach((item, i) => {
    const isLeft = item.classList.contains('left')

    // Card slide in from direction
    gsap.fromTo(item,
      { opacity: 0, x: isLeft ? -100 : 100, scale: 0.85, rotateY: isLeft ? 15 : -15 },
      {
        opacity: 1, x: 0, scale: 1, rotateY: 0, duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: item, start: 'top 83%' }
      })

    // Node — pop with rotation
    const node = item.querySelector('.timeline-node')
    if (node) {
      gsap.fromTo(node,
        { scale: 0, rotation: -270 },
        {
          scale: 1, rotation: 0, duration: 0.7,
          ease: 'elastic.out(1, 0.5)',
          scrollTrigger: { trigger: item, start: 'top 85%' }
        })
    }
  })

  // ============================================================
  //  CERTIFICATIONS SECTION
  // ============================================================
  gsap.utils.toArray('.cert-card').forEach((card, i) => {
    // Card — flip in
    gsap.fromTo(card,
      { opacity: 0, y: 70, rotateY: -15, transformPerspective: 800 },
      {
        opacity: 1, y: 0, rotateY: 0, duration: 0.9,
        delay: i * 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 85%' }
      })

    // Badge — elastic bounce
    const badge = card.querySelector('.cert-badge')
    if (badge) {
      gsap.fromTo(badge,
        { scale: 0, rotation: -120 },
        {
          scale: 1, rotation: 0, duration: 0.8,
          delay: i * 0.12 + 0.3, ease: 'elastic.out(1, 0.4)',
          scrollTrigger: { trigger: card, start: 'top 85%' }
        })
    }

    // Topics — scatter in
    card.querySelectorAll('.cert-topic').forEach((topic, j) => {
      gsap.fromTo(topic,
        { opacity: 0, scale: 0, y: 15 },
        {
          opacity: 1, scale: 1, y: 0, duration: 0.35,
          delay: i * 0.12 + 0.5 + j * 0.06, ease: 'back.out(2)',
          scrollTrigger: { trigger: card, start: 'top 80%' }
        })
    })

    // Footer
    const footer = card.querySelector('.cert-footer')
    if (footer) {
      gsap.fromTo(footer,
        { opacity: 0, y: 10 },
        {
          opacity: 1, y: 0, duration: 0.4,
          delay: i * 0.12 + 0.7, ease: 'power2.out',
          scrollTrigger: { trigger: card, start: 'top 80%' }
        })
    }
  })

  // ============================================================
  //  CONTACT SECTION
  // ============================================================
  const infoCard = document.querySelector('.info-card')
  if (infoCard) {
    gsap.fromTo(infoCard,
      { opacity: 0, x: -80, rotateY: 10 },
      {
        opacity: 1, x: 0, rotateY: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: infoCard, start: 'top 82%' }
      })
  }

  gsap.utils.toArray('.opportunity-item').forEach((item, i) => {
    gsap.fromTo(item,
      { opacity: 0, x: -35, scale: 0.9 },
      {
        opacity: 1, x: 0, scale: 1, duration: 0.5,
        delay: i * 0.12, ease: 'power2.out',
        scrollTrigger: { trigger: item, start: 'top 88%' }
      })
  })

  gsap.utils.toArray('.channel-item').forEach((item, i) => {
    gsap.fromTo(item,
      { opacity: 0, x: -30 },
      {
        opacity: 1, x: 0, duration: 0.45, delay: i * 0.1,
        ease: 'power2.out',
        scrollTrigger: { trigger: item, start: 'top 88%' }
      })
  })

  const scheduleBadge = document.querySelector('.schedule-badge')
  if (scheduleBadge) {
    gsap.fromTo(scheduleBadge,
      { opacity: 0, scale: 0.8, y: 20 },
      {
        opacity: 1, scale: 1, y: 0, duration: 0.6, ease: 'back.out(1.5)',
        scrollTrigger: { trigger: scheduleBadge, start: 'top 90%' }
      })
  }

  const contactForm = document.querySelector('.contact-form')
  if (contactForm) {
    gsap.fromTo(contactForm,
      { opacity: 0, x: 80, rotateY: -10 },
      {
        opacity: 1, x: 0, rotateY: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: contactForm, start: 'top 82%' }
      })

    // Form inputs stagger
    contactForm.querySelectorAll('.form-group').forEach((group, i) => {
      gsap.fromTo(group,
        { opacity: 0, y: 25, x: 15 },
        {
          opacity: 1, y: 0, x: 0, duration: 0.5,
          delay: i * 0.12, ease: 'power2.out',
          scrollTrigger: { trigger: contactForm, start: 'top 75%' }
        })
    })

    // Submit button
    const submitBtn = contactForm.querySelector('.form-submit')
    if (submitBtn) {
      gsap.fromTo(submitBtn,
        { opacity: 0, y: 20, scale: 0.9 },
        {
          opacity: 1, y: 0, scale: 1, duration: 0.6,
          ease: 'back.out(1.3)',
          scrollTrigger: { trigger: submitBtn, start: 'top 92%' }
        })
    }
  }

  // ============================================================
  //  FOOTER
  // ============================================================
  const footerEl = document.querySelector('.footer')
  if (footerEl) {
    gsap.fromTo(footerEl,
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0, duration: 0.9, ease: 'power2.out',
        scrollTrigger: { trigger: footerEl, start: 'top 92%' }
      })

    footerEl.querySelectorAll('.footer-social a, .footer-nav a').forEach((link, i) => {
      gsap.fromTo(link,
        { opacity: 0, y: 15, scale: 0.8 },
        {
          opacity: 1, y: 0, scale: 1, duration: 0.35,
          delay: i * 0.06, ease: 'back.out(1.5)',
          scrollTrigger: { trigger: footerEl, start: 'top 88%' }
        })
    })
  }

  // ============================================================
  //  MAGNETIC HOVER — buttons & cards float toward cursor
  // ============================================================
  document.querySelectorAll('.btn, .project-link, .tech-icon, .channel-icon').forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2
      gsap.to(el, { x: x * 0.3, y: y * 0.3, duration: 0.3, ease: 'power2.out' })
    })
    el.addEventListener('mouseleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' })
    })
  })

  // ============================================================
  //  TILT EFFECT — cards tilt toward cursor
  // ============================================================
  document.querySelectorAll('.project-card, .cert-card, .stat-item').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      gsap.to(card, {
        rotateY: x * 8,
        rotateX: -y * 8,
        transformPerspective: 800,
        duration: 0.4,
        ease: 'power2.out',
      })
    })
    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotateY: 0, rotateX: 0,
        duration: 0.6,
        ease: 'elastic.out(1, 0.5)',
      })
    })
  })

  // ============================================================
  //  TEXT SCRAMBLE on section labels
  // ============================================================
  gsap.utils.toArray('.section-label').forEach(label => {
    const original = label.textContent
    const chars = '!@#$%^&*()_+{}|:<>?ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

    ScrollTrigger.create({
      trigger: label,
      start: 'top 85%',
      onEnter: () => {
        let iteration = 0
        const interval = setInterval(() => {
          label.textContent = original
            .split('')
            .map((char, index) => {
              if (index < iteration) return original[index]
              return chars[Math.floor(Math.random() * chars.length)]
            })
            .join('')
          iteration += 1 / 2
          if (iteration >= original.length) {
            label.textContent = original
            clearInterval(interval)
          }
        }, 30)
      },
      once: true,
    })
  })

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
