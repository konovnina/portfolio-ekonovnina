<script setup>
const previousJobs = [
  {
    period: '2019–2021',
    company: 'Айтигенио',
    description: 'Преподавала Scratch, HTML и CSS детям и взрослым.',
  },
  {
    period: '2015–2020',
    company: 'МТС',
    description: 'Работала в поддержке, оценивала обращения, обрабатывала претензии, обучала сотрудников.',
  },
  {
    period: '2014–2015',
    company: 'Поддержка X-Cart',
    description: 'Помогала англоязычным пользователям интернет-магазинов решать технические проблемы.',
  },
]
</script>

<template>
  <section id="experience" class="home-experience" aria-labelledby="experience-title">
    <h2 id="experience-title" class="home-experience__title">Где я работала</h2>

    <div class="home-experience__featured">
      <div>
        <h3>GetCourse</h3>
        <p class="home-experience__period">2021–2026</p>
      </div>

      <div class="home-experience__details">
        <p>
          <strong>Вёрстка и разработка интерфейсов</strong><br />
          Создавала лендинги и кастомизировала страницы платформы на HTML, CSS и JavaScript.

        </p>
        <p>
          <strong>Руководство группой · с 2023 года</strong><br />
          Распределяла задачи, участвовала в найме и обучении.
          В команде было до пяти человек, включая меня.
        </p>
        <p>
          Продолжала писать код: за 2024 год выполнила
          <strong>100 клиентских и маркетинговых задач</strong>.
        </p>
      </div>
    </div>

    <div class="home-experience__previous">
      <h3>Ранее</h3>

      <ul class="home-experience__jobs">
        <li v-for="job in previousJobs" :key="job.company">
          <span class="home-experience__period">{{ job.period }}</span>
          <strong>{{ job.company }}</strong>
          <span>{{ job.description }}</span>
        </li>
      </ul>
    </div>

    <div class="home-experience__education">
      <h3>Образование</h3>
      <div>
        <strong>Ульяновский государственный технический университет</strong>
        <p class="home-experience__period">
          Информатика и вычислительная техника · Бакалавр, 2018
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.home-experience {
  margin-top: clamp(40px, 7vw, 80px);
}

.home-experience h3,
.home-experience p {
  margin: 0;
}

.home-experience__title {
  display: flex;
  align-items: center;
  gap: clamp(12px, 3vw, 32px);
  margin: 0 0 28px;
  font: 400 clamp(1.75rem, 3vw, 2.5rem) / 1.1 Georgia, 'Times New Roman', serif;
}

.home-experience__title::after {
  flex: 1;
  height: 1px;
  background: var(--home-border);
  content: '';
}

.home-experience__featured,
.home-experience__previous,
.home-experience__education {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 3fr);
  align-items: start;
  gap: 12px clamp(20px, 4vw, 48px);
}

.home-experience__period {
  color: var(--home-muted);
}

.home-experience__details {
  display: grid;
  gap: 16px;
}

.home-experience__previous {
  margin-top: 28px;
  padding-top: 24px;
  border-top: 1px solid var(--home-border);
}

.home-experience__jobs {
  margin: 0;
  padding: 0;
  list-style: none;
}

.home-experience__jobs li {
  display: grid;
  grid-template-columns: 100px minmax(0, 1fr) minmax(0, 2fr);
  gap: 6px 16px;
  padding-bottom: 12px;
}

.home-experience__jobs li + li {
  padding-top: 12px;
  border-top: 1px solid var(--home-border);
}

.home-experience__education {
  margin-top: 24px;
  padding: clamp(18px, 3vw, 28px);
  border-radius: 16px;
  background: var(--home-card-bg);
}

.home-experience__education h3 {
  font: 400 1.5rem / 1.2 Georgia, 'Times New Roman', serif;
}

@media (max-width: 760px) {
  .home-experience__featured,
  .home-experience__previous,
  .home-experience__education,
  .home-experience__jobs li {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>