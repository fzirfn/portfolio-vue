<template>
  <section class="hero">
    <div class="container hero-container">
      <div class="hero-grid">
        <!-- Left Content -->
        <div class="hero-text-col">
          <!-- Status Badge / Eyebrow -->
          <div class="hero-badge">
            <span class="badge-text">Available for Projects</span>
          </div>

          <!-- Headline (2 lines max) -->
          <h1 class="hero-title">
            Crafting high-performance<br/>
            <span class="text-accent">web & mobile platforms</span>
          </h1>

          <!-- Description (under 20 words, no em-dashes) -->
          <p class="hero-desc">
            I am Irfan Rohimi, a software developer building robust web applications and mobile experiences with high engineering precision.
          </p>

          <!-- CTA Group (visible without scroll) -->
          <div class="hero-actions">
            <Magnetic>
              <a href="#projects" class="btn hero-cta-primary">
                Selected Projects
                <svg class="btn-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M2 8H14M14 8L8 2M14 8L8 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </a>
            </Magnetic>

            <Magnetic>
              <a href="#contact" class="btn btn-outline hero-cta-secondary">
                Get in Touch
              </a>
            </Magnetic>
          </div>

          <!-- Social Links -->
          <div class="hero-socials">
            <a href="https://github.com/fzirfn" target="_blank" rel="noreferrer" class="social-icon" aria-label="GitHub">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
              </svg>
            </a>
            <a href="https://www.linkedin.com/in/irfan-rohimi-1496a8319/" target="_blank" rel="noreferrer" class="social-icon" aria-label="LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                <rect x="2" y="9" width="4" height="12"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
            </a>
            <a href="mailto:fzirfan512@gmail.com" class="social-icon" aria-label="Email">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2"/>
                <path d="m22 7-10 6L2 7"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- Right: Profile Image Frame -->
        <div class="hero-image-col">
          <div class="image-frame">
            <div class="image-container">
              <img 
                src="/assets/images/irfan-profile-crop.png" 
                alt="Irfan Rohimi" 
                class="profile-image"
              />
              <div class="image-overlay-gradient"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import Magnetic from './Magnetic.vue';
</script>

<style scoped>
.hero {
  position: relative;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
  background: var(--bg-primary);
  padding-top: 72px; /* Header height offset */
  padding-bottom: 3.5rem;
}

.hero-container {
  position: relative;
  z-index: 2;
}

/* Main grid */
.hero-grid {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 5rem;
  align-items: center;
}

@media (max-width: 992px) {
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 3.5rem;
    text-align: center;
  }
}

/* Left Column */
.hero-text-col {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

@media (max-width: 992px) {
  .hero-text-col {
    align-items: center;
  }
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.35rem 0.8rem;
  border: 1px solid var(--border-color);
  background: rgba(255, 255, 255, 0.02);
  border-radius: var(--radius-standard, 6px);
  width: fit-content;
}

.badge-text {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-secondary);
  font-weight: 500;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1.05;
  color: var(--text-primary);
}

.text-accent {
  color: var(--accent-light);
}

@media (min-width: 1400px) {
  .hero-title { font-size: 4rem; }
}

@media (max-width: 768px) {
  .hero-title { font-size: 2.5rem; }
}

.hero-desc {
  font-size: 1.05rem;
  color: var(--text-secondary);
  font-weight: 400;
  line-height: 1.6;
  max-width: 520px;
}

/* Actions */
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
}

.hero-cta-primary {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.btn-arrow {
  transition: transform 0.3s var(--transition-smooth);
}

.hero-cta-primary:hover .btn-arrow {
  transform: translate(2px, -2px);
}

/* Social Links */
.hero-socials {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-top: 0.5rem;
}

.social-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: var(--radius-standard, 6px);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  transition: all 0.3s var(--transition-smooth);
}

.social-icon:hover {
  border-color: var(--text-primary);
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.04);
  transform: translateY(-1px);
}

/* Right Column - Image */
.hero-image-col {
  display: flex;
  justify-content: center;
  align-items: center;
}

@media (max-width: 992px) {
  .hero-image-col {
    order: -1;
  }
}

.image-frame {
  position: relative;
  width: 100%;
  max-width: 300px;
  aspect-ratio: 4 / 5;
}

.image-container {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-standard, 6px);
  background: var(--bg-secondary);
}

.profile-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(100%);
  transition: all 0.8s var(--transition-smooth);
}

.image-frame:hover .profile-image {
  filter: grayscale(0%);
  transform: scale(1.02);
}

.image-overlay-gradient {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(5,5,8,0.4) 0%, transparent 40%);
  pointer-events: none;
}
</style>