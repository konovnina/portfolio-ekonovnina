<script setup>
import leadership from '../../assets/reviews/leadership.webp'
import motivation from '../../assets/reviews/motivation.webp'
import support from '../../assets/reviews/support.webp'
import managementStyle from '../../assets/reviews/management-style.webp'
import communication from '../../assets/reviews/communication.webp'
import workshop from '../../assets/reviews/workshop.webp'
import debugging from '../../assets/reviews/debugging.webp'
import colleagueFeedback from '../../assets/reviews/colleague-feedback.webp'

const reviews = [
  { src: colleagueFeedback, width: 422, height: 205, label: 'Обратная связь от коллег' },
  { src: workshop, width: 440, height: 113, label: 'Благодарность за воркшоп' },
  { src: leadership, width: 637, height: 130, label: 'Отзыв о руководстве командой' },
  { src: debugging, width: 463, height: 38, label: 'Сообщение об умении находить баги' },
  { src: support, width: 960, height: 300, label: 'Сообщение о поддержке' },
  { src: motivation, width: 938, height: 280, label: 'Сообщение о мотивации' },
  { src: managementStyle, width: 960, height: 357, label: 'Отзыв о стиле руководства' },
  { src: communication, width: 960, height: 394, label: 'Отзыв об общении' },
]
</script>

<template>
  <section id="reviews" class="home-reviews" aria-labelledby="reviews-title">
    <h2 id="reviews-title" class="home-reviews__title">Немного личного ❤️</h2>

    <p class="home-reviews__intro">
      Я бережно храню слова коллег, которые греют душу и напоминают,
      что моя работа кому-то помогла. Вот несколько таких скриншотов. Здесь и благодарности за помощь,
      и отклики после воркшопов, и просто тёплые слова. После этих слов хочется двигаться дальше
      и продолжать развиваться.
    </p>

    <ul class="home-reviews__grid">
      <li v-for="review in reviews" :key="review.src">
        <div
            class="home-reviews__image-link"
            :aria-label="review.label"
        >
          <img
              :src="review.src"
              :width="review.width"
              :height="review.height"
              alt=""
              loading="lazy"
              decoding="async"
          />
        </div>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.home-reviews {
  margin-top: clamp(40px, 7vw, 80px);
  padding: clamp(16px, 4vw, 48px);
  border-radius: 16px;
  background: var(--home-reviews-bg);
}

.home-reviews__title {
  margin: 0;
  text-align: center;
  font: 400 clamp(1.75rem, 3vw, 2.5rem) / 1.1 Georgia, 'Times New Roman', serif;
}

.home-reviews__intro,
.home-reviews__hint {
  max-width: 70ch;
  margin: 16px auto 0;
  text-align: center;
}

.home-reviews__grid {
  column-count: 2;
  column-gap: 16px;
  margin: 24px 0 0;
  padding: 0;
  list-style: none;
}

.home-reviews__grid > li {
  break-inside: avoid;
  margin-bottom: 16px;
}

.home-reviews__image-link {
  display: block;
  padding: 8px;
  border: 1px solid var(--home-border);
  border-radius: 12px;
  background: #fff;
  transition: border-color 180ms ease;
}

.home-reviews__image-link:hover {
  border-color: var(--home-accent);
}

.home-reviews__image-link:focus-visible {
  outline: 2px solid var(--home-accent);
  outline-offset: 4px;
}

.home-reviews__image-link img {
  display: block;
  max-width: 100%;
  height: auto;
  margin-inline: auto;
}

@media (max-width: 760px) {
  .home-reviews__grid {
    column-count: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .home-reviews__image-link {
    transition: none;
  }
}
</style>