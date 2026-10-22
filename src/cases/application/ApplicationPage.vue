<template>
  <main class="application">
    <div class="application__content">
      <RouterLink
          class="application__back"
          :to="{ name: 'home' }"
      >
        ← К списку кейсов
      </RouterLink>

      <p class="application__eyebrow">Кейс 1 · В разработке</p>
      <h1>Многошаговая форма заявки</h1>
      <p>
        Здесь будет интерфейс из трёх шагов: контакты, задача и проверка ответов.
      </p>
    </div>
  </main>
</template>

<style scoped>
.application {
  min-height: 100vh;
  padding: clamp(24px, 6vw, 80px);
  background: #faf9f6;
  color: #172b35;
  font-family: Arial, sans-serif;
}

.application__content {
  max-width: 1100px;
  margin: 0 auto;
}

.application__back {
  color: #53604a;
  text-underline-offset: 4px;
}

.application__back:focus-visible {
  outline: 3px solid #53604a;
  outline-offset: 4px;
}

.application__eyebrow {
  margin: 64px 0 16px;
  color: #53604a;
  font-weight: 700;
}

h1 {
  margin: 0 0 24px;
  font-size: clamp(36px, 6vw, 64px);
  line-height: 1.1;
}

p {
  max-width: 680px;
  line-height: 1.6;
}
</style>