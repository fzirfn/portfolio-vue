<template>
  <header :class="['navbar', { 'is-scrolled': isScrolled }]">
    <div class="container navbar-container">
      <!-- Logo -->
      <a href="#" class="logo-link">
        <div class="logo-mark">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="24" height="24" rx="4" stroke="currentColor" stroke-width="2"/>
            <path d="M9 14L13 18L19 10" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <span class="logo-text">IRFAN</span>
      </a>

      <!-- Desktop Navigation -->
      <nav class="nav-links">
        <a
          v-for="item in menuItems"
          :key="item.href"
          :href="item.href"
          :class="['nav-link', { active: activeSection === item.href.slice(1) }]"
        >
          <span class="nav-label">{{ item.label }}</span>
          <span class="nav-underline"></span>
        </a>
      </nav>

      <!-- Right Actions -->
      <div class="nav-actions">
        <button class="theme-toggle-btn" @click="toggleTheme" :aria-label="'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' theme'">
          <!-- Sun Icon (visible in dark theme) -->
          <svg v-if="theme === 'dark'" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="4"/>
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
          </svg>
          <!-- Moon Icon (visible in light theme) -->
          <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
          </svg>
        </button>

        <a href="#contact" class="nav-cta">
          <span>Get in Touch</span>
          <svg class="cta-arrow" width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M1 7H13M13 7L7 1M13 7L7 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>

        <button class="menu-toggle" @click="toggleMenu" :aria-label="isMenuOpen ? 'Close menu' : 'Open menu'">
          <span class="menu-bar" :class="{ open: isMenuOpen }"></span>
        </button>
      </div>
    </div>

    <!-- Mobile Overlay -->
    <Transition name="menu-fade">
      <div v-if="isMenuOpen" class="mobile-overlay" @click.self="closeMenu">
        <div class="mobile-menu">
          <a
            v-for="item in menuItems"
            :key="'m-' + item.href"
            :href="item.href"
            class="mobile-link"
            @click="closeMenu"
          >
            <span class="mobile-label">{{ item.label }}</span>
          </a>
          <a href="#contact" class="mobile-cta btn" @click="closeMenu">Get in Touch</a>
        </div>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

const isScrolled = ref(false);
const isMenuOpen = ref(false);
const activeSection = ref('home');

const menuItems = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#projects' },
  { label: 'Contact', href: '#contact' }
];

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
  document.body.style.overflow = isMenuOpen.value ? 'hidden' : '';
};

const closeMenu = () => {
  isMenuOpen.value = false;
  document.body.style.overflow = '';
};

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50;

  const sections = ['about', 'experience', 'projects', 'contact'];
  let current = 'home';
  for (const id of sections) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= 200) {
      current = id;
    }
  }
  activeSection.value = current;
};

const theme = ref('dark');

const initTheme = () => {
  const saved = localStorage.getItem('theme');
  if (saved) {
    theme.value = saved;
  } else {
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    theme.value = prefersLight ? 'light' : 'dark';
  }
};

const toggleTheme = () => {
  theme.value = theme.value === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', theme.value);
  document.documentElement.setAttribute('data-theme', theme.value);
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
  initTheme();
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 72px;
  display: flex;
  align-items: center;
  z-index: 100;
  transition: all 0.5s var(--transition-smooth);
  border-bottom: 1px solid transparent;
}

.navbar.is-scrolled {
  height: 60px;
  background: rgba(5, 5, 8, 0.75);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border-bottom: 1px solid var(--border-color);
}

.navbar-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* Logo */
.logo-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
}

.logo-mark {
  display: flex;
  align-items: center;
  transition: transform 0.5s var(--transition-bounce);
}

.logo-link:hover .logo-mark {
  transform: rotate(-10deg) scale(1.05);
}

.logo-text {
  font-family: var(--font-heading);
  font-weight: 800;
  font-size: 1.125rem;
  letter-spacing: 0.15em;
  color: var(--text-primary);
}

/* Desktop Nav */
.nav-links {
  display: flex;
  gap: 2rem;
}

@media (max-width: 768px) {
  .nav-links { display: none; }
}

.nav-link {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.5rem 0;
  font-size: 0.8125rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-muted);
  font-weight: 500;
  text-decoration: none;
  transition: color 0.3s;
}

.nav-index {
  font-family: var(--font-mono);
  font-size: 0.6rem;
  color: var(--accent);
  transition: color 0.3s;
}

.nav-underline {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 1.5px;
  background: var(--gradient-accent);
  transition: width 0.4s var(--transition-smooth);
}

.nav-link:hover .nav-label,
.nav-link.active .nav-label {
  color: var(--text-primary);
}

.nav-link:hover .nav-underline,
.nav-link.active .nav-underline {
  width: 100%;
}

.nav-link.active .nav-index {
  color: var(--accent-light);
}

/* Right Actions */
.nav-actions {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.nav-cta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1.25rem;
  font-family: var(--font-heading);
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-standard, 6px);
  text-decoration: none;
  transition: all 0.3s var(--transition-smooth);
}

.nav-cta:hover {
  border-color: var(--accent);
  background: var(--accent-glow);
  color: var(--accent-light);
}

.cta-arrow {
  transition: transform 0.3s var(--transition-smooth);
}

.nav-cta:hover .cta-arrow {
  transform: translate(2px, -2px);
}

@media (max-width: 768px) {
  .nav-cta { display: none; }
}

/* Menu Toggle */
.menu-toggle {
  display: none;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  z-index: 101;
}

@media (max-width: 768px) {
  .menu-toggle { display: flex; }
}

.menu-bar {
  display: block;
  width: 20px;
  height: 2px;
  background: var(--text-primary);
  position: relative;
  transition: background 0.3s;
}

.menu-bar::before,
.menu-bar::after {
  content: '';
  position: absolute;
  left: 0;
  width: 100%;
  height: 2px;
  background: var(--text-primary);
  transition: transform 0.3s var(--transition-smooth);
}

.menu-bar::before { top: -6px; }
.menu-bar::after { bottom: -6px; }

.menu-bar.open { background: transparent; }
.menu-bar.open::before { transform: translateY(6px) rotate(45deg); }
.menu-bar.open::after { transform: translateY(-6px) rotate(-45deg); }

/* Mobile Overlay */
.mobile-overlay {
  position: fixed;
  inset: 0;
  background: rgba(5, 5, 8, 0.9);
  backdrop-filter: blur(32px);
  -webkit-backdrop-filter: blur(32px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 99;
}

.mobile-menu {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2.5rem;
  text-align: center;
}

.mobile-link {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
  font-family: var(--font-heading);
  font-size: 2.25rem;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--text-primary);
  text-decoration: none;
  transition: color 0.3s;
}

.mobile-link:hover {
  color: var(--accent-light);
}

.mobile-index {
  font-family: var(--font-mono);
  font-size: 0.875rem;
  color: var(--accent);
}

.mobile-cta {
  width: 200px;
  margin-top: 1rem;
}

/* Transitions */
.menu-fade-enter-active,
.menu-fade-leave-active {
  transition: opacity 0.4s var(--transition-smooth);
}

.menu-fade-enter-from,
.menu-fade-leave-to {
  opacity: 0;
}

/* Theme Toggle Button Styles */
.theme-toggle-btn {
  background: transparent;
  border: none;
  cursor: pointer;
  color: var(--text-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: var(--radius-standard, 6px);
  border: 1px solid var(--border-color);
  transition: all 0.3s var(--transition-smooth);
}

.theme-toggle-btn:hover {
  color: var(--text-primary);
  border-color: var(--text-primary);
  background: rgba(255, 255, 255, 0.04);
}

:root[data-theme="light"] .theme-toggle-btn:hover {
  background: rgba(15, 23, 42, 0.04);
}

.navbar.is-scrolled {
  background: var(--glass-bg);
}
</style>