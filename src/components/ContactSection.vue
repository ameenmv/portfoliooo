<template>
   <section id="contact" class="contact-section">
      <div class="container">
         <div class="section-header">
            <div class="section-label">Let's Connect</div>
            <h2 class="section-title">Get in Touch</h2>
            <p class="section-subtitle">Open for internships, junior DevOps roles, and cloud engineering positions.</p>
         </div>

         <div class="contact-grid">
            <!-- Contact Info -->
            <div class="contact-info animate-left">
               <div class="info-card">
                  <div class="info-card-glow"></div>
                  <h3 class="info-title">
                     <i class="fas fa-briefcase"></i>
                     Available For
                  </h3>
                  <div class="opportunity-list">
                     <div class="opportunity-item" v-for="(opp, i) in opportunities" :key="opp.title"
                        :style="{ animationDelay: (i * 0.1) + 's' }">
                        <div class="opp-icon" :style="{ background: opp.gradient }">
                           <i :class="opp.icon"></i>
                        </div>
                        <div>
                           <h4 class="opp-title">{{ opp.title }}</h4>
                           <p class="opp-desc">{{ opp.desc }}</p>
                        </div>
                        <i class="fas fa-arrow-right opp-arrow"></i>
                     </div>
                  </div>

                  <div class="contact-channels">
                     <h3 class="channels-title">
                        <i class="fas fa-satellite-dish"></i>
                        Contact Channels
                     </h3>
                     <a v-for="channel in channels" :key="channel.label" :href="channel.href" class="channel-item"
                        target="_blank" rel="noopener">
                        <div class="channel-icon" :style="{ background: channel.gradient }">
                           <i :class="channel.icon"></i>
                        </div>
                        <div class="channel-text">
                           <span class="channel-label">{{ channel.label }}</span>
                           <span class="channel-value">{{ channel.value }}</span>
                        </div>
                        <i class="fas fa-arrow-right channel-arrow"></i>
                     </a>
                  </div>

                  <!-- Schedule badge -->
                  <div class="schedule-badge">
                     <div class="schedule-icon">
                        <i class="fas fa-clock"></i>
                     </div>
                     <div>
                        <span class="schedule-text">Response Time</span>
                        <span class="schedule-value">Within 24 hours</span>
                     </div>
                  </div>
               </div>
            </div>

            <!-- Contact Form -->
            <div class="contact-form-wrapper animate-right">
               <form class="contact-form" @submit.prevent="handleSubmit" id="contact-form">
                  <div class="form-header">
                     <div class="terminal-dots-mini">
                        <span class="dot-mini"></span>
                        <span class="dot-mini"></span>
                        <span class="dot-mini"></span>
                     </div>
                     <span class="form-file">message.sh</span>
                     <span class="form-status">
                        <span class="status-circle"></span>
                        Ready
                     </span>
                  </div>

                  <div class="form-body">
                     <div class="form-group" :class="{ focused: focusedField === 'name', filled: form.name }">
                        <label for="contact-name" class="form-label">
                           <i class="fas fa-user"></i>
                           Name
                        </label>
                        <input type="text" id="contact-name" class="form-input" placeholder="Your full name"
                           v-model="form.name" @focus="focusedField = 'name'" @blur="focusedField = ''" required />
                        <div class="input-glow"></div>
                     </div>

                     <div class="form-group" :class="{ focused: focusedField === 'email', filled: form.email }">
                        <label for="contact-email" class="form-label">
                           <i class="fas fa-envelope"></i>
                           Email
                        </label>
                        <input type="email" id="contact-email" class="form-input" placeholder="your@email.com"
                           v-model="form.email" @focus="focusedField = 'email'" @blur="focusedField = ''" required />
                        <div class="input-glow"></div>
                     </div>

                     <div class="form-group"
                        :class="{ focused: focusedField === 'subject' || dropdownOpen, filled: form.subject }">
                        <label for="contact-subject" class="form-label">
                           <i class="fas fa-tag"></i>
                           Subject
                        </label>
                        <div class="custom-select" :class="{ open: dropdownOpen }">
                           <div class="custom-select-trigger" @click="toggleDropdown" tabindex="0"
                              @keydown.enter="toggleDropdown" @keydown.escape="dropdownOpen = false">
                              <span :class="{ placeholder: !form.subject }">{{ selectedLabel }}</span>
                              <i class="fas fa-chevron-down select-arrow"></i>
                           </div>
                           <div class="custom-select-options">
                              <div class="custom-select-option" v-for="opt in subjectOptions" :key="opt.value"
                                 :class="{ selected: form.subject === opt.value }" @click="selectOption(opt.value)">
                                 <i :class="opt.icon" class="option-icon"></i>
                                 {{ opt.label }}
                                 <i class="fas fa-check option-check" v-if="form.subject === opt.value"></i>
                              </div>
                           </div>
                        </div>
                        <div class="input-glow"></div>
                     </div>

                     <div class="form-group" :class="{ focused: focusedField === 'message', filled: form.message }">
                        <label for="contact-message" class="form-label">
                           <i class="fas fa-terminal"></i>
                           Message
                        </label>
                        <textarea id="contact-message" class="form-input form-textarea"
                           placeholder="Tell me about the opportunity..." rows="5" v-model="form.message"
                           @focus="focusedField = 'message'" @blur="focusedField = ''" required></textarea>
                        <div class="input-glow"></div>
                     </div>

                     <button type="submit" class="form-submit" id="contact-submit" :class="{ sending: isSending }">
                        <span class="submit-content" v-if="!isSending">
                           <i class="fas fa-paper-plane"></i>
                           Send Message
                        </span>
                        <span class="submit-sending" v-else>
                           <i class="fas fa-circle-notch fa-spin"></i>
                           Sending...
                        </span>
                        <span class="submit-glow"></span>
                     </button>
                  </div>
               </form>
            </div>
         </div>
      </div>
   </section>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'

const focusedField = ref('')
const isSending = ref(false)

const form = reactive({
   name: '',
   email: '',
   subject: '',
   message: '',
})

const dropdownOpen = ref(false)

const subjectOptions = [
   { value: 'internship', label: 'Internship Opportunity', icon: 'fas fa-graduation-cap' },
   { value: 'job', label: 'Job Opportunity', icon: 'fas fa-briefcase' },
   { value: 'collaboration', label: 'Collaboration', icon: 'fas fa-handshake' },
   { value: 'other', label: 'Other', icon: 'fas fa-ellipsis-h' },
]

import { computed } from 'vue'

const selectedLabel = computed(() => {
   if (!form.subject) return 'Select a topic'
   const opt = subjectOptions.find(o => o.value === form.subject)
   return opt ? opt.label : 'Select a topic'
})

const toggleDropdown = () => {
   dropdownOpen.value = !dropdownOpen.value
}

const selectOption = (value) => {
   form.subject = value
   dropdownOpen.value = false
}

const opportunities = [
   {
      title: 'Internships',
      desc: 'Cloud & DevOps internship programs',
      icon: 'fas fa-graduation-cap',
      gradient: 'linear-gradient(135deg, #00d4ff, #3b82f6)',
   },
   {
      title: 'Junior DevOps Roles',
      desc: 'Entry-level DevOps engineering positions',
      icon: 'fas fa-briefcase',
      gradient: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
   },
   {
      title: 'Cloud Engineering',
      desc: 'AWS cloud infrastructure positions',
      icon: 'fas fa-cloud',
      gradient: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
   },
]

const channels = [
   {
      label: 'Email',
      value: 'ahmed@example.com',
      href: 'mailto:ahmed@example.com',
      icon: 'fas fa-envelope',
      gradient: 'linear-gradient(135deg, #00d4ff, #3b82f6)',
   },
   {
      label: 'GitHub',
      value: 'github.com/ahmedhamed',
      href: 'https://github.com/',
      icon: 'fab fa-github',
      gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
   },
   {
      label: 'LinkedIn',
      value: 'linkedin.com/in/ahmedhamed',
      href: 'https://linkedin.com/',
      icon: 'fab fa-linkedin-in',
      gradient: 'linear-gradient(135deg, #3b82f6, #00d4ff)',
   },
   {
      label: 'Location',
      value: 'Egypt 🇪🇬',
      href: '#',
      icon: 'fas fa-map-marker-alt',
      gradient: 'linear-gradient(135deg, #10b981, #00d4ff)',
   },
]

const handleSubmit = () => {
   isSending.value = true
   setTimeout(() => {
      isSending.value = false
      alert('Thank you for your message! I will get back to you soon. 🚀')
      form.name = ''
      form.email = ''
      form.subject = ''
      form.message = ''
   }, 1500)
}

onMounted(() => {
   // Close dropdown on click outside
   document.addEventListener('click', (e) => {
      const select = document.querySelector('.custom-select')
      if (select && !select.contains(e.target)) {
         dropdownOpen.value = false
      }
   })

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
   document.querySelectorAll('#contact .animate-left, #contact .animate-right').forEach(el => observer.observe(el))
})
</script>

<style scoped>
.contact-section {
   padding: var(--section-padding);
   position: relative;
   background: linear-gradient(180deg, var(--bg-primary), var(--bg-secondary));
}

.contact-grid {
   display: grid;
   grid-template-columns: 1fr 1fr;
   gap: 40px;
   align-items: start;
}

/* === Info Card === */
.info-card {
   background: var(--gradient-card);
   border: 1px solid var(--border-color);
   border-radius: var(--radius-xl);
   padding: 36px;
   position: relative;
   overflow: hidden;
}

.info-card-glow {
   position: absolute;
   top: -50%;
   left: -50%;
   width: 200%;
   height: 200%;
   background: radial-gradient(circle at 30% 30%, rgba(0, 212, 255, 0.03), transparent 60%);
   pointer-events: none;
}

.info-title,
.channels-title {
   font-family: var(--font-primary);
   font-size: 1.15rem;
   font-weight: 700;
   color: var(--text-primary);
   margin-bottom: 20px;
   display: flex;
   align-items: center;
   gap: 10px;
}

.info-title i,
.channels-title i {
   color: var(--accent-cyan);
}

/* === Opportunities === */
.opportunity-list {
   display: flex;
   flex-direction: column;
   gap: 12px;
   margin-bottom: 32px;
   padding-bottom: 32px;
   border-bottom: 1px solid var(--border-color);
}

.opportunity-item {
   display: flex;
   align-items: center;
   gap: 14px;
   padding: 16px;
   background: rgba(255, 255, 255, 0.02);
   border: 1px solid var(--border-color);
   border-radius: var(--radius-md);
   transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
   cursor: default;
}

.opportunity-item:hover {
   border-color: var(--border-glow);
   background: rgba(0, 212, 255, 0.03);
   transform: translateX(6px);
   box-shadow: var(--shadow-cyan);
}

.opp-icon {
   width: 46px;
   height: 46px;
   display: flex;
   align-items: center;
   justify-content: center;
   border-radius: var(--radius-md);
   color: #fff;
   font-size: 1.1rem;
   flex-shrink: 0;
   transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.opportunity-item:hover .opp-icon {
   transform: scale(1.1) rotate(-5deg);
}

.opp-title {
   font-size: 0.95rem;
   font-weight: 600;
   color: var(--text-primary);
}

.opp-desc {
   font-size: 0.78rem;
   color: var(--text-muted);
}

.opp-arrow {
   margin-left: auto;
   color: var(--text-muted);
   font-size: 0.75rem;
   opacity: 0;
   transform: translateX(-8px);
   transition: all 0.3s;
}

.opportunity-item:hover .opp-arrow {
   opacity: 1;
   transform: translateX(0);
   color: var(--accent-cyan);
}

/* === Channels === */
.channel-item {
   display: flex;
   align-items: center;
   gap: 14px;
   padding: 14px;
   border: 1px solid var(--border-color);
   border-radius: var(--radius-md);
   margin-bottom: 10px;
   transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
   cursor: pointer;
}

.channel-item:hover {
   border-color: var(--border-glow);
   background: rgba(0, 212, 255, 0.03);
   transform: translateX(6px);
}

.channel-icon {
   width: 42px;
   height: 42px;
   display: flex;
   align-items: center;
   justify-content: center;
   border-radius: var(--radius-sm);
   color: #fff;
   font-size: 1rem;
   flex-shrink: 0;
   transition: transform 0.3s;
}

.channel-item:hover .channel-icon {
   transform: scale(1.1);
}

.channel-text {
   flex: 1;
}

.channel-label {
   display: block;
   font-size: 0.72rem;
   color: var(--text-muted);
   text-transform: uppercase;
   letter-spacing: 1px;
}

.channel-value {
   display: block;
   font-size: 0.88rem;
   color: var(--text-secondary);
   font-weight: 500;
}

.channel-arrow {
   color: var(--text-muted);
   font-size: 0.8rem;
   transition: all 0.3s;
   opacity: 0;
   transform: translateX(-8px);
}

.channel-item:hover .channel-arrow {
   opacity: 1;
   transform: translateX(0);
   color: var(--accent-cyan);
}

/* === Schedule Badge === */
.schedule-badge {
   display: flex;
   align-items: center;
   gap: 12px;
   margin-top: 24px;
   padding: 16px;
   background: rgba(0, 212, 255, 0.04);
   border: 1px solid rgba(0, 212, 255, 0.1);
   border-radius: var(--radius-md);
}

.schedule-icon {
   width: 40px;
   height: 40px;
   display: flex;
   align-items: center;
   justify-content: center;
   background: rgba(0, 212, 255, 0.1);
   border-radius: var(--radius-sm);
   color: var(--accent-cyan);
   font-size: 1rem;
}

.schedule-text {
   display: block;
   font-size: 0.72rem;
   color: var(--text-muted);
   text-transform: uppercase;
   letter-spacing: 1px;
}

.schedule-value {
   display: block;
   font-size: 0.95rem;
   color: var(--accent-cyan);
   font-weight: 600;
}

/* === Contact Form === */
.contact-form {
   background: var(--gradient-card);
   border: 1px solid var(--border-color);
   border-radius: var(--radius-xl);
   overflow: hidden;
   transition: box-shadow 0.4s;
}

.contact-form:hover {
   box-shadow: 0 0 40px rgba(0, 212, 255, 0.05);
}

.form-header {
   display: flex;
   align-items: center;
   gap: 12px;
   padding: 14px 20px;
   background: rgba(0, 0, 0, 0.3);
   border-bottom: 1px solid var(--border-color);
}

.terminal-dots-mini {
   display: flex;
   gap: 6px;
}

.dot-mini {
   width: 10px;
   height: 10px;
   border-radius: 50%;
}

.dot-mini:nth-child(1) {
   background: #ef4444;
}

.dot-mini:nth-child(2) {
   background: #f59e0b;
}

.dot-mini:nth-child(3) {
   background: #10b981;
}

.form-file {
   font-family: var(--font-mono);
   font-size: 0.8rem;
   color: var(--text-muted);
   flex: 1;
}

.form-status {
   display: flex;
   align-items: center;
   gap: 6px;
   font-family: var(--font-mono);
   font-size: 0.68rem;
   color: var(--accent-green);
   text-transform: uppercase;
   letter-spacing: 1px;
}

.status-circle {
   width: 6px;
   height: 6px;
   border-radius: 50%;
   background: var(--accent-green);
   box-shadow: 0 0 6px var(--accent-green);
}

.form-body {
   padding: 32px;
}

.form-group {
   margin-bottom: 22px;
   position: relative;
}

.form-label {
   display: flex;
   align-items: center;
   gap: 8px;
   font-family: var(--font-mono);
   font-size: 0.78rem;
   font-weight: 600;
   color: var(--text-muted);
   margin-bottom: 8px;
   text-transform: uppercase;
   letter-spacing: 1px;
   transition: color 0.3s;
}

.form-group.focused .form-label,
.form-group.filled .form-label {
   color: var(--accent-cyan);
}

.form-label i {
   color: var(--text-muted);
   font-size: 0.72rem;
   transition: color 0.3s, transform 0.3s;
}

.form-group.focused .form-label i {
   color: var(--accent-cyan);
   transform: scale(1.15);
}

.form-input {
   width: 100%;
   padding: 14px 18px;
   background: rgba(255, 255, 255, 0.02);
   border: 1px solid var(--border-color);
   border-radius: var(--radius-md);
   color: var(--text-primary);
   font-family: var(--font-body);
   font-size: 0.95rem;
   transition: all 0.3s;
   outline: none;
}

.form-input::placeholder {
   color: var(--text-muted);
   transition: opacity 0.3s;
}

.form-group.focused .form-input::placeholder {
   opacity: 0.5;
}

.form-input:focus {
   border-color: var(--accent-cyan);
   box-shadow: 0 0 0 3px rgba(0, 212, 255, 0.1);
   background: rgba(0, 212, 255, 0.02);
}

.input-glow {
   position: absolute;
   bottom: 0;
   left: 50%;
   transform: translateX(-50%);
   width: 0;
   height: 2px;
   background: var(--gradient-cyan-blue);
   border-radius: 1px;
   transition: width 0.4s ease;
}

.form-group.focused .input-glow {
   width: 100%;
}

/* === Custom Select Dropdown === */
.custom-select {
   position: relative;
   z-index: 10;
}

.custom-select-trigger {
   width: 100%;
   padding: 14px 18px;
   background: rgba(255, 255, 255, 0.02);
   border: 1px solid var(--border-color);
   border-radius: var(--radius-md);
   color: var(--text-primary);
   font-family: var(--font-body);
   font-size: 0.95rem;
   cursor: pointer;
   display: flex;
   align-items: center;
   justify-content: space-between;
   transition: all 0.3s;
   outline: none;
}

.custom-select-trigger:hover {
   border-color: rgba(0, 212, 255, 0.3);
}

.custom-select.open .custom-select-trigger {
   border-color: var(--accent-cyan);
   box-shadow: 0 0 0 3px rgba(0, 212, 255, 0.1);
   background: rgba(0, 212, 255, 0.02);
}

.custom-select-trigger .placeholder {
   color: var(--text-muted);
}

.select-arrow {
   font-size: 0.7rem;
   color: var(--text-muted);
   transition: transform 0.3s, color 0.3s;
}

.custom-select.open .select-arrow {
   transform: rotate(180deg);
   color: var(--accent-cyan);
}

.custom-select-options {
   position: absolute;
   top: calc(100% + 6px);
   left: 0;
   right: 0;
   background: #111827;
   border: 1px solid rgba(0, 212, 255, 0.15);
   border-radius: var(--radius-md);
   overflow: hidden;
   box-shadow: 0 12px 40px rgba(0, 0, 0, 0.6), 0 0 20px rgba(0, 212, 255, 0.08);
   opacity: 0;
   visibility: hidden;
   transform: translateY(-8px);
   transition: all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.custom-select.open .custom-select-options {
   opacity: 1;
   visibility: visible;
   transform: translateY(0);
}

.custom-select-option {
   display: flex;
   align-items: center;
   gap: 12px;
   padding: 13px 18px;
   color: var(--text-secondary);
   font-size: 0.92rem;
   cursor: pointer;
   transition: all 0.2s;
   border-bottom: 1px solid rgba(255, 255, 255, 0.03);
}

.custom-select-option:last-child {
   border-bottom: none;
}

.custom-select-option:hover {
   background: rgba(0, 212, 255, 0.08);
   color: var(--text-primary);
   padding-left: 22px;
}

.custom-select-option.selected {
   background: rgba(0, 212, 255, 0.1);
   color: var(--accent-cyan);
}

.option-icon {
   font-size: 0.8rem;
   color: var(--text-muted);
   width: 18px;
   text-align: center;
   transition: color 0.2s;
}

.custom-select-option:hover .option-icon,
.custom-select-option.selected .option-icon {
   color: var(--accent-cyan);
}

.option-check {
   margin-left: auto;
   font-size: 0.7rem;
   color: var(--accent-cyan);
}

.form-textarea {
   resize: vertical;
   min-height: 120px;
}

.form-submit {
   width: 100%;
   padding: 16px;
   background: var(--gradient-cyan-blue);
   border: none;
   border-radius: var(--radius-md);
   color: #fff;
   font-family: var(--font-primary);
   font-size: 1rem;
   font-weight: 700;
   cursor: pointer;
   display: flex;
   align-items: center;
   justify-content: center;
   gap: 10px;
   transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
   position: relative;
   overflow: hidden;
}

.form-submit:hover {
   transform: translateY(-3px);
   box-shadow: 0 8px 30px rgba(0, 212, 255, 0.35);
}

.form-submit.sending {
   background: var(--bg-glass);
   box-shadow: none;
   transform: none;
}

.submit-content,
.submit-sending {
   display: flex;
   align-items: center;
   gap: 10px;
}

.submit-glow {
   position: absolute;
   inset: 0;
   background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.15), transparent);
   transform: translateX(-100%);
   transition: transform 0.6s;
}

.form-submit:hover .submit-glow {
   transform: translateX(100%);
}

@media (max-width: 900px) {
   .contact-grid {
      grid-template-columns: 1fr;
   }
}

@media (max-width: 480px) {
   .info-card {
      padding: 24px;
   }

   .form-body {
      padding: 20px;
   }
}
</style>
