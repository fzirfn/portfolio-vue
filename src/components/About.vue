<template>
  <section id="about" class="section about-section" v-reveal>
    <div class="container">
      <div class="section-header reveal-child">
        <h2 class="section-title">
          Engineering with Intent
        </h2>
      </div>

      <div class="bio-grid reveal-child">
        <div class="bio-lead">
          <p>
            I am a software developer with a strong foundation in building modern web applications 
            and digital experiences. I focus on creating solutions that are not only functional, 
            but also intuitive and meaningful for users.
          </p>
        </div>
        <div class="bio-support">
          <p>
            With hands-on experience from professional work and real-world projects, I build 
            systems that require careful planning, problem-solving, and attention to detail. 
            I value writing clean, maintainable code and approaching every project with structure.
          </p>
        </div>
      </div>

      <div class="bento-grid">
        <!-- Card 1: Frontend Systems (Asymmetric interior split + interactive component widget) -->
        <div class="bento-card card-frontend col-span-2 reveal-child">
          <div class="bento-inner bento-split-layout">
            <div class="split-info">
              <span class="card-eyebrow">Interface Engineering</span>
              <h3 class="bento-title">Frontend Systems</h3>
              <p class="bento-desc">
                Crafting responsive web layouts with structured stylesheet architectures.
              </p>
              <div class="bento-skills">
                <span v-for="skill in frontendSkills" :key="skill" class="badge-mono">{{ skill }}</span>
              </div>
            </div>
            
            <!-- Interactive UI element inside card -->
            <div class="split-visual">
              <div class="mini-ui-widget">
                <div class="widget-header">
                  <span class="widget-dot"></span>
                  <span class="widget-title">Core Theme</span>
                </div>
                <div class="widget-body">
                  <div class="theme-row">
                    <span class="theme-label">Light Mode</span>
                    <button 
                      class="widget-toggle" 
                      :class="{ active: isLightActive }" 
                      @click="isLightActive = !isLightActive"
                      aria-label="Toggle theme light mode"
                    >
                      <span class="toggle-circle"></span>
                    </button>
                  </div>
                  <div class="theme-row">
                    <span class="theme-label">Fluid Motion</span>
                    <button 
                      class="widget-toggle" 
                      :class="{ active: isMotionActive }" 
                      @click="isMotionActive = !isMotionActive"
                      aria-label="Toggle theme fluid motion"
                    >
                      <span class="toggle-circle"></span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Card 2: Backend Architecture (Console logger aesthetic) -->
        <div class="bento-card card-backend reveal-child">
          <div class="bento-inner console-layout">
            <div class="console-header">
              <span class="console-label">Server Status</span>
              <span class="console-indicator">200 OK</span>
            </div>
            
            <div class="console-logs">
              <div class="log-line"><span class="log-method">GET</span> /api/auth <span class="log-time">8ms</span></div>
              <div class="log-line"><span class="log-method">POST</span> /api/query <span class="log-time">14ms</span></div>
              <div class="log-line"><span class="log-method">GET</span> /api/health <span class="log-time">4ms</span></div>
            </div>

            <div class="console-footer">
              <h3 class="bento-title">Backend Architecture</h3>
              <p class="bento-desc">
                Designing secure APIs, robust databases, and modular server-side architectures.
              </p>
            </div>
          </div>
        </div>

        <!-- Card 3: Mobile Applications (Simulated mobile screen mockup) -->
        <div class="bento-card card-mobile reveal-child">
          <div class="bento-inner mobile-layout">
            <!-- Simulated Mobile Screen -->
            <div class="mobile-frame">
              <div class="mobile-status-bar">
                <span class="status-time">9:41</span>
                <span class="status-icon">5G</span>
              </div>
              <div class="mobile-app-body">
                <div class="app-card"></div>
                <div class="app-line"></div>
                <div class="app-line short"></div>
              </div>
            </div>

            <div class="mobile-footer">
              <h3 class="bento-title">Mobile Applications</h3>
              <p class="bento-desc">
                Building native and cross-platform mobile apps for Android and iOS systems.
              </p>
            </div>
          </div>
        </div>

        <!-- Card 4: Workflow & Tools (2-Column split list) -->
        <div class="bento-card card-tools col-span-2 reveal-child">
          <div class="bento-inner tools-layout">
            <div class="tools-info">
              <span class="card-eyebrow">Environments</span>
              <h3 class="bento-title">Workflow & Tools</h3>
              <p class="bento-desc">
                Utilizing containerization, version control, and design prototyping tools.
              </p>
            </div>
            
            <div class="tools-list">
              <div class="tool-item">
                <span class="tool-num">01</span>
                <div class="tool-meta">
                  <span class="tool-name">Git</span>
                  <span class="tool-type">Version Control</span>
                </div>
              </div>
              <div class="tool-item">
                <span class="tool-num">02</span>
                <div class="tool-meta">
                  <span class="tool-name">Docker</span>
                  <span class="tool-type">Containers</span>
                </div>
              </div>
              <div class="tool-item">
                <span class="tool-num">03</span>
                <div class="tool-meta">
                  <span class="tool-name">Figma</span>
                  <span class="tool-type">Prototyping</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const isLightActive = ref(false);
const isMotionActive = ref(true);

const frontendSkills = ["React", "TypeScript", "TailwindCSS", "HTML", "Vue"];
</script>

<style scoped>
.about-section {
  z-index: 2;
}

.bio-grid {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 4rem;
  margin-bottom: 4.5rem;
}

@media (max-width: 768px) {
  .bio-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
    margin-bottom: 3rem;
  }
}

.bio-lead p {
  font-size: 1.25rem;
  font-weight: 400;
  line-height: 1.6;
  color: var(--text-primary);
}

@media (max-width: 768px) {
  .bio-lead p { font-size: 1.15rem; }
}

.bio-support p {
  font-size: 0.95rem;
  font-weight: 400;
  line-height: 1.7;
  color: var(--text-secondary);
}

.bento-card {
  border: 1px solid var(--border-color);
  background: var(--bg-secondary);
  border-radius: var(--radius-standard, 6px);
  overflow: hidden;
  height: 100%;
  min-height: 320px;
  transition: border-color 0.3s var(--transition-smooth), transform 0.3s var(--transition-smooth);
}

.bento-card:hover {
  border-color: var(--border-hover);
  transform: translateY(-2px);
}

.bento-inner {
  padding: 2.25rem;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.bento-title {
  font-size: 1.15rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  letter-spacing: -0.01em;
  color: var(--text-primary);
}

.bento-desc {
  font-size: 0.875rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 1.25rem;
}

.card-eyebrow {
  font-family: var(--font-mono);
  font-size: 0.6rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent-light);
  margin-bottom: 0.5rem;
  display: block;
}

.bento-skills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: auto;
}

/* Bento Grid Spanning */
.col-span-2 {
  grid-column: span 2;
}

@media (max-width: 768px) {
  .col-span-2 {
    grid-column: span 1;
  }
}

/* ==========================================================================
   CARD SPECIFIC LAYOUTS (Redesigned Custom Bento Cards)
   ========================================================================== */

/* 1. Frontend Split Layout */
.bento-split-layout {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 2rem;
  align-items: center;
}

@media (max-width: 576px) {
  .bento-split-layout {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
}

.split-info {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.split-visual {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
}

.mini-ui-widget {
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-standard, 6px);
  width: 100%;
  max-width: 180px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.widget-header {
  padding: 0.5rem 0.75rem;
  background: var(--bg-tertiary);
  border-bottom: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.widget-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent-light);
}

.widget-title {
  font-family: var(--font-mono);
  font-size: 0.6rem;
  text-transform: uppercase;
  color: var(--text-secondary);
}

.widget-body {
  padding: 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.theme-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.theme-label {
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.widget-toggle {
  width: 28px;
  height: 16px;
  border-radius: 99px;
  background: var(--bg-tertiary);
  border: 1px solid var(--border-color);
  position: relative;
  cursor: pointer;
  padding: 0;
  transition: background 0.3s;
}

.widget-toggle.active {
  background: var(--accent);
  border-color: var(--accent);
}

.toggle-circle {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--text-primary);
  transition: transform 0.3s var(--transition-smooth);
}

.widget-toggle.active .toggle-circle {
  transform: translateX(12px);
}

/* 2. Backend Console Layout */
.console-layout {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.5rem;
}

.console-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.35rem 0.75rem;
  background: rgba(255,255,255,0.02);
  border-radius: 4px;
  border: 1px solid var(--border-color);
}

.console-label {
  font-family: var(--font-mono);
  font-size: 0.6rem;
  text-transform: uppercase;
  color: var(--text-muted);
}

.console-indicator {
  font-family: var(--font-mono);
  font-size: 0.6rem;
  color: #10b981;
}

.console-logs {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  background: var(--bg-primary);
  padding: 0.75rem;
  border-radius: var(--radius-standard, 6px);
  border: 1px solid var(--border-color);
}

.log-line {
  display: flex;
  justify-content: space-between;
  color: var(--text-secondary);
}

.log-method {
  color: var(--accent-light);
  font-weight: 600;
}

.log-time {
  color: var(--text-muted);
}

.console-footer {
  margin-top: auto;
}

/* 3. Mobile Device Layout */
.mobile-layout {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.5rem;
}

.mobile-frame {
  width: 100%;
  max-width: 140px;
  aspect-ratio: 9 / 13;
  border: 1px solid var(--border-color);
  background: var(--bg-primary);
  border-radius: 12px;
  margin: 0 auto;
  overflow: hidden;
  padding: 0.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
}

.mobile-status-bar {
  display: flex;
  justify-content: space-between;
  font-size: 0.45rem;
  font-family: var(--font-mono);
  color: var(--text-muted);
  padding: 0 0.25rem;
}

.mobile-app-body {
  flex: 1;
  background: var(--bg-secondary);
  border-radius: 8px;
  border: 1px solid var(--border-color);
  padding: 0.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.app-card {
  width: 100%;
  height: 24px;
  background: var(--bg-tertiary);
  border-radius: 4px;
  border: 1px solid var(--border-color);
}

.app-line {
  width: 100%;
  height: 3px;
  background: var(--border-color);
  border-radius: 2px;
}

.app-line.short {
  width: 60%;
}

.mobile-footer {
  margin-top: auto;
}

/* 4. Tools 2-Column List Layout */
.tools-layout {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 2rem;
  align-items: center;
}

@media (max-width: 576px) {
  .tools-layout {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
}

.tools-info {
  display: flex;
  flex-direction: column;
}

.tools-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.tool-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.5rem 0.75rem;
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-standard, 6px);
}

.tool-num {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  color: var(--accent-light);
}

.tool-meta {
  display: flex;
  flex-direction: column;
}

.tool-name {
  font-family: var(--font-heading);
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-primary);
}

.tool-type {
  font-size: 0.65rem;
  color: var(--text-secondary);
}

/* Background Diversity Hover Shifts */

.card-backend {
  background-image: 
    linear-gradient(to right, rgba(255, 255, 255, 0.015) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.015) 1px, transparent 1px);
  background-size: 20px 20px;
  transition: background-position 0.6s var(--transition-smooth);
}

.card-backend:hover {
  background-position: 4px 4px;
}

.card-mobile {
  background: linear-gradient(135deg, rgba(79, 70, 229, 0.04) 0%, var(--bg-secondary) 60%);
  transition: background 0.5s var(--transition-smooth);
}

.card-mobile:hover {
  background: linear-gradient(135deg, rgba(79, 70, 229, 0.08) 0%, var(--bg-secondary) 50%);
}

.card-tools {
  background: var(--bg-tertiary);
}
</style>