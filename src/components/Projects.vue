<template>
  <section id="projects" class="section projects-section" v-reveal>
    <div class="container">
      <div class="section-header reveal-child">
        <h2 class="section-title">
          Selected Projects
        </h2>
      </div>

      <div class="projects-grid">
        <a
          v-for="project in projects"
          :key="project.id"
          :href="project.link"
          class="project-card reveal-child"
        >
          <div class="project-img-wrapper">
            <img :src="project.image" :alt="project.title" class="project-img" />
          </div>

          <div class="project-details">
            <div class="project-meta">
              <span class="project-title">{{ project.title }}</span>
              <span class="project-category">{{ project.category }}</span>
            </div>
            <div class="project-arrow">
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                <path d="M4 16L16 4M16 4H7M16 4V13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
          </div>
        </a>
      </div>

      <div class="projects-footer reveal-child">
        <Magnetic>
          <a href="https://github.com/fzirfn" target="_blank" rel="noreferrer" class="github-cta">
            View Github Repository
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 7H13M13 7L7 1M13 7L7 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>
        </Magnetic>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import Magnetic from './Magnetic.vue';

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  link: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "E-Commerce Mobile Application",
    category: "React Native / Node.js",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800&auto=format&fit=crop",
    link: "#"
  },
  {
    id: 2,
    title: "Enterprise Finance Dashboard",
    category: "Next.js / TailwindCSS",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    link: "#"
  },
  {
    id: 3,
    title: "Collaborative Task Management",
    category: "Laravel / React",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=800&auto=format&fit=crop",
    link: "#"
  },
  {
    id: 4,
    title: "Generative AI Platform Interface",
    category: "Vue.js / OpenAI API",
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=800&auto=format&fit=crop",
    link: "#"
  }
];
</script>

<style scoped>
.projects-section {
  background-color: var(--bg-primary);
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2.5rem 2rem;
  margin-bottom: 4rem;
}

@media (max-width: 768px) {
  .projects-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}

.project-card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  text-decoration: none;
  group: true;
}

.project-img-wrapper {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: var(--radius-standard, 6px);
  border: 1px solid var(--border-color);
  background: var(--bg-secondary);
}

.project-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(100%);
  transition: all 0.6s var(--transition-smooth);
}

.project-card:hover .project-img {
  filter: grayscale(0%);
  transform: scale(1.015);
}

.project-card:hover .project-img-wrapper {
  border-color: var(--border-hover);
}

.project-details {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 0.25rem 0.5rem;
}

.project-meta {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.project-title {
  font-family: var(--font-heading);
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--text-primary);
  transition: color 0.3s;
}

.project-card:hover .project-title {
  color: var(--accent-light);
}

.project-category {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-secondary);
}

.project-arrow {
  color: var(--text-muted);
  transition: transform 0.3s var(--transition-smooth), color 0.3s;
}

.project-card:hover .project-arrow {
  color: var(--text-primary);
  transform: translate(2px, -2px);
}

.projects-footer {
  display: flex;
  justify-content: center;
  margin-top: 1rem;
}

.github-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1.25rem;
  font-family: var(--font-heading);
  font-size: 0.8125rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-standard, 6px);
  text-decoration: none;
  transition: all 0.3s var(--transition-smooth);
}

.github-cta:hover {
  border-color: var(--text-primary);
  background: rgba(255, 255, 255, 0.04);
}

.github-cta svg {
  transition: transform 0.3s var(--transition-smooth);
}

.github-cta:hover svg {
  transform: translate(2px, -2px);
}
</style>