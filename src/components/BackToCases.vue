<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <RouterLink
      class="back-to-cases"
      :to="{ name: 'home' }"
  >
    <span aria-hidden="true">←</span>
    Все кейсы
  </RouterLink>
</template>

<style scoped>
.back-to-cases {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  color: var(--back-link-color, #70685f);
  text-underline-offset: 4px;
}

.back-to-cases:focus-visible {
  outline: 3px solid var(--back-link-accent, #a25238);
  outline-offset: 4px;
}

@media (hover: hover) {
  .back-to-cases:hover {
    color: var(--back-link-accent, #a25238);
  }
}
</style>