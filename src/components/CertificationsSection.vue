<template>
   <section id="certifications" class="certs-section">
      <div class="container">
         <div class="section-header">
            <div class="section-label">Credentials</div>
            <h2 class="section-title">Certifications & Training</h2>
            <p class="section-subtitle">Professional certifications validating expertise in networking, systems, and
               cloud technologies.</p>
         </div>

         <div class="certs-grid stagger-children">
            <div class="cert-card animate-on-scroll" v-for="cert in certifications" :key="cert.title">
               <div class="cert-border" :style="{ '--card-grad': cert.gradient }"></div>
               <div class="cert-badge" :style="{ background: cert.gradient }">
                  <i :class="cert.icon"></i>
                  <div class="badge-ring">
                     <svg viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="1" />
                        <circle cx="50" cy="50" r="45" fill="none" :stroke="cert.color" stroke-width="1.5"
                           stroke-dasharray="10 5" stroke-linecap="round">
                           <animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50"
                              dur="20s" repeatCount="indefinite" />
                        </circle>
                     </svg>
                  </div>
               </div>
               <div class="cert-shine"></div>
               <div class="cert-content">
                  <div class="cert-issuer">
                     <span class="issuer-dot" :style="{ background: cert.color }"></span>
                     {{ cert.issuer }}
                  </div>
                  <h3 class="cert-title">{{ cert.title }}</h3>
                  <p class="cert-full-name">{{ cert.fullName }}</p>
                  <p class="cert-description">{{ cert.description }}</p>
                  <div class="cert-topics">
                     <span class="cert-topic" v-for="topic in cert.topics" :key="topic">
                        {{ topic }}
                     </span>
                  </div>
               </div>

               <div class="cert-footer">
                  <div class="cert-status">
                     <span class="status-dot"
                        :style="{ background: cert.color, boxShadow: `0 0 10px ${cert.color}` }"></span>
                     Verified
                  </div>
                  <div class="cert-credential" :style="{ color: cert.color }">
                     <i class="fas fa-medal"></i>
                  </div>
               </div>
            </div>
         </div>
      </div>
   </section>
</template>

<script setup>
import { onMounted } from 'vue'

const certifications = [
   {
      title: 'CCNA',
      fullName: 'Cisco Certified Network Associate',
      issuer: 'Cisco',
      icon: 'fas fa-network-wired',
      gradient: 'linear-gradient(135deg, #00d4ff, #3b82f6)',
      color: '#00d4ff',
      description: 'Foundational networking certification covering routing, switching, and network fundamentals.',
      topics: ['Routing', 'Switching', 'IP Connectivity', 'Network Security', 'Automation'],
   },
   {
      title: 'CCNP',
      fullName: 'Cisco Certified Network Professional',
      issuer: 'Cisco',
      icon: 'fas fa-project-diagram',
      gradient: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
      color: '#3b82f6',
      description: 'Advanced enterprise networking covering complex network design and troubleshooting.',
      topics: ['Enterprise Networking', 'Advanced Routing', 'Network Design', 'Infrastructure'],
   },
   {
      title: 'MCSA',
      fullName: 'Microsoft Certified Solutions Associate',
      issuer: 'Microsoft',
      icon: 'fab fa-microsoft',
      gradient: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
      color: '#8b5cf6',
      description: 'Windows Server administration and management for enterprise environments.',
      topics: ['Windows Server', 'Active Directory', 'Group Policy', 'Server Management'],
   },
   {
      title: 'Cloud & DevOps',
      fullName: 'Cloud & DevOps Engineering Training',
      issuer: 'Professional Training',
      icon: 'fas fa-cloud',
      gradient: 'linear-gradient(135deg, #10b981, #00d4ff)',
      color: '#10b981',
      description: 'Comprehensive cloud computing and DevOps engineering practices with hands-on projects.',
      topics: ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Terraform', 'IaC'],
   },
]

onMounted(() => {
   const observer = new IntersectionObserver(
      (entries) => {
         entries.forEach((entry) => {
            if (entry.isIntersecting) {
               entry.target.classList.add('visible')
            }
         })
      },
      { threshold: 0.1 }
   )
   document.querySelectorAll('#certifications .animate-on-scroll').forEach(el => observer.observe(el))
})
</script>

<style scoped>
.certs-section {
   padding: var(--section-padding);
}

.certs-grid {
   display: grid;
   grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
   gap: 24px;
}

/* === Cert Card === */
.cert-card {
   background: var(--gradient-card);
   border: 1px solid var(--border-color);
   border-radius: var(--radius-xl);
   padding: 36px 28px;
   position: relative;
   overflow: hidden;
   transition: all 0.5s cubic-bezier(0.25, 0.8, 0.25, 1);
   display: flex;
   flex-direction: column;
}

.cert-card:hover {
   border-color: rgba(0, 212, 255, 0.3);
   transform: translateY(-12px) scale(1.02);
   box-shadow: 0 25px 60px rgba(0, 0, 0, 0.5), 0 0 50px rgba(0, 212, 255, 0.15);
   background: linear-gradient(145deg, rgba(17, 24, 39, 1), rgba(20, 28, 47, 0.95));
}

.cert-border {
   position: absolute;
   inset: -1px;
   border-radius: var(--radius-xl);
   background: var(--card-grad);
   z-index: 0;
   opacity: 0;
   transition: opacity 0.5s;
   padding: 2px;
   -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
   mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
   -webkit-mask-composite: xor;
   mask-composite: exclude;
}

.cert-card:hover .cert-border {
   opacity: 0.7;
}

.cert-shine {
   position: absolute;
   top: -100%;
   left: -100%;
   width: 300%;
   height: 300%;
   background: conic-gradient(from 0deg, transparent, rgba(255, 255, 255, 0.02), transparent 30%);
   pointer-events: none;
   animation: spin-slow 8s linear infinite;
   opacity: 0;
   transition: opacity 0.5s;
}

.cert-card:hover .cert-shine {
   opacity: 1;
}

.cert-badge {
   width: 72px;
   height: 72px;
   display: flex;
   align-items: center;
   justify-content: center;
   border-radius: var(--radius-lg);
   color: #fff;
   font-size: 1.6rem;
   margin-bottom: 24px;
   position: relative;
   z-index: 1;
   transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.cert-card:hover .cert-badge {
   transform: scale(1.1) rotate(-5deg);
}

.badge-ring {
   position: absolute;
   inset: -12px;
   opacity: 0;
   transition: opacity 0.5s;
}

.cert-card:hover .badge-ring {
   opacity: 1;
}

.badge-ring svg {
   width: 100%;
   height: 100%;
}

.cert-content {
   position: relative;
   z-index: 1;
   flex: 1;
}

.cert-issuer {
   font-family: var(--font-mono);
   font-size: 0.72rem;
   font-weight: 600;
   color: var(--accent-cyan);
   text-transform: uppercase;
   letter-spacing: 2px;
   margin-bottom: 8px;
   display: flex;
   align-items: center;
   gap: 6px;
}

.issuer-dot {
   width: 6px;
   height: 6px;
   border-radius: 50%;
}

.cert-title {
   font-family: var(--font-primary);
   font-size: 1.8rem;
   font-weight: 900;
   color: var(--text-primary);
   margin-bottom: 4px;
   transition: all 0.4s;
}

.cert-card:hover .cert-title {
   color: var(--accent-cyan);
   text-shadow: 0 0 25px rgba(0, 212, 255, 0.25);
}

.cert-card:hover .cert-full-name {
   color: var(--text-primary);
}

.cert-card:hover .cert-description {
   color: var(--text-secondary);
}

.cert-full-name {
   font-size: 0.88rem;
   color: var(--text-secondary);
   font-weight: 500;
   margin-bottom: 12px;
   transition: color 0.3s;
}

.cert-description {
   font-size: 0.85rem;
   color: var(--text-muted);
   line-height: 1.7;
   margin-bottom: 18px;
   transition: color 0.3s;
}

.cert-topics {
   display: flex;
   flex-wrap: wrap;
   gap: 6px;
   margin-bottom: 20px;
}

.cert-topic {
   padding: 4px 12px;
   background: rgba(0, 212, 255, 0.06);
   border: 1px solid rgba(0, 212, 255, 0.1);
   border-radius: var(--radius-full);
   font-family: var(--font-mono);
   font-size: 0.72rem;
   color: var(--text-secondary);
   transition: all 0.3s;
}

.cert-topic:hover {
   background: rgba(0, 212, 255, 0.12);
   border-color: var(--accent-cyan);
   transform: translateY(-1px);
}

/* === Footer === */
.cert-footer {
   position: relative;
   z-index: 1;
   padding-top: 16px;
   border-top: 1px solid var(--border-color);
   margin-top: auto;
   display: flex;
   align-items: center;
   justify-content: space-between;
   transition: border-color 0.3s;
}

.cert-card:hover .cert-footer {
   border-top-color: rgba(0, 212, 255, 0.15);
}

.cert-status {
   display: flex;
   align-items: center;
   gap: 8px;
   font-family: var(--font-mono);
   font-size: 0.78rem;
   color: var(--text-muted);
   text-transform: uppercase;
   letter-spacing: 1px;
}

.status-dot {
   width: 8px;
   height: 8px;
   border-radius: 50%;
   animation: pulse-glow 2s ease-in-out infinite;
}

.cert-credential {
   font-size: 1.2rem;
   opacity: 0.5;
   transition: all 0.3s;
}

.cert-card:hover .cert-credential {
   opacity: 1;
   transform: scale(1.2);
}

@media (max-width: 768px) {
   .certs-grid {
      grid-template-columns: 1fr;
   }
}
</style>
