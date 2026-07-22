<template>
  <section id="experience" class="section experience-section" v-reveal>
    <div class="container">
      <div class="section-header reveal-child">
        <h2 class="section-title">
          Professional Journey
        </h2>

        <div class="filter-tabs">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="filter = tab.id"
            :class="['filter-btn', { active: filter === tab.id }]"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>

      <div class="timeline-wrapper">
        <div class="timeline-track"></div>

        <div class="timeline-items">
          <TransitionGroup name="timeline">
            <div v-for="item in filteredItems" :key="item.id" class="timeline-item reveal-child">
              <!-- Left Side: Time column -->
              <div class="timeline-time-col">
                <span class="timeline-date">{{ item.date }}</span>
                <span class="timeline-type">{{ item.type }}</span>
              </div>
              
              <!-- Right Side: Content info column -->
              <div class="timeline-info-col">
                <h4 class="timeline-title">{{ item.title }}</h4>
                <div class="timeline-org">{{ item.organization }}</div>
                <p v-if="item.description" class="timeline-desc">{{ item.description }}</p>
                <div v-if="item.skills.length > 0" class="timeline-skills">
                  <span v-for="skill in item.skills" :key="skill" class="badge-mono">{{ skill }}</span>
                </div>
              </div>
            </div>
          </TransitionGroup>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

type ItemType = 'work' | 'education' | 'internship';
type FilterType = 'all' | 'work' | 'education' | 'internship';

interface TimelineItem {
  id: number;
  type: ItemType;
  title: string;
  organization: string;
  date: string;
  description: string;
  skills: string[];
}

const timelineData: TimelineItem[] = [
  {
    id: 1, type: 'work',
    title: 'IT and Software Developer',
    organization: 'KLVTech Sdn Bhd.',
    date: 'Dec 2025 - Present',
    description: 'Focused on developing and maintaining modern web applications using the TALL stack and React.',
    skills: ['Laravel', 'React', 'MySQL']
  },
  {
    id: 2, type: 'work',
    title: 'K-Youth Graduate Development Program',
    organization: 'Aisling Consulting Sdn Bhd.',
    date: 'June 2025 - Nov 2025',
    description: 'Intensive training and development program focusing on professional skills and technical proficiency in full-stack development.',
    skills: ['Professional Skills']
  },
  {
    id: 3, type: 'internship',
    title: 'Software Developer Internship',
    organization: 'Jomsoft Sdn Bhd.',
    date: 'Sept 2024 - March 2025',
    description: 'Assisted in building custom enterprise applications with modular architectures.',
    skills: ['Angular', 'PHP', 'MongoDB', 'Loopback']
  },
  {
    id: 4, type: 'education',
    title: 'Bachelor of Information Technology',
    organization: 'Universiti Teknologi MARA (UiTM)',
    date: 'Oct 2022 - March 2025',
    description: 'Specialized in Software Engineering and Application Development.',
    skills: ['CGPA: 3.51']
  },
  {
    id: 5, type: 'internship',
    title: 'IT Support and Web Developer Internship',
    organization: 'University Malaysia Kelantan (UMK)',
    date: 'Aug 2021 - March 2023',
    description: 'Built university resource tracking and supported local IT web infrastructure.',
    skills: ['Vanilla PHP', 'MySQL']
  },
  {
    id: 6, type: 'education',
    title: 'Diploma in Science Computer',
    organization: 'Universiti Teknologi MARA (UiTM)',
    date: 'Oct 2019 - March 2022',
    description: 'Core computer science curriculum including data structures, algorithms, and databases.',
    skills: ['CGPA: 3.51']
  },
  {
    id: 7, type: 'education',
    title: 'Sijil Pelajaran Malaysia',
    organization: 'Maahad Amir Indra Petra',
    date: 'Jan 2017 - Dec 2018',
    description: 'Secondary education focusing on science and mathematics.',
    skills: []
  }
];

const filter = ref<FilterType>('all');

const tabs = [
  { id: 'all' as FilterType, label: 'All' },
  { id: 'work' as FilterType, label: 'Work' },
  { id: 'internship' as FilterType, label: 'Internship' },
  { id: 'education' as FilterType, label: 'Education' }
];

const filteredItems = computed(() => {
  if (filter.value === 'all') return timelineData;
  return timelineData.filter(item => item.type === filter.value);
});
</script>

<style scoped>
.experience-section {
  background-color: var(--bg-primary);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 2rem;
}

@media (max-width: 768px) {
  .section-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1.5rem;
  }
}

.filter-tabs {
  display: flex;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  padding: 0.25rem;
  border-radius: var(--radius-standard, 6px);
  align-items: center;
  gap: 0.25rem;
}

.filter-btn {
  background: transparent;
  border: none;
  font-family: var(--font-mono);
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-weight: 500;
  color: var(--text-secondary);
  padding: 0.5rem 1rem;
  cursor: pointer;
  border-radius: calc(var(--radius-standard, 6px) - 2px);
  transition: all 0.3s var(--transition-smooth);
  white-space: nowrap;
}

.filter-btn:hover {
  color: var(--text-primary);
}

.filter-btn.active {
  background: var(--accent);
  color: white;
  font-weight: 600;
}

.timeline-wrapper {
  position: relative;
  max-width: 850px;
  margin: 0 auto;
  padding-left: 2.5rem;
}

@media (max-width: 576px) {
  .timeline-wrapper {
    padding-left: 1.5rem;
  }
}

.timeline-track {
  position: absolute;
  left: 0;
  top: 6px;
  bottom: 6px;
  width: 1px;
  background: var(--border-color);
}

.timeline-items {
  display: flex;
  flex-direction: column;
  gap: 4rem;
}

.timeline-item {
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 2.5rem;
  position: relative;
  transition: all 0.3s var(--transition-smooth);
}

@media (max-width: 768px) {
  .timeline-item {
    grid-template-columns: 1fr;
    gap: 0.75rem;
  }
}

.timeline-time-col {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.timeline-date {
  font-family: var(--font-body);
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--text-primary);
}

.timeline-type {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent-light);
  font-weight: 500;
}

.timeline-info-col {
  display: flex;
  flex-direction: column;
}

.timeline-title {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 0.25rem;
  color: var(--text-primary);
  letter-spacing: -0.01em;
  line-height: 1.2;
}

.timeline-org {
  font-family: var(--font-heading);
  font-size: 0.8125rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-weight: 500;
  color: var(--text-secondary);
  margin-bottom: 0.75rem;
}

.timeline-desc {
  font-size: 0.95rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 1rem;
  max-width: 560px;
}

.timeline-skills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.timeline-skills .badge-mono {
  padding: 0.25rem 0.5rem;
  font-size: 0.6rem;
}

.timeline-enter-active,
.timeline-leave-active {
  transition: all 0.4s var(--transition-smooth);
}

.timeline-enter-from {
  opacity: 0;
  transform: translateY(12px);
}

.timeline-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}

.timeline-move {
  transition: transform 0.4s var(--transition-smooth);
}
</style>