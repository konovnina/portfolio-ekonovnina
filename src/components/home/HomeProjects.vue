<script setup>
import { reactive } from 'vue'

const imageModules = import.meta.glob(
    '../../assets/projects/*.{webp,jpg,jpeg,png,avif}',
    {
      eager: true,
      query: '?url',
      import: 'default',
    },
)

const previews = Object.fromEntries(
    Object.entries(imageModules).map(([path, url]) => {
      const filename = path.split('/').pop()
      const name = filename.replace(/\.[^.]+$/, '')

      return [name, url]
    }),
)

const loadedHoverPreviews = reactive(new Set())

const projectDefinitions = [
  {
    route: 'application',
    title: 'Многошаговая форма заявки',
    description:
        'Последовательное заполнение полей, валидация, возможность вернуться к предыдущим шагам.',
  },
  {
    route: 'orders',
    title: 'Таблица заказов',
    description:
        'Поиск, фильтрация, сортировка, множественный выбор, возможность применять действия сразу к нескольким заказам.',
  },
  {
    route: 'catalog',
    title: 'Каталог товаров',
    description:
        'Фильтры, сортировка, добавление в корзину.',
  },
  {
    route: 'configurator',
    title: 'Конфигуратор тарифа',
    description:
        'Настройка тарифа с выбором базового плана и дополнительных возможностей, мгновенный пересчет итоговой стоимости.',
  },
  {
    route: 'article',
    title: 'Редакционная статья',
    description:
        'Верстка длинного материала с акцентом на типографику и удобство чтения. Боковое оглавление для быстрого перехода между разделами.',
  },
]

const projects = projectDefinitions.map((project) => ({
  ...project,
  preview: previews[project.route],
  hoverPreview: previews[`${project.route}-hover`],
}))
</script>

<template>
  <section
      id="projects"
      class="home__projects"
      aria-labelledby="projects-title"
  >
    <div class="home__projects-intro">
      <h2 id="projects-title" class="home__projects-title">
        Проекты
      </h2>

      <p class="home__projects-lead">
        Самостоятельные демопроекты: интерактивные интерфейсы
        и&nbsp;работа с&nbsp;вёрсткой.
        Каждый можно открыть и&nbsp;попробовать.
      </p>

      <p class="home__projects-note">
        Коммерческие работы не&nbsp;публикую: они принадлежат клиентам.
        Для портфолио разработала отдельные проекты, чтобы показать
        свои навыки на&nbsp;типовых задачах веб-разработки.
      </p>
    </div>

    <ul class="home__cases">
      <li
          v-for="project in projects"
          :key="project.route"
          class="home__case"
      >
        <RouterLink
            class="home__case-link"
            :to="{ name: project.route }"
            :aria-labelledby="`project-title-${project.route}`"
            :aria-describedby="`project-description-${project.route}`"
        >
          <div
              class="home__case-media"
              :class="{
              'home__case-media--ready':
                loadedHoverPreviews.has(project.route),
            }"
          >
            <img
                class="home__case-preview"
                :src="project.preview"
                alt=""
                width="800"
                height="450"
                loading="lazy"
                decoding="async"
            />

            <img
                v-if="project.hoverPreview"
                class="home__case-preview home__case-preview--hover"
                :src="project.hoverPreview"
                alt=""
                aria-hidden="true"
                width="800"
                height="450"
                loading="lazy"
                decoding="async"
                @load="loadedHoverPreviews.add(project.route)"
                @error="loadedHoverPreviews.delete(project.route)"
            />
          </div>

          <div class="home__case-content">
            <h3
                :id="`project-title-${project.route}`"
                class="home__case-title"
            >
              {{ project.title }}
            </h3>

            <p
                :id="`project-description-${project.route}`"
                class="home__case-description"
            >
              {{ project.description }}
            </p>

            <span class="home__case-open" aria-hidden="true">
              <svg
                  class="home__case-arrow"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  focusable="false"
              >
                <path
                    d="M6 18 18 6M6 6h12v12"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
              </svg>
            </span>
          </div>
        </RouterLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>

.home__projects {
  padding-top: 32px;
}

.home__projects-intro {
  margin-bottom: 28px;
}

.home__projects-title {
  margin: 0 0 16px;
  font-family: Georgia, 'Times New Roman', serif;
  font-weight: 400;
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  line-height: 1.1;
}

.home__projects-lead {
  max-width: 60ch;
  margin: 0;
  color: var(--home-text);
  font-size: clamp(1.0625rem, 2vw, 1.25rem);
  line-height: 1.5;
}

.home__projects-note {
  max-width: 65ch;
  margin: 12px 0 0;
  color: var(--home-muted);
  font-size: 0.9375rem;
  line-height: 1.6;
}

.home__cases {
  display: grid;
  gap: 20px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.home__case {
  min-width: 0;
}

.home__case-link {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  align-items: stretch;
  gap: clamp(20px, 3vw, 28px);

  box-sizing: border-box;
  padding: 22px;

  border: 1px solid var(--home-border);
  border-radius: 16px;
  background: var(--home-card-bg);
  color: var(--home-text);
  text-decoration: none;

  transition: border-color 200ms ease;
}

.home__case-media {
  position: relative;
  align-self: start;
  min-width: 0;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 8px;
  isolation: isolate;
}

.home__case-preview {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;

  transform: scale(1);
  transition: transform 650ms cubic-bezier(0.4, 0, 0.2, 1);
}

.home__case-preview--hover {
  position: absolute;
  inset: 0;
  z-index: 1;
  opacity: 0;
  pointer-events: none;

  transition:
      opacity 550ms cubic-bezier(0.4, 0, 0.2, 1),
      transform 650ms cubic-bezier(0.4, 0, 0.2, 1);
}

.home__case-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
}

.home__case-title {
  margin: 0;
  font-size: clamp(1.125rem, 2vw, 1.25rem);
  font-weight: 700;
  line-height: 1.3;
}

.home__case-description {
  margin: 10px 0 20px;
  color: var(--home-muted);
  line-height: 1.5;
}

.home__case-open {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  align-self: flex-end;

  box-sizing: border-box;
  width: 44px;
  height: 44px;
  margin-top: auto;

  border: 1px solid var(--home-border);
  border-radius: 50%;
  color: var(--home-accent);

  transition:
      background-color 220ms ease,
      border-color 220ms ease,
      color 220ms ease;
}

.home__case-arrow {
  display: block;
}

.home__case-link:focus-visible {
  outline: 2px solid var(--home-accent);
  outline-offset: 4px;
}

.home__case-link:focus-visible
.home__case-media--ready
.home__case-preview--hover {
  opacity: 1;
}

.home__case-link:focus-visible .home__case-preview {
  transform: scale(1.025);
}

.home__case-link:focus-visible .home__case-open {
  border-color: var(--home-accent);
  background: var(--home-accent);
  color: var(--home-bg);
}


@media (hover: hover) and (pointer: fine) {
  .home__case-link:hover {
    border-color: var(--home-accent);
  }

  .home__case-link:hover
  .home__case-media--ready
  .home__case-preview--hover {
    opacity: 1;
  }

  .home__case-link:hover .home__case-preview {
    transform: scale(1.025);
  }

  .home__case-link:hover .home__case-open {
    border-color: var(--home-accent);
    background: var(--home-accent);
    color: var(--home-bg);
  }
}

@media (max-width: 640px) {
  .home__case-link {
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
    padding: 18px;
  }

  .home__case-content {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: start;
    gap: 8px 14px;
  }

  .home__case-title {
    grid-column: 1;
    grid-row: 1;
  }

  .home__case-description {
    grid-column: 1;
    grid-row: 2;
    margin: 0;
  }

  .home__case-open {
    grid-column: 2;
    grid-row: 1 / 3;
    align-self: end;
    margin: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .home__case-link,
  .home__case-preview,
  .home__case-open,
  .home__case-arrow {
    transition: none;
  }

  .home__case-link .home__case-preview,
  .home__case-link .home__case-arrow {
    transform: none;
  }
}
</style>