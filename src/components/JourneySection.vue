<template>
   <section id="journey" class="journey-section">
      <div class="container">
         <div class="section-header">
            <div class="section-label">Career Evolution</div>
            <h2 class="section-title">DevOps Engineering Journey</h2>
            <p class="section-subtitle">A visual roadmap from networking fundamentals to cloud-native infrastructure.
            </p>
         </div>

         <div class="timeline">
            <div class="timeline-track">
               <div class="timeline-progress" :style="{ height: progressHeight }"></div>
            </div>

            <div class="timeline-item"
               :class="[idx % 2 === 0 ? 'left' : 'right', { visible: visibleItems.includes(idx) }]"
               v-for="(step, idx) in journey" :key="step.title" :ref="el => setItemRef(el, idx)">
               <div class="timeline-node" :style="{ background: step.gradient }">
                  <i :class="step.icon"></i>
                  <div class="node-ring" :style="{ borderColor: step.color }"></div>
                  <div class="node-pulse" :style="{ background: step.color }"></div>
               </div>

               <div class="timeline-card">
                  <div class="card-accent-line" :style="{ background: step.gradient }"></div>
                  <div class="card-glow" :style="{ '--card-color': step.color }"></div>
                  <div class="timeline-phase" :style="{ color: step.color }">
                     <span class="phase-dot" :style="{ background: step.color }"></span>
                     {{ step.phase }}
                  </div>
                  <h3 class="timeline-title">{{ step.title }}</h3>
                  <p class="timeline-description">{{ step.description }}</p>
                  <div class="timeline-skills">
                     <span class="timeline-skill" v-for="skill in step.skills" :key="skill"
                        :style="{ '--skill-color': step.color }">
                        {{ skill }}
                     </span>
                  </div>
                  <div class="card-arrow" :class="idx % 2 === 0 ? 'arrow-right' : 'arrow-left'"></div>
               </div>
            </div>
         </div>
      </div>
   </section>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const progressHeight = ref('0%')
const visibleItems = ref([])
const itemRefs = ref([])

const setItemRef = (el, idx) => {
   if (el) itemRefs.value[idx] = el
}

const journey = [
   {
      phase: 'PHASE 01',
      title: 'Networking',
      description: 'Started with enterprise networking fundamentals. Mastered routing, switching, TCP/IP protocols, and network design through CCNA & CCNP studies.',
      icon: 'fas fa-network-wired',
      gradient: 'linear-gradient(135deg, #00d4ff, #3b82f6)',
      color: '#00d4ff',
      skills: ['CCNA', 'CCNP', 'TCP/IP', 'Routing & Switching'],
   },
   {
      phase: 'PHASE 02',
      title: 'System Administration',
      description: 'Expanded into Windows and Linux server administration. Managed enterprise environments, Active Directory, and server infrastructure.',
      icon: 'fas fa-server',
      gradient: 'linear-gradient(135deg, #3b82f6, #6366f1)',
      color: '#3b82f6',
      skills: ['MCSA', 'Windows Server', 'Linux', 'Active Directory'],
   },
   {
      phase: 'PHASE 03',
      title: 'Cloud Computing',
      description: 'Transitioned to cloud platforms with AWS. Designed and deployed scalable cloud architectures with VPC, EC2, S3, and IAM.',
      icon: 'fas fa-cloud',
      gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
      color: '#8b5cf6',
      skills: ['AWS', 'EC2', 'VPC', 'IAM', 'S3'],
   },
   {
      phase: 'PHASE 04',
      title: 'DevOps Engineering',
      description: 'Embraced DevOps culture and practices. Built CI/CD pipelines, automated workflows, and implemented infrastructure as code.',
      icon: 'fas fa-infinity',
      gradient: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
      color: '#ec4899',
      skills: ['CI/CD', 'Jenkins', 'GitHub Actions', 'Automation'],
   },
   {
      phase: 'PHASE 05',
      title: 'Containers & Kubernetes',
      description: 'Containerized applications with Docker and orchestrated deployments with Kubernetes for production-grade scalability.',
      icon: 'fab fa-docker',
      gradient: 'linear-gradient(135deg, #ec4899, #f59e0b)',
      color: '#f59e0b',
      skills: ['Docker', 'Docker Compose', 'Kubernetes', 'Helm'],
   },
   {
      phase: 'PHASE 06',
      title: 'Automation & CI/CD',
      description: 'Advanced pipeline automation, infrastructure as code with Terraform, and monitoring solutions with Prometheus and Grafana.',
      icon: 'fas fa-robot',
      gradient: 'linear-gradient(135deg, #f59e0b, #10b981)',
      color: '#10b981',
      skills: ['Terraform', 'Ansible', 'Prometheus', 'Grafana'],
   },
   {
      phase: 'PHASE 07',
      title: 'Production Infrastructure',
      description: 'Building and maintaining production-grade infrastructure. Focused on reliability, scalability, security, and performance optimization.',
      icon: 'fas fa-rocket',
      gradient: 'linear-gradient(135deg, #10b981, #00d4ff)',
      color: '#00d4ff',
      skills: ['Production Systems', 'Scaling', 'Security', 'Monitoring'],
   },
]

const handleScroll = () => {
   const section = document.getElementById('journey')
   if (!section) return
   const rect = section.getBoundingClientRect()
   const sectionHeight = section.offsetHeight
   const windowHeight = window.innerHeight
   const scrolledInSection = windowHeight - rect.top
   const progress = Math.max(0, Math.min(100, (scrolledInSection / sectionHeight) * 100))
   progressHeight.value = progress + '%'
}

onMounted(() => {
   window.addEventListener('scroll', handleScroll, { passive: true })

   const observer = new IntersectionObserver(
      (entries) => {
         entries.forEach((entry) => {
            if (entry.isIntersecting) {
               const idx = parseInt(entry.target.dataset.idx)
               if (!isNaN(idx) && !visibleItems.value.includes(idx)) {
                  visibleItems.value.push(idx)
               }
            }
         })
      },
      { threshold: 0.2 }
   )

   // Use setTimeout to wait for refs to be set
   setTimeout(() => {
      itemRefs.value.forEach((el, idx) => {
         if (el) {
            el.dataset.idx = idx
            observer.observe(el)
         }
      })
   }, 100)
})

onUnmounted(() => {
   window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.journey-section {
   padding: var(--section-padding);
   position: relative;
   background: linear-gradient(180deg, var(--bg-primary), var(--bg-secondary), var(--bg-primary));
}

/* === Timeline === */
.timeline {
   position: relative;
   max-width: 950px;
   margin: 0 auto;
   padding: 20px 0;
}

.timeline-track {
   position: absolute;
   left: 50%;
   top: 0;
   bottom: 0;
   width: 3px;
   background: rgba(255, 255, 255, 0.04);
   transform: translateX(-50%);
   border-radius: 2px;
}

.timeline-progress {
   width: 100%;
   border-radius: 2px;
   background: var(--gradient-primary);
   transition: height 0.1s linear;
   box-shadow: 0 0 15px rgba(0, 212, 255, 0.3);
   position: relative;
}

.timeline-progress::after {
   content: '';
   position: absolute;
   bottom: 0;
   left: 50%;
   transform: translateX(-50%);
   width: 8px;
   height: 8px;
   background: var(--accent-cyan);
   border-radius: 50%;
   box-shadow: 0 0 15px rgba(0, 212, 255, 0.5);
}

/* === Timeline Item === */
.timeline-item {
   position: relative;
   display: flex;
   align-items: flex-start;
   margin-bottom: 50px;
   padding: 0 20px;
   opacity: 0;
   transition: opacity 0.7s ease, transform 0.7s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.timeline-item.left {
   flex-direction: row;
   padding-right: calc(50% + 45px);
   transform: translateX(-30px);
}

.timeline-item.right {
   flex-direction: row-reverse;
   padding-left: calc(50% + 45px);
   transform: translateX(30px);
}

.timeline-item.visible {
   opacity: 1;
   transform: translateX(0);
}

/* === Node === */
.timeline-node {
   position: absolute;
   left: 50%;
   transform: translateX(-50%);
   width: 50px;
   height: 50px;
   display: flex;
   align-items: center;
   justify-content: center;
   border-radius: 50%;
   color: #fff;
   font-size: 1.2rem;
   z-index: 2;
   box-shadow: 0 0 20px rgba(0, 0, 0, 0.3);
   transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.timeline-item:hover .timeline-node {
   transform: translateX(-50%) scale(1.2);
}

.node-ring {
   position: absolute;
   inset: -8px;
   border-radius: 50%;
   border: 1px solid;
   opacity: 0;
   transition: all 0.4s;
   animation: spin-slow 10s linear infinite;
}

.timeline-item:hover .node-ring {
   opacity: 0.4;
   inset: -12px;
}

.node-pulse {
   position: absolute;
   inset: -4px;
   border-radius: 50%;
   opacity: 0;
   animation: ripple 2s ease-in-out infinite;
}

.timeline-item.visible .node-pulse {
   opacity: 0.3;
}

/* === Card === */
.timeline-card {
   background: var(--gradient-card);
   border: 1px solid var(--border-color);
   border-radius: var(--radius-lg);
   padding: 28px;
   width: 100%;
   position: relative;
   overflow: hidden;
   transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.timeline-item:hover .timeline-card {
   border-color: var(--border-glow);
   box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3), 0 0 30px rgba(0, 212, 255, 0.08);
   transform: translateY(-4px);
}

.card-accent-line {
   position: absolute;
   top: 0;
   left: 0;
   right: 0;
   height: 3px;
}

.card-glow {
   position: absolute;
   top: -50%;
   right: -30%;
   width: 60%;
   height: 100%;
   background: radial-gradient(ellipse, var(--card-color), transparent 70%);
   opacity: 0;
   filter: blur(40px);
   pointer-events: none;
   transition: opacity 0.5s;
}

.timeline-item:hover .card-glow {
   opacity: 0.06;
}

.card-arrow {
   position: absolute;
   top: 20px;
   width: 12px;
   height: 12px;
   background: var(--bg-card);
   border: 1px solid var(--border-color);
   transform: rotate(45deg);
}

.card-arrow.arrow-right {
   right: -7px;
   border-left: none;
   border-bottom: none;
}

.card-arrow.arrow-left {
   left: -7px;
   border-right: none;
   border-top: none;
}

.timeline-phase {
   font-family: var(--font-mono);
   font-size: 0.7rem;
   font-weight: 700;
   text-transform: uppercase;
   letter-spacing: 3px;
   margin-bottom: 8px;
   display: flex;
   align-items: center;
   gap: 6px;
}

.phase-dot {
   width: 6px;
   height: 6px;
   border-radius: 50%;
}

.timeline-title {
   font-family: var(--font-primary);
   font-size: 1.3rem;
   font-weight: 800;
   color: var(--text-primary);
   margin-bottom: 10px;
}

.timeline-description {
   font-size: 0.88rem;
   color: var(--text-secondary);
   line-height: 1.8;
   margin-bottom: 16px;
}

.timeline-skills {
   display: flex;
   flex-wrap: wrap;
   gap: 6px;
}

.timeline-skill {
   padding: 4px 12px;
   background: rgba(0, 212, 255, 0.06);
   border: 1px solid rgba(0, 212, 255, 0.1);
   border-radius: var(--radius-full);
   font-family: var(--font-mono);
   font-size: 0.72rem;
   font-weight: 500;
   color: var(--accent-cyan);
   transition: all 0.3s;
}

.timeline-skill:hover {
   background: rgba(0, 212, 255, 0.12);
   border-color: var(--skill-color);
   transform: translateY(-2px);
}

/* === Responsive === */
@media (max-width: 768px) {
   .timeline-track {
      left: 24px;
   }

   .timeline-item.left,
   .timeline-item.right {
      flex-direction: row;
      padding-left: 70px;
      padding-right: 0;
   }

   .timeline-item.left {
      transform: translateY(20px);
   }

   .timeline-item.right {
      transform: translateY(20px);
   }

   .timeline-node {
      left: 24px;
      width: 42px;
      height: 42px;
      font-size: 1rem;
   }

   .timeline-card {
      padding: 20px;
   }

   .card-arrow {
      display: none;
   }
}
</style>
