<script>
let hasShownHero = false
</script>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

import HomeProjects from '../components/home/HomeProjects.vue'
import HomeAbout from '../components/home/HomeAbout.vue'
import HomeExperience from '../components/home/HomeExperience.vue'
import HomeReviews from '../components/home/HomeReviews.vue'
import HomeContacts from '../components/home/HomeContacts.vue'

const shouldAnimateHero = !hasShownHero

const isHeaderCompact = ref(false)

function updateHeader() {
  const scrollTop = window.scrollY

  if (!isHeaderCompact.value && scrollTop > 64) {
    isHeaderCompact.value = true
  } else if (isHeaderCompact.value && scrollTop < 24) {
    isHeaderCompact.value = false
  }
}

function scrollToTop() {
  const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
  ).matches

  window.scrollTo({
    top: 0,
    behavior: reduceMotion ? 'instant' : 'smooth',
  })
}

onMounted(() => {
  hasShownHero = true

  updateHeader()
  window.addEventListener('scroll', updateHeader, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateHeader)
})
</script>

<template>
  <main class="home">
    <header
        class="home__header"
        :class="{ 'home__header--compact': isHeaderCompact }"
    >
      <div class="home__header-inner">
        <a
            class="home__brand"
            href="#"
            aria-label="Елизавета Коновнина — к началу страницы"
            @click.prevent="scrollToTop"
        >
          <span class="home__brand-initials" aria-hidden="true">ЕК</span>
        </a>

        <nav class="home__nav" aria-label="Разделы портфолио">
          <RouterLink :to="{ name: 'home', hash: '#projects' }">
            <span class="home__nav-label-full">Мои работы</span>
            <span class="home__nav-label-short">Работы</span>
          </RouterLink>

          <RouterLink
              class="home__nav-secondary"
              :to="{ name: 'home', hash: '#about' }"
          >
            Обо мне
          </RouterLink>

          <RouterLink :to="{ name: 'home', hash: '#experience' }">
            Опыт
          </RouterLink>

          <RouterLink
              class="home__nav-secondary"
              :to="{ name: 'home', hash: '#reviews' }"
          >
            Отзывы
          </RouterLink>

          <RouterLink :to="{ name: 'home', hash: '#contacts' }">
            Контакты
          </RouterLink>
        </nav>
      </div>
    </header>

    <div class="home__content">
      <section
          class="home__hero"
          :class="{ 'home__hero--animated': shouldAnimateHero }"
          aria-labelledby="home-title"
      >
        <div class="home__intro">
          <p class="home__role">
            Верстальщик / Frontend-разработчик
          </p>

          <h1 id="home-title" class="home__title">
            Елизавета<br />
            Коновнина
          </h1>

          <p class="home__lead">
            Привет! Я нахожусь в поиске постоянной работы
            в&nbsp;сфере веб&#8209;разработки.
            Это страница-резюме, где можно ознакомиться
            с&nbsp;моим опытом и портфолио.
          </p>

          <div class="home__actions">
            <RouterLink
                class="home__button"
                :to="{ name: 'home', hash: '#projects' }"
            >
              Смотреть проекты
              <span class="home__button-arrow" aria-hidden="true">↓</span>
            </RouterLink>

            <a
                class="home__telegram"
                href="https://t.me/elizaveta_konovnina"
            >
              Написать в Telegram
            </a>
          </div>
        </div>

        <div class="home__portrait-wrap">
          <div class="home__portrait">
            <img
                src="../assets/portrait.webp"
                width="640"
                height="800"
                alt="Портрет Елизаветы Коновниной"
                fetchpriority="high"
            />
          </div>
        </div>
      </section>

      <HomeProjects />
      <HomeAbout />
      <HomeExperience />
      <HomeReviews />
      <HomeContacts />
    </div>
  </main>
</template>

<style scoped>
.home {
  --home-bg: #f7f8f5;
  --home-text: #173638;
  --home-muted: #586765;
  --home-accent: #aa5038;
  --home-border: #cbd4ce;
  --home-card-bg: #e8eee5;
  --home-reviews-bg: #eee7f3;

  --home-container-width: 800px;
  --home-page-gutter: clamp(20px, 4vw, 40px);
  --home-motion-ease: cubic-bezier(0.22, 1, 0.36, 1);

  min-height: 100svh;
  padding: 0 0 20px;
  background-color: var(--home-bg);
  color: var(--home-text);
  font-family: Arial, sans-serif;
  font-size: 16px;
  line-height: 1.5;
}

.home__content {
  width: calc(
      100% - var(--home-page-gutter) - var(--home-page-gutter)
  );
  max-width: var(--home-container-width);
  margin-inline: auto;
}

.home__content :deep(section[id]) {
  scroll-margin-top: 100px;
}

@media (max-width: 760px) {
  .home__content :deep(section[id]) {
    scroll-margin-top: 88px;
  }
}

.home__header {
  --header-bg: var(--home-bg);
  --header-text: var(--home-text);
  --header-accent: var(--home-accent);

  position: sticky;
  top: 0;
  z-index: 100;

  width: 100%;
  padding-block: 12px;
  background: var(--header-bg);
  color: var(--header-text);

  transition:
      padding 280ms ease,
      background-color 280ms ease,
      color 280ms ease,
      box-shadow 280ms ease;
}

.home__header-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 24px;

  width: calc(
      100% - var(--home-page-gutter) - var(--home-page-gutter)
  );
  max-width: var(--home-container-width);
  margin-inline: auto;
}

.home__header--compact {
  --header-bg: var(--home-text);
  --header-text: var(--home-bg);
  --header-accent: #e7a48d;

  padding-block: 8px;
  box-shadow: 0 6px 18px rgb(23 54 56 / 12%);
}

.home__brand {
  position: relative;
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--header-text);
  color: var(--header-bg);

  transition:
      width 280ms ease,
      height 280ms ease,
      background-color 280ms ease,
      color 280ms ease;
  text-decoration: none;
}

.home__header--compact .home__brand {
  width: 36px;
  height: 36px;
}

.home__brand-initials {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 19px;
  font-weight: 400;
  line-height: 1;
  letter-spacing: 0.02em;
}

.home__brand::after {
  content: '';
  position: absolute;
  inset: -5px;
  border: 1px solid var(--header-accent);
  border-radius: inherit;
  opacity: 0;
  pointer-events: none;
  transition: opacity 220ms ease;
}

@media (hover: hover) and (pointer: fine) {
  .home__brand:hover::after {
    opacity: 1;
  }
}

.home__nav {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 20px;
}

.home__nav-label-short {
  display: none;
}

.home__nav a,
.home__telegram {
  color: inherit;
  text-decoration: none;
}

.home__nav a {
  position: relative;
  padding-block: 2px;
}

.home__nav a::after {
  content: '';
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 1px;
  background: var(--header-accent);
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 220ms ease;
}

.home__nav a:focus-visible::after {
  transform: scaleX(1);
}

.home__header a:focus-visible {
  outline-color: var(--header-accent);
}

.home__hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 320px);
  align-items: center;
  gap: clamp(24px, 5vw, 72px);
  padding-block: clamp(32px, 5vw, 64px);
  border-bottom: 1px solid var(--home-border);
}

.home__intro {
  min-width: 0;
}

.home__role {
  margin: 0;
  color: var(--home-muted);
}

.home__title {
  margin: 16px 0 20px;
  font-family: Georgia, 'Times New Roman', serif;
  font-weight: 400;
  font-size: clamp(2.25rem, 5vw, 4.5rem);
  line-height: 1.02;
  letter-spacing: -0.03em;
}

.home__lead {
  max-width: 55ch;
  margin: 0;
  color: var(--home-muted);
  font-size: clamp(1rem, 1.8vw, 1.25rem);
}

.home__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 24px;
  margin-block: 24px 16px;
}

.home__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 12px 20px;
  border-radius: 12px;
  background: var(--home-text);
  color: #fff;
  font-weight: 700;
  text-decoration: none;
  transition:
      background-color 200ms ease,
      transform 160ms ease;
}

.home__button:active {
  transform: translateY(1px);
}

.home__button-arrow {
  display: inline-block;
  transition: transform 240ms var(--home-motion-ease);
}

.home__telegram {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 700;
  text-decoration-line: underline;
  text-decoration-color: transparent;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.25em;
  transition: text-decoration-color 200ms ease;
}

.home__button:focus-visible .home__button-arrow {
  transform: translateY(3px);
}

.home__telegram:focus-visible {
  text-decoration-color: currentColor;
}

.home__header a:focus-visible,
.home__actions a:focus-visible {
  outline: 2px solid var(--home-accent);
  outline-offset: 5px;
}

.home__portrait-wrap {
  position: relative;
  width: 100%;
  min-width: 0;
}

.home__portrait-wrap::after {
  content: '';
  position: absolute;
  right: -10px;
  bottom: -10px;
  width: 32px;
  height: 32px;
  border-right: 2px solid var(--home-accent);
  border-bottom: 2px solid var(--home-accent);
  border-bottom-right-radius: 10px;
  pointer-events: none;
}

.home__portrait {
  width: 100%;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border-radius: 44px 12px 20px 12px;
  background: var(--home-card-bg);
}

.home__portrait img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.home__hero--animated .home__intro {
  animation: home-appear 600ms var(--home-motion-ease) both;
}

.home__hero--animated .home__portrait-wrap {
  animation: home-appear 650ms var(--home-motion-ease) 90ms both;
}

@keyframes home-appear {
  from {
    opacity: 0;
    transform: translateY(10px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (hover: hover) and (pointer: fine) {
  .home__nav a:hover::after {
    transform: scaleX(1);
  }

  .home__button:hover {
    background: #25494b;
  }

  .home__button:hover .home__button-arrow {
    transform: translateY(3px);
  }

  .home__telegram:hover {
    text-decoration-color: currentColor;
  }
}

@media (max-width: 760px) {
  .home__header-inner {
    flex-wrap: nowrap;
    gap: 16px;
  }

  .home__nav {
    flex-wrap: nowrap;
    align-items: center;
    gap: clamp(12px, 3vw, 20px);
  }

  .home__nav a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding-block: 0;
    font-size: 0.875rem;
    white-space: nowrap;
  }

  .home__nav .home__nav-secondary,
  .home__nav-label-full {
    display: none;
  }

  .home__nav-label-short {
    display: inline;
  }

  .home__hero {
    grid-template-columns: minmax(0, 1fr);
    justify-items: center;
    gap: 28px;
    padding-block: 28px 36px;
    text-align: center;
  }

  .home__intro {
    width: 100%;
    max-width: 480px;
  }

  .home__role {
    font-size: 0.875rem;
    line-height: 1.5;
    text-wrap: balance;
  }

  .home__title {
    margin: 16px 0 20px;
    font-size: clamp(2.25rem, 9vw, 3.5rem);
  }

  .home__lead {
    max-width: 42ch;
    margin-inline: auto;
    text-wrap: pretty;
  }

  .home__actions {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
    margin: 24px 0 0;
  }

  .home__button {
    box-sizing: border-box;
    width: 100%;
    min-height: 48px;
  }

  .home__telegram {
    justify-content: center;
    min-height: 44px;
  }

  .home__portrait-wrap {
    width: 100%;
    max-width: 340px;
    margin-inline: auto;
  }
}

@media (prefers-reduced-motion: reduce) {
  .home__hero--animated .home__intro,
  .home__hero--animated .home__portrait-wrap {
    animation: none;
  }

  .home__nav a::after,
  .home__button,
  .home__button-arrow,
  .home__telegram {
    transition: none;
  }

  .home__actions .home__button:active,
  .home__actions a .home__button-arrow {
    transform: none;
  }

  .home__brand::after {
    transition: none;
  }

  .home__header,
  .home__brand {
    transition: none;
  }
}
</style>