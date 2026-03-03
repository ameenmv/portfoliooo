<template>
   <section id="projects" class="projects-section">
      <div class="container">
         <div class="section-header">
            <div class="section-label">Featured Work</div>
            <h2 class="section-title">DevOps Projects</h2>
            <p class="section-subtitle">Real-world infrastructure and deployment projects showcasing DevOps best
               practices.</p>
         </div>

         <div class="projects-grid stagger-children">
            <div class="project-card animate-on-scroll" v-for="(project, idx) in projects" :key="project.title"
               :class="{ featured: project.featured }" @mouseenter="activeProject = idx"
               @mouseleave="activeProject = -1">
               <!-- Animated border -->
               <div class="card-border" :style="{ '--border-grad': project.gradient }"></div>
               <div class="card-accent" :style="{ background: project.gradient }"></div>
               <div class="card-bg-glow" :style="{ '--glow-color': project.glowColor }"></div>

               <!-- Header -->
               <div class="project-header">
                  <div class="project-icon" :style="{ background: project.gradient }">
                     <i :class="project.icon"></i>
                  </div>
                  <div class="project-meta">
                     <span class="project-type" :style="{ color: project.glowColor }">{{ project.type }}</span>
                  </div>
                  <div class="project-links">
                     <a href="#" class="project-link" title="GitHub Repository">
                        <i class="fab fa-github"></i>
                     </a>
                     <a href="#" class="project-link" title="Live Demo">
                        <i class="fas fa-external-link-alt"></i>
                     </a>
                  </div>
               </div>

               <!-- Title -->
               <h3 class="project-title">{{ project.title }}</h3>
               <p class="project-description">{{ project.description }}</p>

               <!-- Architecture -->
               <div class="project-architecture">
                  <h4 class="section-title-sm">
                     <i class="fas fa-project-diagram"></i>
                     Architecture Overview
                  </h4>
                  <p class="arch-text">{{ project.architecture }}</p>
               </div>

               <!-- Workflow Pipeline -->
               <div class="project-workflow">
                  <h4 class="section-title-sm">
                     <i class="fas fa-stream"></i>
                     DevOps Workflow
                  </h4>
                  <div class="pipeline">
                     <div class="pipeline-step" v-for="(step, i) in project.workflow" :key="i"
                        :style="{ animationDelay: (i * 0.1) + 's' }">
                        <div class="step-connector" v-if="i < project.workflow.length - 1"></div>
                        <div class="step-badge" :style="{ background: project.gradient }">{{ i + 1 }}</div>
                        <span class="step-text">{{ step }}</span>
                     </div>
                  </div>
               </div>

               <!-- Challenges -->
               <div class="project-challenges">
                  <h4 class="section-title-sm">
                     <i class="fas fa-puzzle-piece"></i>
                     Challenges Solved
                  </h4>
                  <ul class="challenges-list">
                     <li v-for="challenge in project.challenges" :key="challenge">
                        <span class="check-icon"><i class="fas fa-check"></i></span>
                        {{ challenge }}
                     </li>
                  </ul>
               </div>

               <!-- Tools -->
               <div class="project-tools">
                  <div class="tool-tag" v-for="tool in project.tools" :key="tool"
                     :style="{ '--tool-color': project.glowColor }">
                     {{ tool }}
                  </div>
               </div>

               <!-- CTA -->
               <a href="#" class="project-cta" :style="{ color: project.glowColor }">
                  <span>View on GitHub</span>
                  <i class="fas fa-arrow-right"></i>
               </a>
            </div>
         </div>
      </div>
   </section>
</template>

<script setup>
import { onMounted, ref } from 'vue'

const activeProject = ref(-1)

const projects = [
   {
      title: 'Smart Inventory DevOps Platform',
      description: 'A production-grade microservices inventory management system with full CI/CD automation and cloud deployment.',
      icon: 'fas fa-boxes',
      gradient: 'linear-gradient(135deg, #00d4ff, #3b82f6)',
      glowColor: '#00d4ff',
      type: 'Full Stack DevOps',
      featured: true,
      architecture: 'Microservices architecture with separate services for inventory, orders, and notifications. Each service runs in its own Docker container communicating through REST APIs with automated health checks.',
      workflow: [
         'Code Push',
         'Jenkins Build',
         'Docker Image',
         'Registry Push',
         'AWS Deploy',
      ],
      challenges: [
         'Multi-service orchestration with Docker Compose',
         'Automated testing in CI pipeline',
         'Zero-downtime deployments on AWS',
         'Environment-specific configuration management',
      ],
      tools: ['Docker', 'Jenkins', 'AWS EC2', 'GitHub', 'Python', 'Nginx'],
   },
   {
      title: 'CI/CD Automation Pipeline',
      description: 'End-to-end continuous integration and deployment pipeline automating code quality, testing, and production releases.',
      icon: 'fas fa-infinity',
      gradient: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
      glowColor: '#8b5cf6',
      type: 'Pipeline Engineering',
      featured: false,
      architecture: 'Multi-stage pipeline with separate build, test, and deploy stages. GitHub webhooks trigger automatic pipeline execution with staged rollout.',
      workflow: [
         'Git Push',
         'Webhook Trigger',
         'Build & Test',
         'Package',
         'Deploy',
      ],
      challenges: [
         'Pipeline parallelization for faster builds',
         'Secure secrets management',
         'Rollback automation on failures',
         'Multi-branch deployment strategies',
      ],
      tools: ['Jenkins', 'GitHub Actions', 'Docker', 'Bash', 'YAML'],
   },
   {
      title: 'Dockerized Microservices App',
      description: 'Multi-container application demonstrating containerization best practices with Docker Compose orchestration.',
      icon: 'fab fa-docker',
      gradient: 'linear-gradient(135deg, #10b981, #00d4ff)',
      glowColor: '#10b981',
      type: 'Containerization',
      featured: false,
      architecture: 'Multi-container environment with frontend, backend API, database, and reverse proxy. Docker Compose manages the entire stack with networking and volumes.',
      workflow: [
         'Compose Define',
         'Image Build',
         'Network Setup',
         'Volume Config',
         'Stack Deploy',
      ],
      challenges: [
         'Container networking and service discovery',
         'Data persistence with Docker volumes',
         'Image optimization for faster builds',
         'Health checks and auto-restart policies',
      ],
      tools: ['Docker', 'Docker Compose', 'Nginx', 'Python', 'PostgreSQL'],
   },
   {
      title: 'Kubernetes Deployment Project',
      description: 'Application orchestration and scalability using Kubernetes with automated scaling, self-healing, and rolling updates.',
      icon: 'fas fa-dharmachakra',
      gradient: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
      glowColor: '#ec4899',
      type: 'Orchestration',
      featured: false,
      architecture: 'Kubernetes cluster with Deployments, Services, Ingress controllers, and Horizontal Pod Autoscalers for dynamic scaling based on metrics.',
      workflow: [
         'K8s Manifest',
         'Deployment',
         'Service Mesh',
         'Auto-Scale',
         'Monitor',
      ],
      challenges: [
         'Pod scheduling and resource management',
         'Service mesh configuration',
         'Horizontal Pod Autoscaling tuning',
         'Rolling update strategies without downtime',
      ],
      tools: ['Kubernetes', 'Docker', 'kubectl', 'Helm', 'Prometheus'],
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
      { threshold: 0.05 }
   )
   document.querySelectorAll('#projects .animate-on-scroll').forEach(el => observer.observe(el))
})
</script>

<style scoped>
.projects-section {
   padding: var(--section-padding);
   position: relative;
}

.projects-grid {
   display: grid;
   grid-template-columns: repeat(2, 1fr);
   gap: 28px;
}

/* === Project Card === */
.project-card {
   background: var(--gradient-card);
   border: 1px solid var(--border-color);
   border-radius: var(--radius-xl);
   padding: 36px;
   transition: all 0.5s cubic-bezier(0.25, 0.8, 0.25, 1);
   position: relative;
   overflow: hidden;
   display: flex;
   flex-direction: column;
}

.project-card:hover {
   border-color: rgba(0, 212, 255, 0.25);
   transform: translateY(-10px) scale(1.01);
   box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5), 0 0 40px rgba(0, 212, 255, 0.12);
   background: linear-gradient(145deg, rgba(17, 24, 39, 1), rgba(20, 28, 47, 0.9));
}

.project-card.featured {
   grid-column: 1 / -1;
}

/* Animated border */
.card-border {
   position: absolute;
   inset: -1px;
   border-radius: var(--radius-xl);
   background: var(--border-grad);
   z-index: 0;
   opacity: 0;
   transition: opacity 0.5s;
   padding: 2px;
   -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
   mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
   -webkit-mask-composite: xor;
   mask-composite: exclude;
}

.project-card:hover .card-border {
   opacity: 0.6;
}

.card-accent {
   position: absolute;
   top: 0;
   left: 0;
   right: 0;
   height: 3px;
}

.card-bg-glow {
   position: absolute;
   top: -50%;
   right: -30%;
   width: 60%;
   height: 100%;
   background: radial-gradient(ellipse, var(--glow-color), transparent 70%);
   opacity: 0;
   transition: opacity 0.5s;
   filter: blur(60px);
   pointer-events: none;
}

.project-card:hover .card-bg-glow {
   opacity: 0.2;
}

/* === Header === */
.project-header {
   display: flex;
   align-items: center;
   gap: 14px;
   margin-bottom: 20px;
}

.project-icon {
   width: 56px;
   height: 56px;
   display: flex;
   align-items: center;
   justify-content: center;
   border-radius: var(--radius-lg);
   color: #fff;
   font-size: 1.4rem;
   transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.project-card:hover .project-icon {
   transform: scale(1.1) rotate(-5deg);
}

.project-meta {
   flex: 1;
}

.project-type {
   font-family: var(--font-mono);
   font-size: 0.72rem;
   font-weight: 600;
   text-transform: uppercase;
   letter-spacing: 2px;
}

.project-links {
   display: flex;
   gap: 8px;
}

.project-link {
   width: 40px;
   height: 40px;
   display: flex;
   align-items: center;
   justify-content: center;
   background: rgba(255, 255, 255, 0.04);
   border: 1px solid var(--border-color);
   border-radius: var(--radius-sm);
   color: var(--text-muted);
   font-size: 1rem;
   transition: all var(--transition-spring);
}

.project-link:hover {
   color: var(--accent-cyan);
   border-color: var(--border-glow);
   transform: translateY(-3px) scale(1.1);
   box-shadow: var(--shadow-cyan);
}

/* === Content === */
.project-title {
   font-family: var(--font-primary);
   font-size: 1.4rem;
   font-weight: 800;
   color: var(--text-primary);
   margin-bottom: 10px;
   transition: all 0.3s;
}

.project-card:hover .project-title {
   color: var(--accent-cyan);
   text-shadow: 0 0 20px rgba(0, 212, 255, 0.2);
}

.project-description {
   font-size: 0.95rem;
   color: var(--text-secondary);
   line-height: 1.8;
   margin-bottom: 24px;
}

/* === Section Titles === */
.section-title-sm {
   font-family: var(--font-primary);
   font-size: 0.88rem;
   font-weight: 700;
   color: var(--text-primary);
   margin-bottom: 12px;
   display: flex;
   align-items: center;
   gap: 8px;
}

.section-title-sm i {
   font-size: 0.8rem;
}

.project-architecture .section-title-sm i {
   color: var(--accent-blue);
}

.project-workflow .section-title-sm i {
   color: var(--accent-green);
}

.project-challenges .section-title-sm i {
   color: var(--accent-orange);
}

.project-architecture,
.project-workflow,
.project-challenges {
   margin-bottom: 20px;
}

.arch-text {
   font-size: 0.85rem;
   color: var(--text-muted);
   line-height: 1.7;
   padding-left: 12px;
   border-left: 2px solid var(--border-color);
   transition: all 0.3s;
}

.project-card:hover .arch-text {
   border-left-color: var(--accent-cyan);
   color: var(--text-secondary);
}

/* === Pipeline === */
.pipeline {
   display: flex;
   flex-wrap: wrap;
   gap: 0;
}

.pipeline-step {
   display: flex;
   align-items: center;
   gap: 8px;
   position: relative;
}

.step-connector {
   position: absolute;
   right: -12px;
   top: 50%;
   transform: translateY(-50%);
   width: 16px;
   height: 2px;
   background: rgba(255, 255, 255, 0.1);
   z-index: 0;
}

.step-connector::after {
   content: '';
   position: absolute;
   right: 0;
   top: 50%;
   transform: translateY(-50%);
   width: 0;
   height: 0;
   border-left: 4px solid rgba(255, 255, 255, 0.15);
   border-top: 3px solid transparent;
   border-bottom: 3px solid transparent;
}

.pipeline-step {
   padding: 6px 12px 6px 6px;
   margin-right: 14px;
   margin-bottom: 8px;
   background: rgba(255, 255, 255, 0.02);
   border: 1px solid var(--border-color);
   border-radius: var(--radius-full);
   transition: all 0.3s;
}

.pipeline-step:hover {
   border-color: var(--border-glow);
   background: rgba(0, 212, 255, 0.04);
   transform: translateY(-2px);
}

.step-badge {
   width: 22px;
   height: 22px;
   display: flex;
   align-items: center;
   justify-content: center;
   border-radius: 50%;
   color: #fff;
   font-size: 0.65rem;
   font-weight: 700;
   flex-shrink: 0;
}

.step-text {
   font-size: 0.78rem;
   color: var(--text-secondary);
   font-weight: 500;
   white-space: nowrap;
}

/* === Challenges === */
.challenges-list {
   display: flex;
   flex-direction: column;
   gap: 8px;
}

.challenges-list li {
   display: flex;
   align-items: flex-start;
   gap: 10px;
   font-size: 0.85rem;
   color: var(--text-muted);
   line-height: 1.6;
   transition: all 0.3s;
}

.challenges-list li:hover {
   color: var(--text-secondary);
   transform: translateX(4px);
}

.check-icon {
   width: 20px;
   height: 20px;
   display: flex;
   align-items: center;
   justify-content: center;
   background: rgba(245, 158, 11, 0.1);
   border-radius: 50%;
   color: var(--accent-orange);
   font-size: 0.6rem;
   flex-shrink: 0;
   margin-top: 2px;
}

/* === Tools === */
.project-tools {
   display: flex;
   flex-wrap: wrap;
   gap: 6px;
   margin-bottom: 20px;
   margin-top: auto;
   padding-top: 20px;
}

.tool-tag {
   padding: 5px 14px;
   background: rgba(0, 212, 255, 0.06);
   border: 1px solid rgba(0, 212, 255, 0.12);
   border-radius: var(--radius-full);
   font-family: var(--font-mono);
   font-size: 0.75rem;
   font-weight: 500;
   color: var(--accent-cyan);
   transition: all 0.3s;
}

.tool-tag:hover {
   background: rgba(0, 212, 255, 0.12);
   border-color: var(--tool-color);
   transform: translateY(-2px);
   box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
}

/* === CTA === */
.project-cta {
   display: inline-flex;
   align-items: center;
   gap: 8px;
   font-family: var(--font-primary);
   font-size: 0.9rem;
   font-weight: 600;
   transition: all var(--transition-normal);
}

.project-cta i {
   transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.project-cta:hover {
   gap: 14px;
}

.project-cta:hover i {
   transform: translateX(6px);
}

/* === Responsive === */
@media (max-width: 900px) {
   .projects-grid {
      grid-template-columns: 1fr;
   }

   .project-card.featured {
      grid-column: 1;
   }
}

@media (max-width: 480px) {
   .project-card {
      padding: 24px;
   }

   .pipeline {
      flex-direction: column;
   }

   .step-connector {
      display: none;
   }
}
</style>
