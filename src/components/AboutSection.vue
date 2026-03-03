<template>
   <section id="about" class="about-section">
      <div class="container">
         <div class="section-header">
            <div class="section-label">About Me</div>
            <h2 class="section-title">From Networks to the Cloud</h2>
            <p class="section-subtitle">A journey driven by passion for infrastructure, automation, and scalable
               systems.</p>
         </div>

         <div class="about-grid">
            <div class="about-content animate-left">
               <div class="about-card">
                  <div class="card-glow"></div>
                  <div class="card-border-glow"></div>
                  <div class="about-text">
                     <p class="about-intro">
                        <span class="highlight">Ahmed Hamed</span> is a Cloud & DevOps Engineer with a strong foundation
                        in
                        <span class="highlight">Networking</span> and <span class="highlight">System
                           Administration</span>.
                     </p>
                     <p>
                        His technical journey started with enterprise networking and server administration
                        before transitioning into Cloud Computing and DevOps Engineering. This unique path
                        provides deep understanding of infrastructure, networking architecture, and production
                        environments.
                     </p>
                     <p>
                        With certifications in <span class="cert-tag"><i class="fas fa-certificate"></i> CCNA</span>,
                        <span class="cert-tag"><i class="fas fa-certificate"></i> CCNP</span>,
                        and <span class="cert-tag"><i class="fas fa-certificate"></i> MCSA</span>, Ahmed brings an
                        infrastructure-first mindset to every project he works on.
                     </p>
                  </div>

                  <div class="about-focus">
                     <h3 class="focus-title">
                        <i class="fas fa-crosshairs"></i>
                        Core Focus Areas
                     </h3>
                     <div class="focus-grid">
                        <div class="focus-item" v-for="(item, i) in focusAreas" :key="item.label"
                           :style="{ animationDelay: (i * 0.1) + 's' }">
                           <div class="focus-icon" :style="{ background: item.gradient }">
                              <i :class="item.icon"></i>
                           </div>
                           <span class="focus-label">{{ item.label }}</span>
                           <div class="focus-hover-glow"></div>
                        </div>
                     </div>
                  </div>
               </div>

               <!-- Approach Cards -->
               <div class="approach-cards">
                  <div class="approach-card" v-for="(approach, i) in approaches" :key="approach.title"
                     :style="{ animationDelay: (i * 0.15) + 's' }">
                     <div class="approach-icon" :style="{ color: approach.color }">
                        <i :class="approach.icon"></i>
                     </div>
                     <h4 class="approach-title">{{ approach.title }}</h4>
                     <p class="approach-desc">{{ approach.desc }}</p>
                     <div class="approach-line" :style="{ background: approach.color }"></div>
                  </div>
               </div>
            </div>

            <div class="about-visual animate-right">
               <div class="visual-card">
                  <div class="code-block">
                     <div class="code-header">
                        <div class="code-dots">
                           <span></span><span></span><span></span>
                        </div>
                        <span class="code-file">
                           <i class="fas fa-file-code"></i>
                           ahmed.config.yaml
                        </span>
                        <span class="code-lang">YAML</span>
                     </div>
                     <pre
                        class="code-content"><code><span class="yaml-comment"># Personal Configuration</span>
<span class="yaml-key">name:</span> <span class="yaml-val">"Ahmed Hamed"</span>
<span class="yaml-key">role:</span> <span class="yaml-val">"Cloud & DevOps Engineer"</span>
<span class="yaml-key">location:</span> <span class="yaml-val">"Egypt 🇪🇬"</span>
<span class="yaml-key">available:</span> <span class="yaml-bool">true</span>

<span class="yaml-comment"># Professional Background</span>
<span class="yaml-key">certifications:</span>
  <span class="yaml-key">- name:</span> <span class="yaml-val">"CCNA"</span>
    <span class="yaml-key">issuer:</span> <span class="yaml-val">"Cisco"</span>
  <span class="yaml-key">- name:</span> <span class="yaml-val">"CCNP"</span>
    <span class="yaml-key">issuer:</span> <span class="yaml-val">"Cisco"</span>
  <span class="yaml-key">- name:</span> <span class="yaml-val">"MCSA"</span>
    <span class="yaml-key">issuer:</span> <span class="yaml-val">"Microsoft"</span>

<span class="yaml-comment"># Core Philosophy</span>
<span class="yaml-key">principles:</span>
  <span class="yaml-arr">- </span><span class="yaml-val">"Infrastructure as Code"</span>
  <span class="yaml-arr">- </span><span class="yaml-val">"Automate Everything"</span>
  <span class="yaml-arr">- </span><span class="yaml-val">"Build to Scale"</span>
  <span class="yaml-arr">- </span><span class="yaml-val">"Security First"</span>

<span class="yaml-key">status:</span> <span class="yaml-status">ready_to_deploy</span> <span class="yaml-check">✓</span></code></pre>
                     <!-- Line numbers glow -->
                     <div class="code-line-highlight"></div>
                  </div>

                  <div class="experience-pills">
                     <div class="pill" v-for="(pill, i) in pills" :key="pill.text"
                        :style="{ '--pill-color': pill.color, animationDelay: (i * 0.1) + 's' }">
                        <i :class="pill.icon"></i>
                        {{ pill.text }}
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
   </section>
</template>

<script setup>
import { onMounted } from 'vue'

const focusAreas = [
   { label: 'Cloud Infrastructure', icon: 'fas fa-cloud', gradient: 'linear-gradient(135deg, #00d4ff, #3b82f6)' },
   { label: 'Automation', icon: 'fas fa-robot', gradient: 'linear-gradient(135deg, #10b981, #00d4ff)' },
   { label: 'CI/CD Pipelines', icon: 'fas fa-infinity', gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)' },
   { label: 'Containerization', icon: 'fab fa-docker', gradient: 'linear-gradient(135deg, #3b82f6, #8b5cf6)' },
   { label: 'Kubernetes', icon: 'fas fa-dharmachakra', gradient: 'linear-gradient(135deg, #8b5cf6, #ec4899)' },
   { label: 'IaC (Terraform)', icon: 'fas fa-cubes', gradient: 'linear-gradient(135deg, #6366f1, #00d4ff)' },
]

const approaches = [
   { title: 'Reliability', desc: 'Building systems that are resilient and fault-tolerant.', icon: 'fas fa-shield-alt', color: '#00d4ff' },
   { title: 'Scalability', desc: 'Designing infrastructure that grows with demand.', icon: 'fas fa-expand-arrows-alt', color: '#10b981' },
   { title: 'Automation', desc: 'Eliminating manual processes through smart automation.', icon: 'fas fa-cogs', color: '#8b5cf6' },
]

const pills = [
   { text: 'Problem Solver', icon: 'fas fa-puzzle-piece', color: '#00d4ff' },
   { text: 'Infrastructure Mindset', icon: 'fas fa-network-wired', color: '#3b82f6' },
   { text: 'Automation First', icon: 'fas fa-cogs', color: '#10b981' },
   { text: 'Scalability Focus', icon: 'fas fa-expand-arrows-alt', color: '#8b5cf6' },
   { text: 'Security Aware', icon: 'fas fa-lock', color: '#f59e0b' },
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

   document.querySelectorAll('#about .animate-left, #about .animate-right, #about .animate-on-scroll').forEach((el) => observer.observe(el))
})
</script>

<style scoped>
.about-section {
   padding: var(--section-padding);
   position: relative;
}

.about-grid {
   display: grid;
   grid-template-columns: 1fr 1fr;
   gap: 50px;
   align-items: start;
}

/* === About Card === */
.about-card {
   position: relative;
   background: var(--gradient-card);
   border: 1px solid var(--border-color);
   border-radius: var(--radius-xl);
   padding: 40px;
   overflow: hidden;
   transition: all 0.4s ease;
}

.about-card:hover {
   border-color: rgba(0, 212, 255, 0.15);
}

.card-glow {
   position: absolute;
   top: -50%;
   right: -50%;
   width: 200%;
   height: 200%;
   background: radial-gradient(circle at center, rgba(0, 212, 255, 0.04), transparent 60%);
   pointer-events: none;
   transition: all 0.5s;
}

.about-card:hover .card-glow {
   background: radial-gradient(circle at center, rgba(0, 212, 255, 0.07), transparent 60%);
}

.card-border-glow {
   position: absolute;
   inset: -1px;
   border-radius: var(--radius-xl);
   background: linear-gradient(135deg, rgba(0, 212, 255, 0.1), transparent, rgba(139, 92, 246, 0.1));
   z-index: -1;
   opacity: 0;
   transition: opacity 0.4s;
}

.about-card:hover .card-border-glow {
   opacity: 1;
}

.about-text {
   position: relative;
   z-index: 1;
}

.about-text p {
   color: var(--text-secondary);
   font-size: 1rem;
   line-height: 1.9;
   margin-bottom: 18px;
}

.about-intro {
   font-size: 1.1rem !important;
}

.highlight {
   color: var(--accent-cyan);
   font-weight: 600;
   position: relative;
}

.highlight::after {
   content: '';
   position: absolute;
   bottom: -2px;
   left: 0;
   width: 100%;
   height: 1px;
   background: var(--accent-cyan);
   opacity: 0.3;
}

.cert-tag {
   display: inline-flex;
   align-items: center;
   gap: 4px;
   padding: 3px 12px;
   background: rgba(0, 212, 255, 0.08);
   border: 1px solid rgba(0, 212, 255, 0.15);
   border-radius: var(--radius-full);
   color: var(--accent-cyan);
   font-family: var(--font-mono);
   font-size: 0.8rem;
   font-weight: 600;
   transition: all 0.3s;
}

.cert-tag i {
   font-size: 0.65rem;
}

.cert-tag:hover {
   background: rgba(0, 212, 255, 0.15);
   transform: translateY(-2px);
   box-shadow: 0 4px 12px rgba(0, 212, 255, 0.2);
}

/* === Focus Areas === */
.about-focus {
   position: relative;
   z-index: 1;
   margin-top: 30px;
   padding-top: 30px;
   border-top: 1px solid var(--border-color);
}

.focus-title {
   font-family: var(--font-primary);
   font-size: 1.1rem;
   font-weight: 700;
   color: var(--text-primary);
   margin-bottom: 20px;
   display: flex;
   align-items: center;
   gap: 10px;
}

.focus-title i {
   color: var(--accent-cyan);
}

.focus-grid {
   display: grid;
   grid-template-columns: repeat(3, 1fr);
   gap: 12px;
}

.focus-item {
   display: flex;
   flex-direction: column;
   align-items: center;
   gap: 8px;
   padding: 18px 8px;
   background: rgba(255, 255, 255, 0.02);
   border: 1px solid var(--border-color);
   border-radius: var(--radius-md);
   transition: all var(--transition-spring);
   text-align: center;
   position: relative;
   overflow: hidden;
}

.focus-hover-glow {
   position: absolute;
   inset: 0;
   background: radial-gradient(circle at center, rgba(0, 212, 255, 0.06), transparent);
   opacity: 0;
   transition: opacity 0.3s;
}

.focus-item:hover .focus-hover-glow {
   opacity: 1;
}

.focus-item:hover {
   border-color: var(--border-glow);
   transform: translateY(-6px) scale(1.02);
   box-shadow: var(--shadow-cyan);
}

.focus-icon {
   width: 44px;
   height: 44px;
   display: flex;
   align-items: center;
   justify-content: center;
   border-radius: var(--radius-md);
   color: #fff;
   font-size: 1.1rem;
   transition: transform 0.3s;
}

.focus-item:hover .focus-icon {
   transform: scale(1.1) rotate(5deg);
}

.focus-label {
   font-size: 0.78rem;
   font-weight: 600;
   color: var(--text-secondary);
   position: relative;
   z-index: 1;
}

/* === Approach Cards === */
.approach-cards {
   display: grid;
   grid-template-columns: repeat(3, 1fr);
   gap: 16px;
   margin-top: 24px;
}

.approach-card {
   background: var(--gradient-card);
   border: 1px solid var(--border-color);
   border-radius: var(--radius-lg);
   padding: 24px 18px;
   text-align: center;
   transition: all var(--transition-spring);
   position: relative;
   overflow: hidden;
}

.approach-card:hover {
   border-color: var(--border-glow);
   transform: translateY(-6px);
   box-shadow: var(--shadow-cyan);
}

.approach-icon {
   font-size: 1.8rem;
   margin-bottom: 12px;
   transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.approach-card:hover .approach-icon {
   transform: scale(1.2) rotate(-10deg);
}

.approach-title {
   font-family: var(--font-primary);
   font-size: 0.95rem;
   font-weight: 700;
   color: var(--text-primary);
   margin-bottom: 8px;
}

.approach-desc {
   font-size: 0.8rem;
   color: var(--text-muted);
   line-height: 1.6;
}

.approach-line {
   position: absolute;
   bottom: 0;
   left: 0;
   right: 0;
   height: 2px;
   opacity: 0;
   transition: opacity 0.3s;
}

.approach-card:hover .approach-line {
   opacity: 1;
}

/* === Visual Card === */
.visual-card {
   position: sticky;
   top: 100px;
}

.code-block {
   background: rgba(10, 14, 23, 0.95);
   border: 1px solid var(--border-color);
   border-radius: var(--radius-lg);
   overflow: hidden;
   box-shadow: var(--shadow-lg);
   transition: all 0.4s ease;
   position: relative;
}

.code-block:hover {
   box-shadow: var(--shadow-lg), 0 0 40px rgba(0, 212, 255, 0.08);
   border-color: rgba(0, 212, 255, 0.15);
}

.code-header {
   padding: 12px 18px;
   background: rgba(0, 0, 0, 0.4);
   border-bottom: 1px solid var(--border-color);
   display: flex;
   align-items: center;
   gap: 12px;
}

.code-dots {
   display: flex;
   gap: 6px;
}

.code-dots span {
   width: 10px;
   height: 10px;
   border-radius: 50%;
}

.code-dots span:nth-child(1) {
   background: #ef4444;
}

.code-dots span:nth-child(2) {
   background: #f59e0b;
}

.code-dots span:nth-child(3) {
   background: #10b981;
}

.code-file {
   font-family: var(--font-mono);
   font-size: 0.8rem;
   color: var(--text-muted);
   display: flex;
   align-items: center;
   gap: 8px;
   flex: 1;
}

.code-file i {
   color: var(--accent-cyan);
}

.code-lang {
   font-family: var(--font-mono);
   font-size: 0.65rem;
   color: var(--accent-orange);
   padding: 2px 8px;
   background: rgba(245, 158, 11, 0.1);
   border-radius: var(--radius-sm);
   text-transform: uppercase;
   letter-spacing: 1px;
}

.code-content {
   padding: 24px;
   font-family: var(--font-mono);
   font-size: 0.82rem;
   line-height: 1.9;
   overflow-x: auto;
   position: relative;
}

.yaml-key {
   color: var(--accent-cyan);
}

.yaml-val {
   color: var(--accent-green);
}

.yaml-comment {
   color: var(--text-muted);
   font-style: italic;
}

.yaml-status {
   color: var(--accent-orange);
}

.yaml-check {
   color: var(--accent-green);
}

.yaml-bool {
   color: var(--accent-pink);
}

.yaml-arr {
   color: var(--text-muted);
}

.code-line-highlight {
   position: absolute;
   left: 0;
   width: 100%;
   height: 24px;
   background: rgba(0, 212, 255, 0.04);
   border-left: 2px solid var(--accent-cyan);
   opacity: 0;
   transition: all 0.3s;
   pointer-events: none;
}

.code-block:hover .code-line-highlight {
   opacity: 1;
   top: 85px;
}

/* === Pills === */
.experience-pills {
   display: flex;
   flex-wrap: wrap;
   gap: 10px;
   margin-top: 24px;
}

.pill {
   display: flex;
   align-items: center;
   gap: 8px;
   padding: 10px 18px;
   background: var(--bg-glass);
   border: 1px solid var(--border-color);
   border-radius: var(--radius-full);
   font-size: 0.85rem;
   font-weight: 500;
   color: var(--text-secondary);
   transition: all var(--transition-spring);
}

.pill i {
   color: var(--pill-color);
   transition: transform 0.3s;
}

.pill:hover {
   border-color: var(--pill-color);
   color: var(--text-primary);
   transform: translateY(-3px) scale(1.03);
   box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
}

.pill:hover i {
   transform: rotate(15deg) scale(1.2);
}

/* === Responsive === */
@media (max-width: 900px) {
   .about-grid {
      grid-template-columns: 1fr;
   }

   .visual-card {
      position: static;
   }

   .approach-cards {
      grid-template-columns: 1fr;
   }
}

@media (max-width: 480px) {
   .about-card {
      padding: 24px;
   }

   .focus-grid {
      grid-template-columns: repeat(2, 1fr);
   }
}
</style>
