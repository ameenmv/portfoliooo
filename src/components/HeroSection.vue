<template>
  <section id="hero" class="hero">
    <!-- Animated Background -->
    <div class="hero-bg">
      <canvas ref="particleCanvas" class="particle-canvas"></canvas>
      <div class="grid-overlay"></div>
      <div class="glow-orb glow-1"></div>
      <div class="glow-orb glow-2"></div>
      <div class="glow-orb glow-3"></div>
      <!-- Orbiting rings -->
      <div class="orbit-ring ring-1"></div>
      <div class="orbit-ring ring-2"></div>
      <div class="orbit-ring ring-3"></div>
    </div>

    <!-- Floating Tech Icons -->
    <div class="floating-icons">
      <div class="float-icon" v-for="(icon, i) in floatingIcons" :key="i" :style="icon.style">
        <i :class="icon.class"></i>
      </div>
    </div>

    <div class="container hero-content">
      <div class="hero-text">
        <div class="hero-greeting" :class="{ show: showGreeting }">
          <span class="greeting-line"></span>
          <span class="greeting-text">
            <span class="typewriter">Hello, I'm</span>
          </span>
          <span class="greeting-line"></span>
        </div>

        <h1 class="hero-name" :class="{ show: showName }">
          <span class="name-first">
            <span v-for="(char, i) in 'Ahmed'.split('')" :key="'f' + i" class="char"
              :style="{ animationDelay: (i * 0.08) + 's' }">{{ char }}</span>
          </span>
          <span class="name-last">Hamed</span>
        </h1>

        <div class="hero-title-wrapper" :class="{ show: showTitle }">
          <div class="title-decorator">
            <span class="decorator-dot"></span>
            <span class="decorator-line"></span>
          </div>
          <h2 class="hero-title">
            <span class="title-static">Cloud & DevOps Engineer</span>
          </h2>
        </div>

        <p class="hero-tagline" :class="{ show: showTagline }">
          <span class="tagline-icon"><i class="fas fa-terminal"></i></span>
          <span class="tagline-text">Automating Modern Infrastructure &amp; Building Scalable Cloud Systems</span>
        </p>

        <div class="hero-stats" :class="{ show: showStats }">
          <div class="stat-item" v-for="(stat, i) in stats" :key="stat.label"
            :style="{ animationDelay: (i * 0.15) + 's' }">
            <span class="stat-icon"><i :class="stat.icon"></i></span>
            <div class="stat-info">
              <span class="stat-value">{{ stat.value }}</span>
              <span class="stat-label">{{ stat.label }}</span>
            </div>
            <div class="stat-glow"></div>
          </div>
        </div>

        <div class="hero-buttons" :class="{ show: showButtons }">
          <a href="https://github.com/" target="_blank" rel="noopener" class="btn btn-primary" id="hero-github-btn">
            <span class="btn-bg"></span>
            <i class="fab fa-github"></i>
            <span>GitHub</span>
          </a>
          <a href="https://linkedin.com/" target="_blank" rel="noopener" class="btn btn-secondary"
            id="hero-linkedin-btn">
            <span class="btn-bg"></span>
            <i class="fab fa-linkedin-in"></i>
            <span>LinkedIn</span>
          </a>
          <a href="#" class="btn btn-outline" id="hero-resume-btn">
            <i class="fas fa-download"></i>
            <span>Resume</span>
          </a>
          <a href="#contact" class="btn btn-ghost" id="hero-contact-btn">
            <i class="fas fa-paper-plane"></i>
            <span>Contact Me</span>
          </a>
        </div>

        <div class="hero-tech-stack" :class="{ show: showTech }">
          <span class="tech-label">Tech Stack</span>
          <div class="tech-icons">
            <div class="tech-icon" v-for="(tech, i) in techStack" :key="tech.name" :title="tech.name"
              :style="{ animationDelay: (i * 0.1) + 's' }">
              <i :class="tech.icon"></i>
              <span class="tech-tooltip">{{ tech.name }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="hero-visual" :class="{ show: showTerminal }">
        <div class="terminal-window">
          <div class="terminal-header">
            <div class="terminal-dots">
              <span class="dot red"></span>
              <span class="dot yellow"></span>
              <span class="dot green"></span>
            </div>
            <span class="terminal-title">ahmed@cloud:~</span>
            <div class="terminal-actions">
              <i class="fas fa-minus"></i>
              <i class="fas fa-square"></i>
              <i class="fas fa-times"></i>
            </div>
          </div>
          <div class="terminal-body">
            <div class="terminal-line" v-for="(line, i) in terminalLines" :key="i" :class="{ visible: line.visible }">
              <span class="prompt" v-if="line.prompt">{{ line.prompt }}</span>
              <span :class="line.class">{{ line.text }}</span>
            </div>
            <div class="terminal-cursor" v-if="showCursor">█</div>
          </div>
          <!-- Terminal glow -->
          <div class="terminal-glow"></div>
        </div>

        <!-- Status Badge -->
        <div class="status-badge" :class="{ show: showTerminal }">
          <div class="status-dot-live"></div>
          <span>All Systems Operational</span>
        </div>
      </div>
    </div>

    <div class="scroll-indicator" :class="{ show: showScroll }">
      <div class="scroll-mouse">
        <div class="scroll-wheel"></div>
      </div>
      <span>Scroll Down</span>
      <div class="scroll-arrows">
        <i class="fas fa-chevron-down arrow-1"></i>
        <i class="fas fa-chevron-down arrow-2"></i>
      </div>
    </div>
  </section>
</template>

<script setup>
import { gsap } from 'gsap'
import { nextTick, onMounted, onUnmounted, ref } from 'vue'

const particleCanvas = ref(null)
const showCursor = ref(true)
const showGreeting = ref(false)
const showName = ref(false)
const showTitle = ref(false)
const showTagline = ref(false)
const showStats = ref(false)
const showButtons = ref(false)
const showTech = ref(false)
const showTerminal = ref(false)
const showScroll = ref(false)
let animationFrame = null

const stats = [
  { value: 'AWS', label: 'Cloud Platform', icon: 'fab fa-aws' },
  { value: 'K8s', label: 'Orchestration', icon: 'fas fa-dharmachakra' },
  { value: 'CI/CD', label: 'Pipelines', icon: 'fas fa-infinity' },
  { value: 'IaC', label: 'Terraform', icon: 'fas fa-cubes' },
]

const techStack = [
  { name: 'AWS', icon: 'fab fa-aws' },
  { name: 'Docker', icon: 'fab fa-docker' },
  { name: 'Kubernetes', icon: 'fas fa-dharmachakra' },
  { name: 'Linux', icon: 'fab fa-linux' },
  { name: 'Python', icon: 'fab fa-python' },
  { name: 'GitHub', icon: 'fab fa-github' },
  { name: 'Jenkins', icon: 'fab fa-jenkins' },
  { name: 'Terraform', icon: 'fas fa-cubes' },
]

const floatingIcons = [
  { class: 'fab fa-docker', style: 'top: 12%; left: 5%; animation-delay: 0s; animation-duration: 6s;' },
  { class: 'fab fa-aws', style: 'top: 22%; right: 8%; animation-delay: 1s; animation-duration: 7s;' },
  { class: 'fab fa-linux', style: 'top: 55%; left: 2%; animation-delay: 2s; animation-duration: 8s;' },
  { class: 'fas fa-dharmachakra', style: 'top: 68%; right: 4%; animation-delay: 0.5s; animation-duration: 5s;' },
  { class: 'fab fa-python', style: 'top: 38%; left: 7%; animation-delay: 1.5s; animation-duration: 6.5s;' },
  { class: 'fas fa-server', style: 'top: 82%; left: 10%; animation-delay: 3s; animation-duration: 7.5s;' },
  { class: 'fas fa-database', style: 'top: 45%; right: 3%; animation-delay: 2.5s; animation-duration: 9s;' },
  { class: 'fas fa-code-branch', style: 'top: 78%; right: 9%; animation-delay: 1.2s; animation-duration: 5.5s;' },
]

const terminalLines = ref([
  { prompt: '~/cloud $ ', text: 'whoami', class: 'cmd', visible: false },
  { prompt: '', text: 'Ahmed Hamed — Cloud & DevOps Engineer', class: 'output', visible: false },
  { prompt: '', text: '', class: '', visible: false },
  { prompt: '~/cloud $ ', text: 'cat skills.yml', class: 'cmd', visible: false },
  { prompt: '', text: 'cloud:     AWS (EC2, VPC, IAM, S3)', class: 'output yaml', visible: false },
  { prompt: '', text: 'containers: Docker, Kubernetes', class: 'output yaml', visible: false },
  { prompt: '', text: 'iac:       Terraform', class: 'output yaml', visible: false },
  { prompt: '', text: 'cicd:      Jenkins, GitHub Actions', class: 'output yaml', visible: false },
  { prompt: '', text: 'monitor:   Prometheus, Grafana', class: 'output yaml', visible: false },
  { prompt: '', text: '', class: '', visible: false },
  { prompt: '~/cloud $ ', text: 'kubectl get pods --all-namespaces', class: 'cmd', visible: false },
  { prompt: '', text: 'NAMESPACE    STATUS    READY   AGE', class: 'output table-header', visible: false },
  { prompt: '', text: 'default      Running   3/3     24h  ✓', class: 'output success', visible: false },
  { prompt: '', text: 'monitoring   Running   2/2     24h  ✓', class: 'output success', visible: false },
  { prompt: '', text: '', class: '', visible: false },
  { prompt: '~/cloud $ ', text: 'echo "Ready to deploy! 🚀"', class: 'cmd', visible: false },
  { prompt: '', text: 'Ready to deploy! 🚀', class: 'output success bold', visible: false },
])

onMounted(async () => {
  await nextTick()

  // ========== GSAP Hero Timeline ==========
  const tl = gsap.timeline({ delay: 0.3 })

  // Greeting
  tl.to({}, {
    duration: 0.01,
    onComplete: () => { showGreeting.value = true }
  })

    // Name
    .to({}, {
      duration: 0.01,
      onComplete: () => { showName.value = true }
    }, '+=0.3')

    // Hero Name chars - GSAP stagger
    .fromTo('.name-first .char',
      { opacity: 0, y: 60, rotateX: -90 },
      { opacity: 1, y: 0, rotateX: 0, duration: 0.6, stagger: 0.06, ease: 'back.out(1.7)' },
      '-=0.2'
    )

    // Last name
    .fromTo('.name-last',
      { opacity: 0, y: 40, scale: 0.8 },
      { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'elastic.out(1, 0.5)' },
      '-=0.3'
    )

    // Title
    .to({}, {
      duration: 0.01,
      onComplete: () => { showTitle.value = true }
    }, '-=0.3')

    .fromTo('.decorator-dot',
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(2)' },
      '-=0.1'
    )

    // Tagline
    .to({}, {
      duration: 0.01,
      onComplete: () => { showTagline.value = true }
    }, '+=0.1')

    // Stats - stagger
    .to({}, {
      duration: 0.01,
      onComplete: () => { showStats.value = true }
    }, '+=0.2')

    .fromTo('.stat-item',
      { opacity: 0, y: 30, scale: 0.8 },
      { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.1, ease: 'back.out(1.5)' },
      '-=0.1'
    )

    // Buttons
    .to({}, {
      duration: 0.01,
      onComplete: () => { showButtons.value = true }
    }, '+=0.1')

    .fromTo('.btn',
      { opacity: 0, y: 20, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 0.4, stagger: 0.08, ease: 'power2.out' },
      '-=0.2'
    )

    // Tech stack
    .to({}, {
      duration: 0.01,
      onComplete: () => { showTech.value = true }
    }, '+=0.1')

    .fromTo('.tech-icon',
      { opacity: 0, scale: 0, rotation: -180 },
      { opacity: 1, scale: 1, rotation: 0, duration: 0.4, stagger: 0.06, ease: 'back.out(1.7)' },
      '-=0.2'
    )

    // Terminal
    .to({}, {
      duration: 0.01,
      onComplete: () => { showTerminal.value = true }
    }, 0.5) // starts at 0.5s absolute

    .fromTo('.terminal-window',
      { opacity: 0, x: 60, rotateY: -15 },
      { opacity: 1, x: 0, rotateY: 0, duration: 1, ease: 'power3.out' },
      0.6
    )

    // Scroll indicator
    .to({}, {
      duration: 0.01,
      onComplete: () => { showScroll.value = true }
    }, '+=0.3')

  // Terminal animation with typing feel
  let delay = 1500
  terminalLines.value.forEach((line, i) => {
    setTimeout(() => {
      line.visible = true
    }, delay)
    delay += line.prompt ? 500 : 200
  })

  // ========== ScrollTrigger Parallax ==========

  // Hero content fades out as user scrolls
  gsap.to('.hero-content', {
    y: -80,
    opacity: 0,
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1.5,
    }
  })

  // Glow orbs parallax
  gsap.to('.glow-1', {
    y: -120,
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 2,
    }
  })

  gsap.to('.glow-2', {
    y: -80,
    x: 50,
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 3,
    }
  })

  gsap.to('.glow-3', {
    y: -60,
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 2.5,
    }
  })

  // Floating icons parallax
  gsap.utils.toArray('.float-icon').forEach((icon, i) => {
    gsap.to(icon, {
      y: -(50 + i * 20),
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1 + i * 0.3,
      }
    })
  })

  // Scroll indicator hides on scroll
  gsap.to('.scroll-indicator', {
    opacity: 0,
    y: 30,
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: '20% top',
      scrub: 1,
    }
  })

  // Particle canvas
  initParticles()
})

onUnmounted(() => {
  if (animationFrame) cancelAnimationFrame(animationFrame)
})

function initParticles() {
  const canvas = particleCanvas.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  let mouseX = 0, mouseY = 0

  const resize = () => {
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
  }
  resize()
  window.addEventListener('resize', resize)

  // Track mouse for interactive particles
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX
    mouseY = e.clientY
  })

  const particles = []
  const count = Math.min(50, Math.floor(window.innerWidth / 25))

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      size: Math.random() * 2.5 + 0.5,
      opacity: Math.random() * 0.5 + 0.1,
      color: Math.random() > 0.5 ? '0, 212, 255' : '59, 130, 246',
    })
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    particles.forEach((p, i) => {
      // Mouse interaction - particles move away from cursor
      const dx = mouseX - p.x
      const dy = mouseY - p.y
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist < 120) {
        const force = (120 - dist) / 120
        p.vx -= (dx / dist) * force * 0.3
        p.vy -= (dy / dist) * force * 0.3
      }

      // Dampen velocity
      p.vx *= 0.99
      p.vy *= 0.99

      p.x += p.vx
      p.y += p.vy

      if (p.x < 0 || p.x > canvas.width) p.vx *= -1
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1

      // Draw particle with glow
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(${p.color}, ${p.opacity})`
      ctx.fill()

      // Subtle glow
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(${p.color}, ${p.opacity * 0.1})`
      ctx.fill()

      // Draw connections
      for (let j = i + 1; j < particles.length; j++) {
        const dx2 = particles[j].x - p.x
        const dy2 = particles[j].y - p.y
        const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2)
        if (dist2 < 140) {
          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(particles[j].x, particles[j].y)
          ctx.strokeStyle = `rgba(${p.color}, ${0.06 * (1 - dist2 / 140)})`
          ctx.lineWidth = 0.5
          ctx.stroke()
        }
      }
    })

    animationFrame = requestAnimationFrame(animate)
  }

  animate()
}
</script>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding-top: 80px;
  overflow: hidden;
}

/* === Background === */
.hero-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.particle-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.grid-overlay {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(0, 212, 255, 0.025) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 212, 255, 0.025) 1px, transparent 1px);
  background-size: 50px 50px;
  mask-image: radial-gradient(ellipse at center, rgba(0, 0, 0, 0.5), transparent 75%);
  animation: fade-in 2s ease;
}

.glow-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.35;
}

.glow-1 {
  width: 600px;
  height: 600px;
  background: rgba(0, 212, 255, 0.12);
  top: -15%;
  left: -15%;
  animation: float 8s ease-in-out infinite, morph 12s ease-in-out infinite;
}

.glow-2 {
  width: 500px;
  height: 500px;
  background: rgba(59, 130, 246, 0.1);
  bottom: -10%;
  right: -10%;
  animation: float 10s ease-in-out infinite reverse, morph 15s ease-in-out infinite reverse;
}

.glow-3 {
  width: 350px;
  height: 350px;
  background: rgba(139, 92, 246, 0.08);
  top: 35%;
  right: 15%;
  animation: float 12s ease-in-out infinite, morph 18s ease-in-out infinite;
}

/* Orbit rings */
.orbit-ring {
  position: absolute;
  border: 1px solid rgba(0, 212, 255, 0.04);
  border-radius: 50%;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.ring-1 {
  width: 500px;
  height: 500px;
  animation: spin-slow 40s linear infinite;
}

.ring-2 {
  width: 700px;
  height: 700px;
  animation: spin-slow 60s linear infinite reverse;
  border-style: dashed;
}

.ring-3 {
  width: 900px;
  height: 900px;
  animation: spin-slow 80s linear infinite;
}

/* === Floating Icons === */
.floating-icons {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
}

.float-icon {
  position: absolute;
  font-size: 1.3rem;
  color: rgba(0, 212, 255, 0.1);
  animation: float 6s ease-in-out infinite;
  transition: color 0.3s;
}

/* === Content === */
.hero-content {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 60px;
  align-items: center;
}

/* === Staggered reveal === */
.hero-greeting,
.hero-name,
.hero-title-wrapper,
.hero-tagline,
.hero-stats,
.hero-buttons,
.hero-tech-stack,
.hero-visual {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.8s cubic-bezier(0.25, 0.8, 0.25, 1), transform 0.8s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.hero-greeting.show,
.hero-name.show,
.hero-title-wrapper.show,
.hero-tagline.show,
.hero-stats.show,
.hero-buttons.show,
.hero-tech-stack.show {
  opacity: 1;
  transform: translateY(0);
}

.hero-visual {
  transform: translateX(40px);
}

.hero-visual.show {
  opacity: 1;
  transform: translateX(0);
}

/* === Text === */
.hero-greeting {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.greeting-line {
  width: 40px;
  height: 2px;
  background: var(--gradient-cyan-blue);
  border-radius: 1px;
}

.greeting-text {
  font-family: var(--font-mono);
  font-size: 1rem;
  color: var(--accent-cyan);
  letter-spacing: 2px;
  animation: text-glow 3s ease-in-out infinite;
}

.hero-name {
  font-family: var(--font-primary);
  font-size: clamp(3rem, 6vw, 5rem);
  font-weight: 900;
  line-height: 1.1;
  margin-bottom: 16px;
}

.char {
  display: inline-block;
  opacity: 0;
  transform: translateY(20px);
  animation: slide-up-bounce 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

.name-first {
  display: block;
  color: var(--text-primary);
}

.name-last {
  display: block;
  background: var(--gradient-primary);
  background-size: 200% 200%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: gradient-shift 4s ease-in-out infinite;
}

.hero-title-wrapper {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}

.title-decorator {
  display: flex;
  align-items: center;
  gap: 8px;
}

.decorator-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--accent-green);
  box-shadow: 0 0 10px var(--accent-green);
  animation: pulse-glow 2s ease-in-out infinite;
  position: relative;
}

.decorator-dot::after {
  content: '';
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 1px solid rgba(16, 185, 129, 0.3);
  animation: ripple 2s ease-in-out infinite;
}

.decorator-line {
  width: 30px;
  height: 2px;
  background: linear-gradient(90deg, var(--accent-green), transparent);
}

.hero-title {
  font-family: var(--font-primary);
  font-size: clamp(1.1rem, 2vw, 1.4rem);
  font-weight: 600;
  color: var(--text-secondary);
}

.hero-tagline {
  font-size: 1.05rem;
  color: var(--text-muted);
  max-width: 520px;
  line-height: 1.8;
  margin-bottom: 28px;
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.tagline-icon {
  color: var(--accent-cyan);
  font-size: 0.9rem;
  margin-top: 5px;
  animation: float 3s ease-in-out infinite;
}

/* === Stats === */
.hero-stats {
  display: flex;
  gap: 16px;
  margin-bottom: 32px;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 18px;
  background: var(--bg-glass);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  transition: all var(--transition-normal);
  position: relative;
  overflow: hidden;
  animation: border-glow-pulse 3s ease-in-out infinite;
}

.stat-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle, rgba(0, 212, 255, 0.08), transparent);
  transform: translate(-50%, -50%) scale(0);
  transition: transform 0.5s ease;
  border-radius: inherit;
}

.stat-item:hover .stat-glow {
  transform: translate(-50%, -50%) scale(2);
}

.stat-item:hover {
  border-color: var(--border-glow);
  transform: translateY(-4px) scale(1.02);
  box-shadow: var(--shadow-cyan);
}

.stat-icon {
  color: var(--accent-cyan);
  font-size: 1.3rem;
}

.stat-value {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--text-primary);
}

.stat-label {
  display: block;
  font-size: 0.65rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 1px;
}

/* === Buttons === */
.hero-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 36px;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  border-radius: var(--radius-full);
  font-family: var(--font-primary);
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-normal);
  border: none;
  text-decoration: none;
  position: relative;
  overflow: hidden;
}

.btn-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
  transform: translateX(-100%);
  transition: transform 0.6s;
}

.btn:hover .btn-bg {
  transform: translateX(100%);
}

.btn-primary {
  background: var(--gradient-cyan-blue);
  color: #fff;
  box-shadow: 0 4px 15px rgba(0, 212, 255, 0.3);
}

.btn-primary:hover {
  transform: translateY(-3px) scale(1.03);
  box-shadow: 0 8px 30px rgba(0, 212, 255, 0.45);
}

.btn-secondary {
  background: var(--gradient-blue-purple);
  color: #fff;
  box-shadow: 0 4px 15px rgba(59, 130, 246, 0.3);
}

.btn-secondary:hover {
  transform: translateY(-3px) scale(1.03);
  box-shadow: 0 8px 30px rgba(59, 130, 246, 0.45);
}

.btn-outline {
  background: transparent;
  color: var(--accent-cyan);
  border: 1.5px solid var(--accent-cyan);
}

.btn-outline:hover {
  background: rgba(0, 212, 255, 0.1);
  transform: translateY(-3px);
  box-shadow: var(--shadow-cyan);
}

.btn-ghost {
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-secondary);
  border: 1px solid var(--border-color);
}

.btn-ghost:hover {
  color: var(--accent-cyan);
  border-color: var(--border-glow);
  transform: translateY(-3px);
}

/* === Tech Stack === */
.hero-tech-stack {
  display: flex;
  align-items: center;
  gap: 16px;
}

.tech-label {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 2px;
  white-space: nowrap;
}

.tech-icons {
  display: flex;
  gap: 8px;
}

.tech-icon {
  width: 42px;
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-glass);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  font-size: 1.1rem;
  transition: all var(--transition-spring);
  position: relative;
  animation: scale-in 0.5s ease forwards;
  opacity: 0;
}

.tech-icon:hover {
  color: var(--accent-cyan);
  border-color: var(--accent-cyan);
  transform: translateY(-6px) scale(1.15) rotate(5deg);
  box-shadow: 0 8px 20px rgba(0, 212, 255, 0.3);
  background: rgba(0, 212, 255, 0.1);
}

.tech-tooltip {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%) scale(0.8);
  padding: 4px 10px;
  background: var(--bg-card);
  border: 1px solid var(--border-glow);
  border-radius: var(--radius-sm);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--accent-cyan);
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: all 0.25s ease;
}

.tech-icon:hover .tech-tooltip {
  opacity: 1;
  transform: translateX(-50%) scale(1);
}

/* === Terminal === */
.terminal-window {
  background: rgba(10, 14, 23, 0.95);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-lg), 0 0 60px rgba(0, 212, 255, 0.08);
  backdrop-filter: blur(10px);
  position: relative;
  transition: all 0.5s ease;
}

.terminal-window:hover {
  box-shadow: var(--shadow-lg), 0 0 80px rgba(0, 212, 255, 0.12);
  border-color: rgba(0, 212, 255, 0.15);
}

.terminal-glow {
  position: absolute;
  bottom: -50%;
  left: 10%;
  width: 80%;
  height: 100%;
  background: radial-gradient(ellipse, rgba(0, 212, 255, 0.06), transparent 70%);
  pointer-events: none;
}

.terminal-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  background: rgba(0, 0, 0, 0.4);
  border-bottom: 1px solid var(--border-color);
}

.terminal-dots {
  display: flex;
  gap: 8px;
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  transition: all 0.3s;
}

.dot.red {
  background: #ef4444;
}

.dot.yellow {
  background: #f59e0b;
}

.dot.green {
  background: #10b981;
}

.dot:hover {
  transform: scale(1.3);
}

.terminal-title {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--text-muted);
  flex: 1;
  text-align: center;
}

.terminal-actions {
  display: flex;
  gap: 10px;
  color: var(--text-muted);
  font-size: 0.7rem;
}

.terminal-body {
  padding: 20px;
  font-family: var(--font-mono);
  font-size: 0.82rem;
  line-height: 1.9;
  min-height: 350px;
}

.terminal-line {
  opacity: 0;
  transform: translateX(-10px);
  transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.terminal-line.visible {
  opacity: 1;
  transform: translateX(0);
}

.prompt {
  color: var(--accent-green);
}

.cmd {
  color: var(--text-primary);
}

.output {
  color: var(--text-secondary);
  padding-left: 20px;
}

.output.yaml {
  color: var(--accent-orange);
}

.output.success {
  color: var(--accent-green);
}

.output.bold {
  font-weight: 700;
}

.output.table-header {
  color: var(--text-muted);
  font-size: 0.75rem;
  letter-spacing: 1px;
}

.terminal-cursor {
  color: var(--accent-cyan);
  animation: blink-caret 1s step-end infinite;
  display: inline;
}

/* Status Badge */
.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: rgba(16, 185, 129, 0.08);
  border: 1px solid rgba(16, 185, 129, 0.2);
  border-radius: var(--radius-full);
  margin-top: 16px;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--accent-green);
  opacity: 0;
  transform: translateY(10px);
  transition: all 0.6s ease 1.5s;
}

.status-badge.show {
  opacity: 1;
  transform: translateY(0);
}

.status-dot-live {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent-green);
  box-shadow: 0 0 8px var(--accent-green);
  animation: pulse-glow 2s ease-in-out infinite;
}

/* === Scroll === */
.scroll-indicator {
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  opacity: 0;
  transition: opacity 0.8s ease;
}

.scroll-indicator.show {
  opacity: 1;
}

.scroll-indicator span {
  font-size: 0.68rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 3px;
  font-family: var(--font-mono);
}

.scroll-mouse {
  width: 22px;
  height: 36px;
  border: 2px solid rgba(148, 163, 184, 0.3);
  border-radius: 12px;
  position: relative;
}

.scroll-wheel {
  width: 3px;
  height: 8px;
  background: var(--accent-cyan);
  border-radius: 2px;
  position: absolute;
  top: 6px;
  left: 50%;
  transform: translateX(-50%);
  animation: float 1.5s ease-in-out infinite;
}

.scroll-arrows {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.scroll-arrows i {
  font-size: 0.6rem;
  color: var(--accent-cyan);
  opacity: 0.5;
}

.arrow-1 {
  animation: float 1.5s ease-in-out infinite;
}

.arrow-2 {
  animation: float 1.5s ease-in-out 0.3s infinite;
}

/* === Responsive === */
@media (max-width: 900px) {
  .hero-content {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 40px;
  }

  .hero-greeting {
    justify-content: center;
  }

  .hero-tagline {
    justify-content: center;
    text-align: center;
    margin-left: auto;
    margin-right: auto;
  }

  .hero-stats {
    flex-wrap: wrap;
    justify-content: center;
  }

  .hero-buttons {
    justify-content: center;
  }

  .hero-tech-stack {
    justify-content: center;
    flex-wrap: wrap;
  }

  .hero-visual {
    order: -1;
    max-width: 500px;
    margin: 0 auto;
  }

  .floating-icons,
  .orbit-ring {
    display: none;
  }
}

@media (max-width: 480px) {
  .hero-stats {
    gap: 8px;
  }

  .stat-item {
    padding: 8px 12px;
  }

  .hero-buttons {
    gap: 8px;
  }

  .btn {
    padding: 10px 18px;
    font-size: 0.85rem;
  }
}
</style>
