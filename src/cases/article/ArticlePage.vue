<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import BackToCases from '../../components/BackToCases.vue'

const sections = [
  { id: 'getting-started', title: 'С чего начать' },
  { id: 'light-and-habits', title: 'Свет и привычки' },
  { id: 'storage', title: 'Место для вещей' },
  { id: 'free-space', title: 'Что оставить свободным' },
]

const imageFailed = ref(false)
const imageUrl = `${import.meta.env.BASE_URL}src/assets/interior.webp`

const activeSectionId = ref(sections[0].id)

let headings = []
let animationFrameId = null

function updateActiveSection() {
  animationFrameId = null

  if (headings.length === 0) {
    return
  }

  const page = document.documentElement
  const isAtBottom =
      window.scrollY > 0
      && Math.ceil(window.scrollY + window.innerHeight)
      >= page.scrollHeight - 2

  if (isAtBottom) {
    activeSectionId.value = headings[headings.length - 1].id
    return
  }

  const activationOffset = Math.min(120, window.innerHeight * 0.25)
  let currentId = headings[0].id

  for (const heading of headings) {
    if (heading.getBoundingClientRect().top > activationOffset) {
      break
    }

    currentId = heading.id
  }

  activeSectionId.value = currentId
}

function scheduleSectionUpdate() {
  if (animationFrameId !== null) {
    return
  }

  animationFrameId = window.requestAnimationFrame(updateActiveSection)
}

onMounted(() => {
  headings = sections
      .map((section) => document.getElementById(section.id))
      .filter(Boolean)

  window.addEventListener('scroll', scheduleSectionUpdate, {
    passive: true,
  })
  window.addEventListener('resize', scheduleSectionUpdate)

  scheduleSectionUpdate()
})

onUnmounted(() => {
  window.removeEventListener('scroll', scheduleSectionUpdate)
  window.removeEventListener('resize', scheduleSectionUpdate)

  if (animationFrameId !== null) {
    window.cancelAnimationFrame(animationFrameId)
  }
})
</script>

<template>
  <div class="article-page">
    <main class="article-page__container">
      <div class="article-page__back">
        <BackToCases />
      </div>

      <article
          class="editorial"
          aria-labelledby="article-title"
      >
        <header class="editorial__header">

          <p class="editorial__category">Интерьеры</p>

          <h1 id="article-title">
            Как устроить пространство, в котором удобно жить
          </h1>

          <p class="editorial__lead">
            Удобный дом — это не про дорогую мебель и модные
            тренды, а про продуманные решения, которые помогают
            каждый день чувствовать себя комфортно.
          </p>

          <ul
              class="editorial__meta"
              aria-label="Информация о статье"
          >
            <li>Редакция «Среда»</li>
            <li>
              <time datetime="2026-10-12">12 октября 2026</time>
            </li>
            <li>Демонстрационная статья</li>
          </ul>
        </header>

        <nav
            class="article-toc"
            aria-labelledby="article-toc-title"
        >
          <h2 id="article-toc-title">В этой статье</h2>

          <ol>
            <li
                v-for="section in sections"
                :key="section.id"
            >
              <RouterLink
                  :to="{
    name: 'article',
    hash: `#${section.id}`,
  }"
                  :class="{
    'article-toc__link--active': activeSectionId === section.id,
  }"
                  :aria-current="
    activeSectionId === section.id ? 'location' : undefined
  "
              >
                {{ section.title }}
              </RouterLink>
            </li>
          </ol>
        </nav>

        <div class="editorial__body">
          <section aria-labelledby="getting-started">
            <h2
                id="getting-started"
                tabindex="-1"
            >
              С чего начать
            </h2>

            <p>
              Комфорт в доме начинается с внимания к деталям.
              Важно не только красиво обставить пространство,
              но и понять, как вы в нём живёте. У каждого свои
              привычки, ритм дня и представление о том,
              что делает дом по-настоящему уютным.
            </p>

            <figure class="article-figure">
              <img
                  v-if="!imageFailed"
                  :src="imageUrl"
                  alt="Светлая гостиная с диваном, деревянной мебелью и комнатными растениями"
                  width="1440"
                  height="960"
                  @load="scheduleSectionUpdate"
                  @error="imageFailed = true"
              >

              <div
                  v-else
                  class="article-figure__placeholder"
              >
                Здесь будет фотография интерьера
              </div>

              <figcaption>
                Продуманная планировка оставляет место
                для привычной жизни.
              </figcaption>
            </figure>

            <h3>Сначала — повседневные сценарии</h3>

            <p>
              Прежде чем выбирать цвет стен или стиль мебели,
              стоит задать себе несколько простых вопросов.
              Как вы начинаете день? Где работаете, отдыхаете,
              храните вещи? Ответы помогут понять, какие зоны
              действительно нужны, а от каких можно отказаться.
            </p>

            <ul>
              <li>Утренние ритуалы и вечерние привычки.</li>
              <li>Работа и учёба, если они происходят дома.</li>
              <li>Хобби и личное пространство.</li>
              <li>Гости и семейные встречи.</li>
            </ul>

            <figure class="article-quote">
              <blockquote>
                <p>
                  Хорошее пространство подстраивается
                  под человека, а не наоборот.
                </p>
              </blockquote>
              <figcaption>Главная мысль этой статьи</figcaption>
            </figure>
          </section>

          <section aria-labelledby="light-and-habits">
            <h2
                id="light-and-habits"
                tabindex="-1"
            >
              Свет и привычки
            </h2>

            <p>
              Посмотрите, как меняется комната в течение дня.
              Где приятно пить утренний кофе, а где вечером
              хочется устроиться с книгой? Эти наблюдения
              помогут расставить мебель не по привычной схеме,
              а под ваши занятия.
            </p>

            <p>
              Не обязательно ограничиваться одной люстрой.
              Настольная лампа у рабочего места, торшер рядом
              с креслом и небольшой светильник у кровати
              позволяют менять освещение, не перестраивая
              всю комнату.
            </p>

            <h3>Проверьте один обычный вечер</h3>

            <p>
              Пройдите по квартире и отметьте места, где
              приходится включать слишком яркий свет или
              искать свободную розетку. Иногда небольшая
              перестановка светильника решает больше,
              чем покупка новой мебели.
            </p>
          </section>

          <section aria-labelledby="storage">
            <h2
                id="storage"
                tabindex="-1"
            >
              Место для вещей
            </h2>

            <p>
              Удобное хранение начинается не с количества
              шкафов. Важнее, чтобы вещь было легко взять
              и так же легко вернуть на место. Повседневным
              предметам лучше оставаться рядом с тем местом,
              где вы ими пользуетесь.
            </p>

            <p>
              Корзина для пледа возле дивана, поднос для ключей
              у входа и полка для книг рядом с креслом
              помогают поддерживать порядок без отдельного
              усилия. Начните с вещей, которые чаще всего
              остаются на столе или на спинке стула.
            </p>

            <aside
                class="article-note"
                aria-labelledby="article-note-title"
            >
              <h3 id="article-note-title">На заметку</h3>
              <p>
                Если в доме есть место для повседневных
                мелочей — ключей, сумки, кофейной кружки, —
                жизнь становится проще и спокойнее.
              </p>
            </aside>

            <p>
              Не заполняйте все системы хранения заранее.
              Оставьте немного свободного места для вещей,
              которые появятся позже, и пересматривайте
              содержимое полок, когда меняются привычки.
            </p>
          </section>

          <section aria-labelledby="free-space">
            <h2
                id="free-space"
                tabindex="-1"
            >
              Что оставить свободным
            </h2>

            <p>
              Пустое место — тоже часть интерьера.
              Свободный проход, незаставленный подоконник
              или участок стены дают комнате возможность
              меняться вместе с вами.
            </p>

            <p>
              Прежде чем покупать новый предмет, попробуйте
              пожить без него. Возможно, свободное пространство
              окажется полезнее ещё одного столика.
              А если вещь действительно нужна, вы уже
              будете понимать, где и как её использовать.
            </p>

            <p>
              Дом не обязательно заканчивать за один ремонт
              или одну перестановку. Его можно собирать
              постепенно: замечать неудобства, пробовать
              небольшие изменения и оставлять то,
              что работает именно для вас.
            </p>
          </section>
        </div>
      </article>
    </main>
  </div>
</template>

<style scoped>
.article-page {
  --article-text: #252d2c;
  --article-muted: #626861;
  --article-accent: #9c423b;
  --article-border: #deded5;
  --back-link-color: var(--article-muted);
  --back-link-accent: var(--article-accent);

  min-height: 100vh;
  background: #faf9f5;
  color: var(--article-text);
  font-family: Arial, sans-serif;
  line-height: 1.7;
}

.article-page,
.article-page *,
.article-page *::before,
.article-page *::after {
  box-sizing: border-box;
}

.article-page__container {
  width: min(100% - 64px, 1160px);
  margin-inline: auto;
  padding-block: 24px 96px;
}

.article-page__back {
  margin-bottom: 40px;
}

.editorial {
  display: grid;
  grid-template-columns: 220px minmax(0, 760px);
  justify-content: center;
  align-items: start;
  gap: 36px 64px;
}

.editorial__header {
  grid-column: 2;
  grid-row: 1;
  min-width: 0;
}


.editorial__category {
  margin: 0 0 12px;
  color: var(--article-accent);
  font-size: 16px;
  font-weight: 600;
}

.editorial h1,
.editorial__body h2,
.editorial__body h3 {
  font-family: Georgia, 'Times New Roman', serif;
  font-weight: 400;
  text-wrap: balance;
}

.editorial h1 {
  margin: 0;
  font-size: clamp(36px, 4.3vw, 58px);
  line-height: 1.12;
  letter-spacing: -0.025em;
}

.editorial__lead {
  margin: 24px 0;
  font-size: clamp(19px, 2vw, 23px);
  line-height: 1.55;
}

.editorial__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 16px;
  margin: 0;
  padding: 0;
  color: var(--article-muted);
  font-size: 14px;
  list-style: none;
}

.article-toc {
  position: sticky;
  top: 24px;
  grid-column: 1;
  grid-row: 1 / 3;
  align-self: start;
  min-width: 0;
}

.article-toc h2 {
  margin: 0 0 16px;
  font-size: 18px;
  font-weight: 500;
}

.article-toc ol {
  margin: 0;
  padding: 0;
  border-left: 1px solid var(--article-border);
  list-style: none;
}

.article-toc a {
  display: block;
  margin-left: -1px;
  padding: 10px 16px;
  border-left: 2px solid transparent;
  color: var(--article-text);
  font-size: 15px;
  line-height: 1.5;
  text-decoration: none;
  text-underline-offset: 4px;
}

.article-toc a.article-toc__link--active {
  border-left-color: var(--article-accent);
  color: var(--article-accent);
  font-weight: 600;
}

.editorial__body {
  grid-column: 2;
  grid-row: 2;
  min-width: 0;
  font-size: 18px;
  overflow-wrap: break-word;
}

.editorial__body section + section {
  margin-top: 56px;
}

.editorial__body h2 {
  margin: 0 0 20px;
  font-size: clamp(29px, 3vw, 38px);
  line-height: 1.2;
}

.editorial__body h3 {
  margin: 32px 0 16px;
  font-size: clamp(24px, 2.5vw, 30px);
  line-height: 1.3;
}

.editorial__body p {
  margin: 0 0 20px;
}

.editorial__body ul {
  margin: 20px 0 28px;
  padding-left: 24px;
}

.editorial__body li + li {
  margin-top: 8px;
}

.editorial__body li::marker {
  color: var(--article-accent);
}

.article-figure {
  margin: 28px 0 36px;
}

.article-figure img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 3 / 2;
  object-fit: cover;
}

.article-figure__placeholder {
  display: grid;
  place-items: center;
  aspect-ratio: 3 / 2;
  padding: 24px;
  background: #eae7df;
  color: var(--article-muted);
  text-align: center;
}

.article-figure figcaption,
.article-quote figcaption {
  margin-top: 12px;
  color: var(--article-muted);
  font-size: 14px;
  line-height: 1.5;
}

.article-quote {
  margin: 36px 0 0;
  padding-left: 24px;
  border-left: 2px solid var(--article-accent);
}

.article-quote blockquote {
  margin: 0;
  color: var(--article-accent);
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(25px, 2.8vw, 34px);
  font-style: italic;
  line-height: 1.35;
}

.article-quote blockquote p {
  margin: 0;
}

.article-note {
  margin: 28px 0;
  padding: 24px 28px;
  background: #f1e7e3;
}

.article-note h3 {
  margin: 0 0 12px;
  color: var(--article-accent);
  font-family: Arial, sans-serif;
  font-size: 18px;
  font-weight: 700;
}

.article-note p {
  margin: 0;
}

.editorial a:focus-visible,
.editorial__body h2:focus-visible {
  outline: 3px solid var(--article-accent);
  outline-offset: 4px;
}

@media (hover: hover) {
  .article-toc a:hover {
    color: var(--article-accent);
    text-decoration: underline;
  }
}

@media (max-width: 899px) {
  .editorial {
    grid-template-columns: minmax(0, 760px);
    gap: 32px;
  }

  .editorial__header,
  .article-toc,
  .editorial__body {
    grid-column: 1;
    grid-row: auto;
  }

  .article-toc {
    position: static;
  }
}

@media (max-width: 539px) {
  .article-page__container {
    width: calc(100% - 32px);
    padding-bottom: 48px;
  }

  .article-page__back {
    margin-bottom: 28px;
  }

  .editorial__body {
    font-size: 17px;
  }

  .editorial__body section + section {
    margin-top: 40px;
  }

  .article-note {
    padding: 20px;
  }

  .article-quote {
    padding-left: 18px;
  }
}
</style>