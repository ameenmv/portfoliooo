<template>
   <footer class="footer">
      <div class="footer-glow"></div>
      <div class="container">
         <div class="footer-top">
            <div class="footer-brand">
               <a href="#hero" class="footer-logo">
                  <span class="logo-bracket">&lt;</span>
                  <span class="logo-text">AH</span>
                  <span class="logo-slash">/</span>
                  <span class="logo-bracket">&gt;</span>
               </a>
               <p class="footer-tagline">Cloud & DevOps Engineer building scalable infrastructure and automated
                  deployment systems.</p>
               <div class="footer-status">
                  <span class="status-live"></span>
                  Available for opportunities
               </div>
            </div>

            <div class="footer-links">
               <h4 class="footer-heading">Navigation</h4>
               <a v-for="link in navLinks" :key="link.href" :href="link.href">
                  <i :class="link.icon"></i>
                  {{ link.label }}
               </a>
            </div>

            <div class="footer-connect">
               <h4 class="footer-heading">Connect</h4>
               <div class="social-icons">
                  <a href="https://github.com/" target="_blank" rel="noopener" class="social-icon" id="footer-github"
                     title="GitHub">
                     <i class="fab fa-github"></i>
                  </a>
                  <a href="https://linkedin.com/" target="_blank" rel="noopener" class="social-icon"
                     id="footer-linkedin" title="LinkedIn">
                     <i class="fab fa-linkedin-in"></i>
                  </a>
                  <a href="mailto:ahmed@example.com" class="social-icon" id="footer-email" title="Email">
                     <i class="fas fa-envelope"></i>
                  </a>
               </div>
               <div class="footer-tech-stack">
                  <span class="tech-item" v-for="tech in footerTech" :key="tech">{{ tech }}</span>
               </div>
            </div>
         </div>

         <div class="footer-bottom">
            <p class="copyright">
               <span class="copy-code">&lt;/&gt;</span>
               Designed & Built by <span class="copy-name">Ahmed Hamed</span> © {{ currentYear }}
            </p>
            <!-- <p class="footer-tech-line">
               <i class="fab fa-vuejs"></i> Vue.js
               <span class="dot">•</span>
               <i class="fas fa-bolt"></i> Vite
               <span class="dot">•</span>
               Deployed with ❤️
            </p> -->
         </div>
      </div>
   </footer>
</template>

<script setup>
const currentYear = new Date().getFullYear()

const navLinks = [
   { href: '#about', label: 'About', icon: 'fas fa-user' },
   { href: '#skills', label: 'Skills', icon: 'fas fa-code' },
   { href: '#projects', label: 'Projects', icon: 'fas fa-rocket' },
   { href: '#journey', label: 'Journey', icon: 'fas fa-road' },
   { href: '#certifications', label: 'Certifications', icon: 'fas fa-certificate' },
   { href: '#contact', label: 'Contact', icon: 'fas fa-envelope' },
]

const footerTech = ['AWS', 'Docker', 'K8s', 'Terraform', 'Jenkins']
</script>

<style scoped>
.footer {
   padding: 60px 0 30px;
   background: var(--bg-secondary);
   border-top: 1px solid var(--border-color);
   position: relative;
   overflow: hidden;
}

.footer-glow {
   position: absolute;
   top: -100px;
   left: 50%;
   transform: translateX(-50%);
   width: 600px;
   height: 200px;
   background: radial-gradient(ellipse, rgba(0, 212, 255, 0.05), transparent 70%);
   pointer-events: none;
}

.footer-top {
   display: grid;
   grid-template-columns: 1.5fr 1fr 1fr;
   gap: 40px;
   margin-bottom: 40px;
   padding-bottom: 40px;
   border-bottom: 1px solid var(--border-color);
}

.footer-logo {
   font-family: var(--font-mono);
   font-size: 1.5rem;
   font-weight: 700;
   display: inline-flex;
   align-items: center;
   gap: 2px;
   margin-bottom: 12px;
   transition: all 0.3s;
}

.footer-logo:hover {
   transform: scale(1.05);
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

.footer-tagline {
   font-size: 0.88rem;
   color: var(--text-muted);
   max-width: 320px;
   line-height: 1.7;
   margin-bottom: 16px;
}

.footer-status {
   display: inline-flex;
   align-items: center;
   gap: 8px;
   padding: 6px 14px;
   background: rgba(16, 185, 129, 0.08);
   border: 1px solid rgba(16, 185, 129, 0.15);
   border-radius: var(--radius-full);
   font-size: 0.78rem;
   color: var(--accent-green);
   font-weight: 500;
}

.status-live {
   width: 6px;
   height: 6px;
   border-radius: 50%;
   background: var(--accent-green);
   box-shadow: 0 0 8px var(--accent-green);
   animation: pulse-glow 2s ease-in-out infinite;
}

.footer-heading {
   font-family: var(--font-primary);
   font-size: 0.85rem;
   font-weight: 700;
   color: var(--text-primary);
   margin-bottom: 16px;
   text-transform: uppercase;
   letter-spacing: 2px;
}

.footer-links {
   display: flex;
   flex-direction: column;
   gap: 10px;
}

.footer-links a {
   font-size: 0.88rem;
   color: var(--text-muted);
   transition: all 0.3s;
   display: flex;
   align-items: center;
   gap: 8px;
}

.footer-links a i {
   font-size: 0.75rem;
   width: 16px;
   color: var(--text-muted);
   transition: color 0.3s;
}

.footer-links a:hover {
   color: var(--accent-cyan);
   transform: translateX(4px);
}

.footer-links a:hover i {
   color: var(--accent-cyan);
}

.social-icons {
   display: flex;
   gap: 10px;
   margin-bottom: 20px;
}

.social-icon {
   width: 44px;
   height: 44px;
   display: flex;
   align-items: center;
   justify-content: center;
   background: rgba(255, 255, 255, 0.03);
   border: 1px solid var(--border-color);
   border-radius: var(--radius-md);
   color: var(--text-muted);
   font-size: 1.1rem;
   transition: all var(--transition-spring);
}

.social-icon:hover {
   color: var(--accent-cyan);
   border-color: var(--border-glow);
   transform: translateY(-4px) scale(1.1);
   box-shadow: var(--shadow-cyan);
}

.footer-tech-stack {
   display: flex;
   flex-wrap: wrap;
   gap: 6px;
}

.tech-item {
   padding: 3px 10px;
   background: rgba(0, 212, 255, 0.06);
   border: 1px solid rgba(0, 212, 255, 0.1);
   border-radius: var(--radius-full);
   font-family: var(--font-mono);
   font-size: 0.68rem;
   color: var(--text-muted);
}

.footer-bottom {
   text-align: center;
}

.copyright {
   font-size: 0.88rem;
   color: var(--text-muted);
   margin-bottom: 8px;
}

.copy-code {
   font-family: var(--font-mono);
   color: var(--accent-cyan);
}

.copy-name {
   color: var(--text-primary);
   font-weight: 600;
}

.footer-tech-line {
   font-size: 0.78rem;
   color: var(--text-muted);
   opacity: 0.6;
   display: flex;
   align-items: center;
   justify-content: center;
   gap: 6px;
}

.footer-tech-line i {
   color: var(--accent-green);
}

.dot {
   opacity: 0.3;
}

@media (max-width: 768px) {
   .footer-top {
      grid-template-columns: 1fr;
      text-align: center;
   }

   .footer-tagline {
      margin: 0 auto 16px;
   }

   .footer-status {
      margin-bottom: 10px;
   }

   .footer-links {
      align-items: center;
   }

   .social-icons {
      justify-content: center;
   }

   .footer-tech-stack {
      justify-content: center;
   }
}
</style>
