<template>
  <section id="contact" class="section contact-section" v-reveal>
    <div class="container">
      <div class="contact-grid">
        <!-- Left Column -->
        <div class="contact-info-col reveal-child">
          <h2 class="contact-heading">
            Start a<br/>
            <span class="heading-accent">Conversation</span>
          </h2>
          <p class="contact-intro">
            Whether you are looking to build a new product, scale an existing one, 
            or simply want to connect, my inbox is always open.
          </p>

          <div class="contact-details">
            <div class="detail-item">
              <span class="detail-label">Direct Line</span>
              <Magnetic>
                <a href="mailto:fzirfan512@gmail.com" class="detail-value-link">
                  fzirfan512@gmail.com
                  <svg class="link-icon" width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M1 7H13M13 7L7 1M13 7L7 13" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </a>
              </Magnetic>
            </div>
            <div class="detail-item">
              <span class="detail-label">Location</span>
              <span class="detail-value">Kuala Lumpur, Malaysia</span>
            </div>
          </div>
        </div>

        <!-- Right Column: Contact Form -->
        <div class="contact-form-col reveal-child">
          <form class="contact-form" @submit.prevent="handleSubmit">
            <div class="field-group">
              <div class="field-block">
                <label for="name" class="form-label">Your Name</label>
                <input
                  type="text"
                  id="name"
                  v-model="name"
                  required
                  class="form-input"
                  placeholder="e.g. Faiz Irfan"
                />
              </div>

              <div class="field-block">
                <label for="email" class="form-label">Email Address</label>
                <input
                  type="email"
                  id="email"
                  v-model="email"
                  required
                  class="form-input"
                  placeholder="e.g. name@company.com"
                />
              </div>
            </div>

            <div class="field-block">
              <label for="message" class="form-label">Project Details</label>
              <textarea
                id="message"
                rows="5"
                v-model="message"
                required
                class="form-input form-textarea"
                placeholder="Tell me about what you are building..."
              ></textarea>
            </div>

            <div class="form-action">
              <Magnetic>
                <button
                  type="submit"
                  :disabled="formState !== 'idle'"
                  class="btn submit-btn"
                >
                  <span v-if="formState === 'idle'" class="btn-content">
                    Send Message
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M2 8H14M14 8L8 2M14 8L8 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </span>
                  <span v-else-if="formState === 'sending'" class="btn-content">
                    <span class="spinner"></span>
                    Sending...
                  </span>
                  <span v-else class="btn-content btn-success">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <path d="M3 9L7 13L15 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    Message Sent
                  </span>
                </button>
              </Magnetic>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import Magnetic from './Magnetic.vue';

type FormState = 'idle' | 'sending' | 'success';

const formState = ref<FormState>('idle');
const name = ref('');
const email = ref('');
const message = ref('');

const handleSubmit = () => {
  if (!name.value || !email.value || !message.value) return;
  formState.value = 'sending';
  setTimeout(() => {
    formState.value = 'success';
    setTimeout(() => {
      formState.value = 'idle';
      name.value = '';
      email.value = '';
      message.value = '';
    }, 3000);
  }, 1500);
};
</script>

<style scoped>
.contact-section {
  position: relative;
  overflow: hidden;
}

.contact-grid {
  display: grid;
  grid-template-columns: 5fr 6fr;
  gap: 5rem;
  align-items: start;
}

@media (max-width: 992px) {
  .contact-grid {
    grid-template-columns: 1fr;
    gap: 3.5rem;
  }
}

/* Left Info */
.contact-info-col {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.contact-heading {
  font-size: 3rem;
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1.0;
  text-transform: uppercase;
  color: var(--text-primary);
}

@media (max-width: 768px) {
  .contact-heading { font-size: 2.25rem; }
}

.heading-accent {
  color: var(--accent-light);
}

.contact-intro {
  font-size: 1.05rem;
  color: var(--text-secondary);
  font-weight: 400;
  line-height: 1.6;
  max-width: 440px;
}

.contact-details {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-top: 0.5rem;
}

.detail-item {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.detail-label {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-muted);
  font-weight: 600;
}

.detail-value {
  font-size: 1.05rem;
  font-weight: 500;
  color: var(--text-primary);
}

.detail-value-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.05rem;
  font-weight: 500;
  color: var(--text-primary);
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 0.15rem;
  text-decoration: none;
  transition: all 0.3s var(--transition-smooth);
}

.detail-value-link:hover {
  color: var(--accent-light);
  border-bottom-color: var(--accent);
}

.link-icon {
  transition: transform 0.3s var(--transition-smooth);
}

.detail-value-link:hover .link-icon {
  transform: translate(2px, -2px);
}

/* Right Form */
.contact-form-col {
  width: 100%;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.field-group {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

@media (max-width: 576px) {
  .field-group {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
}

.field-block {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-label {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-secondary);
  font-weight: 600;
}

.form-input {
  display: block;
  width: 100%;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-standard, 6px);
  padding: 0.75rem 1rem;
  font-family: var(--font-body);
  font-size: 0.95rem;
  color: var(--text-primary);
  outline: none;
  transition: border-color 0.3s var(--transition-smooth);
  resize: none;
}

.form-input::placeholder {
  color: var(--text-muted);
}

.form-input:focus {
  border-color: var(--accent);
  background: var(--bg-tertiary);
}

.form-textarea {
  min-height: 120px;
}

.form-action {
  padding-top: 0.5rem;
}

.submit-btn {
  width: 100%;
  max-width: 240px;
  height: 3rem;
}

.btn-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.btn-success {
  color: #22c55e;
}

.spinner {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255,255,255,0.2);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>