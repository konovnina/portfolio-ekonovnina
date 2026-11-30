<script setup>
import { onBeforeUnmount, ref } from 'vue'
import contactsPortrait from '../../assets/contacts-portrait.webp'

const email = 'elizaveta.a.konovnina@gmail.com'
const copyStatus = ref('')
const isCopying = ref(false)
let resetTimer

async function copyEmail() {
  if (isCopying.value) return

  clearTimeout(resetTimer)
  copyStatus.value = ''
  isCopying.value = true

  try {
    if (!navigator.clipboard?.writeText) {
      throw new Error('Clipboard unavailable')
    }

    await navigator.clipboard.writeText(email)
    copyStatus.value = 'success'
  } catch {
    copyStatus.value = 'error'
  } finally {
    isCopying.value = false
  }

  if (copyStatus.value === 'success') {
    resetTimer = window.setTimeout(() => {
      copyStatus.value = ''
    }, 3000)
  }
}

onBeforeUnmount(() => {
  clearTimeout(resetTimer)
})
</script>

<template>
  <section
      id="contacts"
      class="home-contacts"
      aria-labelledby="contacts-title"
  >
    <div class="home-contacts__portrait">
      <img
          :src="contactsPortrait"
          width="480"
          height="600"
          alt="Елизавета Коновнина"
          loading="lazy"
          decoding="async"
      />
    </div>

    <h2 id="contacts-title" class="home-contacts__title">
      Давайте знакомиться
    </h2>

    <div class="home-contacts__content">
      <p class="home-contacts__description">
        Ищу постоянную работу в команде, где смогу верстать страницы
        и разрабатывать интерфейсы. Если у вас есть подходящая вакансия,
        буду рада обсудить её.
      </p>

      <a
          class="home-contacts__telegram"
          href="https://t.me/elizaveta_konovnina"
      >
        Написать в Telegram
        <svg
            class="home-contacts__arrow"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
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
      </a>

      <div class="home-contacts__email-block">
        <p class="home-contacts__email-label">
          Или напишите на почту
        </p>

        <div class="home-contacts__email-row">
          <a
              class="home-contacts__email"
              :href="`mailto:${email}`"
          >
            {{ email }}
          </a>

          <button
              class="home-contacts__copy"
              type="button"
              aria-label="Скопировать электронный адрес"
              title="Скопировать электронный адрес"
              :disabled="isCopying"
              @click="copyEmail"
          >
            <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                focusable="false"
            >
              <path
                  v-if="copyStatus === 'success'"
                  d="m5 12 4 4L19 6"
                  stroke="currentColor"
                  stroke-width="1.7"
                  stroke-linecap="round"
                  stroke-linejoin="round"
              />
              <g
                  v-else
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
              >
                <rect x="8" y="8" width="12" height="12" rx="2" />
                <path d="M15 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3" />
              </g>
            </svg>
          </button>
        </div>

        <p class="home-contacts__status" role="status" aria-atomic="true">
          <template v-if="copyStatus === 'success'">
            Адрес скопирован
          </template>
          <template v-else-if="copyStatus === 'error'">
            Не удалось скопировать. Выделите адрес и скопируйте вручную.
          </template>
        </p>
      </div>
    </div>
  </section>

  <footer class="home-footer">
    <span>Елизавета Коновнина · 2026</span>
  </footer>
</template>

<style scoped>
.home-contacts {
  display: grid;
  grid-template-columns: 180px minmax(0, 1fr);
  grid-template-rows: auto auto;
  align-items: start;
  column-gap: 32px;
  row-gap: 14px;
  margin-top: clamp(40px, 7vw, 60px);
  padding: clamp(24px, 4vw, 40px);
  border-radius: 16px;
  background: var(--home-text);
  color: #f7f8f5;
}

.home-contacts__portrait {
  grid-column: 1;
  grid-row: 1 / 3;
  align-self: start;
  width: 100%;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border-radius: 32px 10px 18px 10px;
  background: rgb(255 255 255 / 8%);
}

.home-contacts__portrait img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.home-contacts__title {
  grid-column: 2;
  grid-row: 1;
  min-width: 0;
  margin: 0;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 400;
  line-height: 1.12;
}

.home-contacts__content {
  grid-column: 2;
  grid-row: 2;
  min-width: 0;
}

.home-contacts__description {
  max-width: 54ch;
  margin: 0;
  color: #e0e7e1;
  line-height: 1.6;
}

.home-contacts__telegram {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  box-sizing: border-box;
  max-width: 100%;
  margin-top: 22px;
  padding: 12px 18px;
  border-radius: 12px;
  background: var(--home-card-bg);
  color: var(--home-text);
  font-weight: 700;
  line-height: 1.5;
  text-decoration: none;
  transition: background-color 180ms ease;
}

.home-contacts__arrow {
  flex: 0 0 auto;
  transition: transform 220ms ease;
}

.home-contacts__email-block {
  margin-top: 20px;
}

.home-contacts__email-label {
  margin: 0 0 2px;
  color: #cbd4ce;
  font-size: 0.875rem;
  line-height: 1.5;
}

.home-contacts__email-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.home-contacts__email {
  min-width: 0;
  color: inherit;
  font-size: 1rem;
  line-height: 1.5;
  overflow-wrap: anywhere;
  user-select: text;
  text-decoration-line: underline;
  text-decoration-color: rgb(247 248 245 / 35%);
  text-decoration-thickness: 1px;
  text-underline-offset: 0.2em;
  transition: text-decoration-color 180ms ease;
}

.home-contacts__copy {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: inherit;
  cursor: pointer;
  transition: background-color 180ms ease;
}

.home-contacts__copy:disabled {
  cursor: wait;
}

.home-contacts__status {
  min-height: 1.5em;
  margin: 2px 0 0;
  color: #cbd4ce;
  font-size: 0.8125rem;
  line-height: 1.5;
}

.home-contacts a:focus-visible,
.home-contacts button:focus-visible {
  outline: 2px solid #f7f8f5;
  outline-offset: 4px;
}

.home-contacts__telegram:focus-visible .home-contacts__arrow {
  transform: translate(2px, -2px);
}

.home-footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px 24px;
  padding-top: 24px;
  color: var(--home-muted);
  font-size: 0.875rem;
}

@media (hover: hover) and (pointer: fine) {
  .home-contacts__telegram:hover {
    background: #fff;
  }

  .home-contacts__telegram:hover .home-contacts__arrow {
    transform: translate(2px, -2px);
  }

  .home-contacts__email:hover {
    text-decoration-color: currentColor;
  }

  .home-contacts__copy:hover {
    background: rgb(255 255 255 / 10%);
  }
}

@media (max-width: 640px) {
  .home-contacts {
    grid-template-columns: 88px minmax(0, 1fr);
    column-gap: 20px;
    row-gap: 20px;
    padding: 24px;
  }

  .home-contacts__portrait {
    grid-column: 1;
    grid-row: 1;
    border-radius: 22px 8px 14px 8px;
  }

  .home-contacts__title {
    grid-column: 2;
    grid-row: 1;
    align-self: center;
    font-size: clamp(1.5rem, 5.5vw, 2rem);
  }

  .home-contacts__content {
    grid-column: 1 / -1;
    grid-row: 2;
  }
}

@media (max-width: 380px) {
  .home-contacts {
    grid-template-columns: 64px minmax(0, 1fr);
    column-gap: 14px;
    padding: 20px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .home-contacts__telegram,
  .home-contacts__arrow,
  .home-contacts__email,
  .home-contacts__copy {
    transition: none;
  }

  .home-contacts__telegram .home-contacts__arrow {
    transform: none;
  }
}
</style>