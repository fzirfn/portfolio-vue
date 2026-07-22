<template>
  <div ref="magneticRef" class="magnetic-wrapper" @mousemove="handleMove" @mouseleave="handleLeave">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const magneticRef = ref<HTMLElement | null>(null);

const handleMove = (e: MouseEvent) => {
  const el = magneticRef.value;
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const x = e.clientX - rect.left - rect.width / 2;
  const y = e.clientY - rect.top - rect.height / 2;
  
  el.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px)`;
};

const handleLeave = () => {
  const el = magneticRef.value;
  if (!el) return;
  el.style.transform = 'translate(0, 0)';
};
</script>

<style scoped>
.magnetic-wrapper {
  display: inline-flex;
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  will-change: transform;
}
</style>