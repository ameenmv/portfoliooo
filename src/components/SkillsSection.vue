<template>
   <section id="skills" class="skills-section">
      <div class="container">
         <div class="section-header">
            <div class="section-label">Technical Arsenal</div>
            <h2 class="section-title">Skills & Technologies</h2>
            <p class="section-subtitle">A comprehensive toolkit for building and managing modern cloud infrastructure.
            </p>
         </div>

         <!-- Skill Stats Row -->
         <div class="skill-stats animate-on-scroll">
            <div class="skill-stat" v-for="(stat, i) in skillStats" :key="stat.label">
               <div class="stat-ring" :style="{ '--ring-color': stat.color }">
                  <svg viewBox="0 0 36 36">
                     <path class="ring-track"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                     <path class="ring-value" :stroke="stat.color"
                        :stroke-dasharray="isVisible ? `${stat.percent}, 100` : '0, 100'"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  </svg>
                  <div class="ring-icon">
                     <i :class="stat.icon"></i>
                  </div>
               </div>
               <div class="stat-text">
                  <span class="stat-name">{{ stat.label }}</span>
                  <span class="stat-sub">{{ stat.sub }}</span>
               </div>
            </div>
         </div>

         <div class="skills-categories stagger-children">
            <div class="skill-category animate-on-scroll" v-for="(category, idx) in skillCategories"
               :key="category.title">
               <div class="category-top-line" :style="{ background: category.gradient }"></div>
               <div class="category-header">
                  <div class="category-icon" :style="{ background: category.gradient }">
                     <i :class="category.icon"></i>
                  </div>
                  <div>
                     <h3 class="category-title">{{ category.title }}</h3>
                     <span class="category-count">{{ category.skills.length }} tools</span>
                  </div>
               </div>
               <div class="category-skills">
                  <div class="skill-item" v-for="skill in category.skills" :key="skill.name">
                     <div class="skill-header">
                        <div class="skill-icon-wrapper" :style="{ color: category.iconColor }">
                           <i :class="skill.icon" class="skill-icon"></i>
                        </div>
                        <span class="skill-name">{{ skill.name }}</span>
                        <span class="skill-percent">{{ isVisible ? skill.level : 0 }}%</span>
                     </div>
                     <div class="skill-bar-track">
                        <div class="skill-bar-fill"
                           :style="{ width: isVisible ? skill.level + '%' : '0%', background: category.gradient }">
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>

         <!-- Tool Cloud -->
         <div class="tools-cloud animate-on-scroll">
            <h3 class="cloud-title">
               <i class="fas fa-toolbox"></i>
               DevOps Toolchain
            </h3>
            <div class="cloud-items">
               <div class="cloud-chip" v-for="tool in toolCloud" :key="tool.name" :class="'chip-' + tool.type">
                  <i :class="tool.icon"></i>
                  {{ tool.name }}
               </div>
            </div>
         </div>
      </div>
   </section>
</template>

<script setup>
import { onMounted, ref } from 'vue'

const isVisible = ref(false)

const skillStats = [
   { label: 'Cloud', sub: 'AWS Expert', icon: 'fab fa-aws', percent: 88, color: '#ff9900' },
   { label: 'Containers', sub: 'Docker + K8s', icon: 'fab fa-docker', percent: 90, color: '#3b82f6' },
   { label: 'CI/CD', sub: 'Pipelines', icon: 'fas fa-infinity', percent: 87, color: '#00d4ff' },
   { label: 'IaC', sub: 'Terraform', icon: 'fas fa-cubes', percent: 85, color: '#8b5cf6' },
   { label: 'Networking', sub: 'CCNA/CCNP', icon: 'fas fa-network-wired', percent: 92, color: '#10b981' },
]

const skillCategories = [
   {
      title: 'Cloud Platform',
      icon: 'fab fa-aws',
      gradient: 'linear-gradient(135deg, #ff9900, #f59e0b)',
      iconColor: '#ff9900',
      skills: [
         { name: 'EC2 & VPC', icon: 'fas fa-server', level: 90 },
         { name: 'IAM & Security', icon: 'fas fa-shield-alt', level: 85 },
         { name: 'S3 Storage', icon: 'fas fa-database', level: 88 },
         { name: 'Load Balancer', icon: 'fas fa-balance-scale', level: 82 },
      ]
   },
   {
      title: 'DevOps & CI/CD',
      icon: 'fas fa-infinity',
      gradient: 'linear-gradient(135deg, #00d4ff, #3b82f6)',
      iconColor: '#00d4ff',
      skills: [
         { name: 'Jenkins', icon: 'fab fa-jenkins', level: 88 },
         { name: 'GitHub Actions', icon: 'fab fa-github', level: 85 },
         { name: 'CI/CD Pipelines', icon: 'fas fa-code-branch', level: 90 },
         { name: 'Automation', icon: 'fas fa-robot', level: 87 },
      ]
   },
   {
      title: 'Containers & Orchestration',
      icon: 'fab fa-docker',
      gradient: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
      iconColor: '#3b82f6',
      skills: [
         { name: 'Docker', icon: 'fab fa-docker', level: 92 },
         { name: 'Docker Compose', icon: 'fas fa-layer-group', level: 88 },
         { name: 'Kubernetes', icon: 'fas fa-dharmachakra', level: 85 },
         { name: 'Container Security', icon: 'fas fa-lock', level: 80 },
      ]
   },
   {
      title: 'Infrastructure as Code',
      icon: 'fas fa-cubes',
      gradient: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
      iconColor: '#8b5cf6',
      skills: [
         { name: 'Terraform', icon: 'fas fa-cubes', level: 87 },
         { name: 'Infrastructure Design', icon: 'fas fa-project-diagram', level: 85 },
         { name: 'Config Management', icon: 'fas fa-cog', level: 82 },
      ]
   },
   {
      title: 'Networking',
      icon: 'fas fa-network-wired',
      gradient: 'linear-gradient(135deg, #10b981, #00d4ff)',
      iconColor: '#10b981',
      skills: [
         { name: 'Routing & Switching', icon: 'fas fa-exchange-alt', level: 92 },
         { name: 'TCP/IP', icon: 'fas fa-globe', level: 90 },
         { name: 'Network Design', icon: 'fas fa-sitemap', level: 88 },
         { name: 'Infrastructure Arch.', icon: 'fas fa-building', level: 85 },
      ]
   },
   {
      title: 'Programming & Scripting',
      icon: 'fas fa-terminal',
      gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)',
      iconColor: '#f59e0b',
      skills: [
         { name: 'Python', icon: 'fab fa-python', level: 85 },
         { name: 'Bash Scripting', icon: 'fas fa-terminal', level: 88 },
         { name: 'Git & GitHub', icon: 'fab fa-git-alt', level: 90 },
      ]
   },
   {
      title: 'Operating Systems',
      icon: 'fab fa-linux',
      gradient: 'linear-gradient(135deg, #6366f1, #3b82f6)',
      iconColor: '#6366f1',
      skills: [
         { name: 'Linux Admin', icon: 'fab fa-linux', level: 92 },
         { name: 'Shell Scripting', icon: 'fas fa-terminal', level: 90 },
         { name: 'System Hardening', icon: 'fas fa-shield-alt', level: 85 },
      ]
   },
   {
      title: 'Monitoring & Observability',
      icon: 'fas fa-chart-line',
      gradient: 'linear-gradient(135deg, #ec4899, #f59e0b)',
      iconColor: '#ec4899',
      skills: [
         { name: 'Prometheus', icon: 'fas fa-chart-bar', level: 82 },
         { name: 'Grafana', icon: 'fas fa-chart-line', level: 85 },
         { name: 'Log Management', icon: 'fas fa-list-alt', level: 80 },
      ]
   },
]

const toolCloud = [
   { name: 'AWS', icon: 'fab fa-aws', type: 'cloud' },
   { name: 'Docker', icon: 'fab fa-docker', type: 'container' },
   { name: 'Kubernetes', icon: 'fas fa-dharmachakra', type: 'container' },
   { name: 'Terraform', icon: 'fas fa-cubes', type: 'iac' },
   { name: 'Jenkins', icon: 'fab fa-jenkins', type: 'cicd' },
   { name: 'GitHub Actions', icon: 'fab fa-github', type: 'cicd' },
   { name: 'Linux', icon: 'fab fa-linux', type: 'os' },
   { name: 'Python', icon: 'fab fa-python', type: 'lang' },
   { name: 'Bash', icon: 'fas fa-terminal', type: 'lang' },
   { name: 'Prometheus', icon: 'fas fa-chart-bar', type: 'monitor' },
   { name: 'Grafana', icon: 'fas fa-chart-line', type: 'monitor' },
   { name: 'Git', icon: 'fab fa-git-alt', type: 'tool' },
   { name: 'Nginx', icon: 'fas fa-server', type: 'tool' },
   { name: 'YAML', icon: 'fas fa-file-code', type: 'lang' },
   { name: 'VS Code', icon: 'fas fa-code', type: 'tool' },
   { name: 'SSH', icon: 'fas fa-key', type: 'tool' },
]

onMounted(() => {
   const observer = new IntersectionObserver(
      (entries) => {
         entries.forEach((entry) => {
            if (entry.isIntersecting) {
               entry.target.classList.add('visible')
               isVisible.value = true
            }
         })
      },
      { threshold: 0.1 }
   )
   document.querySelectorAll('#skills .animate-on-scroll').forEach(el => observer.observe(el))
})
</script>

<style scoped>
.skills-section {
   padding: var(--section-padding);
   position: relative;
   background: linear-gradient(180deg, var(--bg-primary), var(--bg-secondary), var(--bg-primary));
}

/* === Skill Stats === */
.skill-stats {
   display: flex;
   justify-content: center;
   gap: 36px;
   margin-bottom: 60px;
   flex-wrap: wrap;
}

.skill-stat {
   display: flex;
   flex-direction: column;
   align-items: center;
   gap: 12px;
   transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.skill-stat:hover {
   transform: translateY(-6px);
}

.stat-ring {
   width: 80px;
   height: 80px;
   position: relative;
}

.stat-ring svg {
   width: 100%;
   height: 100%;
   transform: rotate(-90deg);
}

.ring-track {
   fill: none;
   stroke: rgba(255, 255, 255, 0.05);
   stroke-width: 3;
}

.ring-value {
   fill: none;
   stroke-width: 3;
   stroke-linecap: round;
   transition: stroke-dasharray 1.8s cubic-bezier(0.25, 0.8, 0.25, 1);
   filter: drop-shadow(0 0 6px var(--ring-color));
}

.ring-icon {
   position: absolute;
   inset: 0;
   display: flex;
   align-items: center;
   justify-content: center;
   font-size: 1.4rem;
   color: var(--ring-color);
}

.stat-text {
   text-align: center;
}

.stat-name {
   display: block;
   font-family: var(--font-primary);
   font-size: 0.9rem;
   font-weight: 700;
   color: var(--text-primary);
}

.stat-sub {
   font-size: 0.7rem;
   color: var(--text-muted);
}

/* === Categories === */
.skills-categories {
   display: grid;
   grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
   gap: 24px;
   margin-bottom: 60px;
}

/* === Category Card === */
.skill-category {
   background: var(--gradient-card);
   border: 1px solid var(--border-color);
   border-radius: var(--radius-lg);
   padding: 28px;
   transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
   position: relative;
   overflow: hidden;
}

.category-top-line {
   position: absolute;
   top: 0;
   left: 0;
   right: 0;
   height: 2px;
   opacity: 0;
   transition: opacity 0.4s, height 0.4s;
}

.skill-category:hover .category-top-line {
   opacity: 1;
   height: 3px;
}

.skill-category:hover {
   border-color: var(--border-glow);
   transform: translateY(-6px);
   box-shadow: var(--shadow-lg), var(--shadow-cyan);
}

.category-header {
   display: flex;
   align-items: center;
   gap: 14px;
   margin-bottom: 24px;
}

.category-icon {
   width: 48px;
   height: 48px;
   display: flex;
   align-items: center;
   justify-content: center;
   border-radius: var(--radius-md);
   color: #fff;
   font-size: 1.2rem;
   flex-shrink: 0;
   transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.skill-category:hover .category-icon {
   transform: scale(1.1) rotate(5deg);
}

.category-title {
   font-family: var(--font-primary);
   font-size: 1.05rem;
   font-weight: 700;
   color: var(--text-primary);
}

.category-count {
   font-family: var(--font-mono);
   font-size: 0.7rem;
   color: var(--text-muted);
   text-transform: uppercase;
   letter-spacing: 1px;
}

/* === Skill Items === */
.category-skills {
   display: flex;
   flex-direction: column;
   gap: 16px;
}

.skill-item {
   display: flex;
   flex-direction: column;
   gap: 8px;
}

.skill-header {
   display: flex;
   align-items: center;
   gap: 10px;
}

.skill-icon-wrapper {
   font-size: 0.85rem;
   width: 20px;
   text-align: center;
   transition: transform 0.3s;
}

.skill-item:hover .skill-icon-wrapper {
   transform: scale(1.2);
}

.skill-name {
   font-size: 0.88rem;
   font-weight: 500;
   color: var(--text-secondary);
   flex: 1;
}

.skill-percent {
   font-family: var(--font-mono);
   font-size: 0.72rem;
   color: var(--text-muted);
   min-width: 32px;
   text-align: right;
}

.skill-bar-track {
   height: 4px;
   background: rgba(255, 255, 255, 0.06);
   border-radius: var(--radius-full);
   overflow: hidden;
}

.skill-bar-fill {
   height: 100%;
   border-radius: var(--radius-full);
   transition: width 1.8s cubic-bezier(0.25, 0.8, 0.25, 1);
   position: relative;
}

.skill-bar-fill::after {
   content: '';
   position: absolute;
   right: 0;
   top: -2px;
   width: 8px;
   height: 8px;
   border-radius: 50%;
   background: inherit;
   filter: brightness(1.4);
   box-shadow: 0 0 10px currentColor;
}

/* === Tool Cloud === */
.tools-cloud {
   text-align: center;
}

.cloud-title {
   font-family: var(--font-primary);
   font-size: 1.3rem;
   font-weight: 700;
   color: var(--text-primary);
   margin-bottom: 28px;
   display: flex;
   align-items: center;
   justify-content: center;
   gap: 10px;
}

.cloud-title i {
   color: var(--accent-cyan);
}

.cloud-items {
   display: flex;
   flex-wrap: wrap;
   justify-content: center;
   gap: 10px;
}

.cloud-chip {
   display: flex;
   align-items: center;
   gap: 8px;
   padding: 10px 20px;
   background: var(--bg-glass);
   border: 1px solid var(--border-color);
   border-radius: var(--radius-full);
   font-size: 0.88rem;
   font-weight: 500;
   color: var(--text-secondary);
   transition: all var(--transition-spring);
   cursor: default;
}

.cloud-chip:hover {
   transform: translateY(-4px) scale(1.08);
   box-shadow: var(--shadow-md);
}

.cloud-chip i {
   transition: transform 0.3s;
}

.cloud-chip:hover i {
   transform: rotate(15deg) scale(1.2);
}

.chip-cloud:hover {
   border-color: #ff9900;
   color: #ff9900;
   box-shadow: 0 4px 20px rgba(255, 153, 0, 0.2);
}

.chip-container:hover {
   border-color: #3b82f6;
   color: #3b82f6;
   box-shadow: 0 4px 20px rgba(59, 130, 246, 0.2);
}

.chip-iac:hover {
   border-color: #8b5cf6;
   color: #8b5cf6;
   box-shadow: 0 4px 20px rgba(139, 92, 246, 0.2);
}

.chip-cicd:hover {
   border-color: #00d4ff;
   color: #00d4ff;
   box-shadow: 0 4px 20px rgba(0, 212, 255, 0.2);
}

.chip-os:hover {
   border-color: #f59e0b;
   color: #f59e0b;
   box-shadow: 0 4px 20px rgba(245, 158, 11, 0.2);
}

.chip-lang:hover {
   border-color: #10b981;
   color: #10b981;
   box-shadow: 0 4px 20px rgba(16, 185, 129, 0.2);
}

.chip-monitor:hover {
   border-color: #ec4899;
   color: #ec4899;
   box-shadow: 0 4px 20px rgba(236, 72, 153, 0.2);
}

.chip-tool:hover {
   border-color: #6366f1;
   color: #6366f1;
   box-shadow: 0 4px 20px rgba(99, 102, 241, 0.2);
}

@media (max-width: 768px) {
   .skills-categories {
      grid-template-columns: 1fr;
   }

   .skill-stats {
      gap: 20px;
   }
}
</style>
