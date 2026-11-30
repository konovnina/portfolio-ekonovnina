<script setup>
</script>
<template>
  <section id="about" class="home-about" aria-labelledby="about-title">
    <div class="home-about__bio">
      <h2 id="about-title">Обо мне</h2>

      <p>
        Занимаюсь версткой еще со школьных лет. Всегда любила верстку как отдельное направление, а не просто как переходный этап перед "нормальной разработкой".
      </p>
      <p>
        На последнем месте работы руководила группой вёрстки, а также была ведущим верстальщиком в своей команде.
        </p>
      <p>До этого преподавала HTML/CSS в онлайн-школе, выполняла разовые заказы по разработке веб-страниц, а также работала в
        технической поддержке. </p>
      <p>Имею опыт обучения персонала, наставничества и курирования стажеров. Писала инструкции и
        регламенты, проводила вебинары.</p>
    </div>

    <div class="home-about__stack">
      <h3>С чем работаю</h3>

      <dl>
        <dt>Основной стек</dt>
        <dd>
          HTML · CSS · JavaScript<br/>
          SCSS, jQuery, Bootstrap, Tailwind CSS
        </dd>

        <dt>В проектах портфолио</dt>
        <dd>Vue 3 · Vue Router</dd>

        <dt>Инструменты</dt>
        <dd>Git, Figma, Vite, Webpack, Gulp</dd>

      </dl>

      <p class="home-about__note">
        Английский — могу читать документацию и вести переписку.<br/>
        ИИ-инструменты — Claude, Chat GPT.
      </p>
    </div>
  </section>
</template>

<style scoped>
.home-about {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  align-items: start;
  gap: clamp(24px, 5vw, 64px);
  margin-top: clamp(40px, 7vw, 80px);
  padding-top: clamp(28px, 4vw, 48px);
  border-top: 1px solid var(--home-border);
}

.home-about__bio h2 {
  margin: 0 0 20px;
  font: 400 clamp(1.75rem, 3vw, 2.5rem) / 1.1 Georgia, 'Times New Roman', serif;
}

.home-about__bio p {
  max-width: 52ch;
  margin: 0 0 16px;
}

.home-about__bio p:last-child {
  margin-bottom: 0;
}

.home-about__stack {
  position: relative;
  padding: clamp(20px, 3vw, 32px);
  border: 1px solid var(--home-border);
  border-radius: 16px;
  background: var(--home-card-bg);
}

.home-about__stack::after {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 24px;
  height: 24px;
  border-top: 2px solid var(--home-accent);
  border-right: 2px solid var(--home-accent);
  border-top-right-radius: 8px;
  content: '';
  pointer-events: none;
}

.home-about__stack h3 {
  margin: 0 24px 20px 0;
  font-size: 1.375rem;
  line-height: 1.2;
}

.home-about__stack dl {
  margin: 0;
}

.home-about__stack dt {
  color: var(--home-muted);
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.home-about__stack dd {
  margin: 4px 0 0;
}

.home-about__stack dd + dt {
  margin-top: 16px;
}

.home-about__note {
  margin: 20px 0 0;
  padding-top: 16px;
  border-top: 1px solid var(--home-border);
}

@media (max-width: 760px) {
  .home-about {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>