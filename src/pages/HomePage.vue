<template>
  <main class="home">
    <div class="home__content">
      <p class="home__eyebrow">Портфолио верстальщика</p>
      <h1>Интерфейсные задачи</h1>
      <p class="home__intro">
        Отдельные кейсы с работающими интерфейсами.
      </p>

      <ul class="home__cases">
        <li>
          <RouterLink
              class="home__case-link"
              :to="{ name: 'application' }"
          >
            <span>
              <strong>Многошаговая форма заявки</strong>
              <span class="home__case-description">
                Поля, валидация, переходы между шагами и проверка ответов.
              </span>
            </span>
            <span aria-hidden="true">↗</span>
          </RouterLink>
        </li>
        <li>
          <RouterLink
              class="home__case-link"
              :to="{ name: 'orders' }"
          >
    <span>
      <strong>Таблица заказов</strong>
      <span class="home__case-description">
        Работа с заказами: поиск, фильтры, сортировка и массовые действия.
      </span>
    </span>
            <span aria-hidden="true">↗</span>
          </RouterLink>
        </li>
        <li>
          <RouterLink
              class="home__case-link"
              :to="{ name: 'catalog' }"
          >
    <span>
      <strong>Каталог товаров</strong>
      <span class="home__case-description">
        Сетка товаров, фильтры, сортировка и добавление в корзину.
      </span>
    </span>
            <span aria-hidden="true">↗</span>
          </RouterLink>
        </li>
        <li>
          <RouterLink
              class="home__case-link"
              :to="{ name: 'configurator' }"
          >
    <span>
      <strong>Конфигуратор тарифа</strong>
      <span class="home__case-description">
        Выбор тарифа, дополнительные возможности и расчёт стоимости.
      </span>
    </span>
            <span aria-hidden="true">↗</span>
          </RouterLink>
        </li>
      </ul>
    </div>
  </main>
</template>

<style scoped>
.home {
  min-height: 100vh;
  padding: clamp(24px, 6vw, 80px);
  background: #f7f6f2;
  color: #172b35;
  font-family: Arial, sans-serif;
}

.home__content {
  max-width: 900px;
  margin: 0 auto;
}

.home__eyebrow {
  margin: 0 0 32px;
  color: #53604a;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

h1 {
  margin: 0;
  font-size: clamp(36px, 6vw, 64px);
  line-height: 1.1;
}

.home__intro {
  max-width: 620px;
  margin: 24px 0 56px;
  font-size: 18px;
  line-height: 1.6;
}

.home__cases {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 16px;
}

.home__case-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 24px;
  border: 1px solid #ccd0c7;
  border-radius: 12px;
  color: inherit;
  text-decoration: none;
}

.home__case-link:hover {
  border-color: #53604a;
}

.home__case-link:focus-visible {
  outline: 3px solid #53604a;
  outline-offset: 4px;
}

.home__case-link strong,
.home__case-description {
  display: block;
}

.home__case-description {
  margin-top: 8px;
  color: #4f5c63;
  line-height: 1.5;
}
</style>