<template>
   <Transition name="fade-up">
      <button v-if="visible" class="scroll-to-top" @click="scrollToTop" id="scroll-to-top-btn"
         aria-label="Scroll to top">
         <i class="fas fa-chevron-up"></i>
         <div class="scroll-progress-ring">
            <svg viewBox="0 0 36 36">
               <path class="ring-bg" d="M18 2.0845
              a 15.9155 15.9155 0 0 1 0 31.831
              a 15.9155 15.9155 0 0 1 0 -31.831" />
               <path class="ring-fill" :stroke-dasharray="`${scrollProgress}, 100`" d="M18 2.0845
              a 15.9155 15.9155 0 0 1 0 31.831
              a 15.9155 15.9155 0 0 1 0 -31.831" />
            </svg>
         </div>
      </button>
   </Transition>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const visible = ref(false)
const scrollProgress = ref(0)

const handleScroll = () => {
   visible.value = window.scrollY > 500

   const docHeight = document.documentElement.scrollHeight - window.innerHeight
   scrollProgress.value = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0
}

const scrollToTop = () => {
   window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
   window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
   window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.scroll-to-top {
   position: fixed;
   bottom: 30px;
   right: 30px;
   width: 50px;
   height: 50px;
   display: flex;
   align-items: center;
   justify-content: center;
   background: var(--bg-card);
   border: 1px solid var(--border-color);
   border-radius: 50%;
   color: var(--accent-cyan);
   font-size: 1rem;
   cursor: pointer;
   z-index: 999;
   transition: all var(--transition-normal);
}

.scroll-to-top:hover {
   transform: translateY(-4px);
   box-shadow: var(--shadow-cyan);
   border-color: var(--accent-cyan);
}

.scroll-progress-ring {
   position: absolute;
   inset: -3px;
}

.scroll-progress-ring svg {
   width: 100%;
   height: 100%;
   transform: rotate(-90deg);
}

.ring-bg {
   fill: none;
   stroke: var(--border-color);
   stroke-width: 2;
}

.ring-fill {
   fill: none;
   stroke: var(--accent-cyan);
   stroke-width: 2;
   stroke-linecap: round;
   transition: stroke-dasharray 0.1s;
}

/* Transition */
.fade-up-enter-active,
.fade-up-leave-active {
   transition: all 0.3s ease;
}

.fade-up-enter-from,
.fade-up-leave-to {
   opacity: 0;
   transform: translateY(20px);
}
</style>
