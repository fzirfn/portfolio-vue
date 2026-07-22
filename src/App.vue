<template>
  <div class="app-root">
    <Navbar />
    <main>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Contact />
    </main>
    <footer class="app-footer">
      <div class="container footer-inner">
        <p class="footer-copy">&copy; {{ currentYear }} Irfan Rohimi. All rights reserved.</p>
      </div>
    </footer>

    <!-- Magnetic Scroll to Top Button -->
    <Magnetic v-show="showScrollTop" class="scroll-top-wrapper">
      <button 
        class="scroll-top-btn" 
        @click="scrollToTop" 
        aria-label="Scroll to top"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="m18 15-6-6-6 6"/>
        </svg>
      </button>
    </Magnetic>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import Navbar from './components/Navbar.vue';
import Hero from './components/Hero.vue';
import About from './components/About.vue';
import Experience from './components/Experience.vue';
import Projects from './components/Projects.vue';
import Contact from './components/Contact.vue';
import Magnetic from './components/Magnetic.vue';

const currentYear = new Date().getFullYear();
const showScrollTop = ref(false);

const checkScroll = () => {
  showScrollTop.value = window.scrollY > 400;
};

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

onMounted(() => {
  window.addEventListener('scroll', checkScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener('scroll', checkScroll);
});
</script>

<style scoped>
.app-root {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--bg-primary);
}

main {
  flex: 1;
}

.app-footer {
  padding: 2.5rem 0;
  border-top: 1px solid var(--border-color);
  background: var(--bg-primary);
  position: relative;
  z-index: 10;
}

.footer-inner {
  display: flex;
  justify-content: center;
  align-items: center;
}

.footer-copy {
  font-size: 0.8125rem;
  color: var(--text-muted);
  font-weight: 400;
}

/* Scroll To Top Wrapper and Button Styles */
.scroll-top-wrapper {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  z-index: 99;
}

@media (max-width: 768px) {
  .scroll-top-wrapper {
    bottom: 1.5rem;
    right: 1.5rem;
  }
}

.scroll-top-btn {
  width: 2.75rem;
  height: 2.75rem;
  border-radius: var(--radius-standard, 6px);
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s var(--transition-smooth);
  box-shadow: var(--card-shadow);
}

.scroll-top-btn:hover {
  color: var(--text-primary);
  border-color: var(--border-hover);
  background: var(--bg-elevated);
}

@media (max-width: 768px) {
  .scroll-top-btn {
    width: 2.5rem;
    height: 2.5rem;
  }
}
</style>