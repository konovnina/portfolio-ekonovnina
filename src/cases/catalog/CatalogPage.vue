<script setup>
import { computed, nextTick, ref } from 'vue'
import { materialLabels, products } from './products'

const cartItems = ref({})
const cartMessage = ref('')

const priceFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
})

const categoryLabels = {
  vases: 'Вазы',
  textiles: 'Текстиль',
  lighting: 'Свет',
  tableware: 'Посуда',
  trays: 'Подносы',
}

const selectedCategories = ref([])
const selectedMaterials = ref([])
const onlyInStock = ref(false)
const sortOrder = ref('popular')
const resultsTitle = ref(null)

async function focusResults() {
  await nextTick()
  resultsTitle.value?.focus({ preventScroll: true })
}

const priceBounds = {
  min: Math.min(...products.map((product) => product.price)),
  max: Math.max(...products.map((product) => product.price)),
}

const minPrice = ref(priceBounds.min)
const maxPrice = ref(priceBounds.max)

const priceRangeStyle = computed(() => {
  const span = priceBounds.max - priceBounds.min || 1

  return {
    '--range-start': `${((minPrice.value - priceBounds.min) / span) * 100}%`,
    '--range-end': `${((maxPrice.value - priceBounds.min) / span) * 100}%`,
  }
})

const displayedProducts = computed(() => {
  const filtered = products.filter((product) => {
    const matchesCategory =
        selectedCategories.value.length === 0
        || selectedCategories.value.includes(product.category)

    const matchesMaterial =
        selectedMaterials.value.length === 0
        || selectedMaterials.value.includes(product.material)

    return (
        matchesCategory
        && matchesMaterial
        && product.price >= minPrice.value
        && product.price <= maxPrice.value
        && (!onlyInStock.value || product.inStock)
    )
  })

  return filtered.sort((a, b) => {
    if (sortOrder.value === 'price-asc') {
      return a.price - b.price || b.popularity - a.popularity
    }

    if (sortOrder.value === 'price-desc') {
      return b.price - a.price || b.popularity - a.popularity
    }

    return b.popularity - a.popularity
  })
})

const activeFilters = computed(() => {
  const filters = [
    ...selectedCategories.value.map((value) => ({
      key: `category-${value}`,
      type: 'category',
      value,
      label: `Категория: ${categoryLabels[value]}`,
    })),
    ...selectedMaterials.value.map((value) => ({
      key: `material-${value}`,
      type: 'material',
      value,
      label: `Материал: ${materialLabels[value]}`,
    })),
  ]

  if (
      minPrice.value !== priceBounds.min
      || maxPrice.value !== priceBounds.max
  ) {
    filters.push({
      key: 'price',
      type: 'price',
      label: `Цена: ${priceFormatter.format(minPrice.value)} — ${priceFormatter.format(maxPrice.value)}`,
    })
  }

  if (onlyInStock.value) {
    filters.push({
      key: 'stock',
      type: 'stock',
      label: 'Только в наличии',
    })
  }

  return filters
})

function setPrice(bound, event) {
  const input = event.target
  const value = input.valueAsNumber

  if (!Number.isFinite(value)) {
    input.value = bound === 'min' ? minPrice.value : maxPrice.value
    return
  }

  const rounded = Math.round(value)

  if (bound === 'min') {
    minPrice.value = Math.max(
        priceBounds.min,
        Math.min(rounded, maxPrice.value),
    )
    input.value = minPrice.value
  } else {
    maxPrice.value = Math.min(
        priceBounds.max,
        Math.max(rounded, minPrice.value),
    )
    input.value = maxPrice.value
  }
}

function removeFilter(filter) {
  if (filter.type === 'category') {
    selectedCategories.value = selectedCategories.value.filter(
        (value) => value !== filter.value,
    )
  } else if (filter.type === 'material') {
    selectedMaterials.value = selectedMaterials.value.filter(
        (value) => value !== filter.value,
    )
  } else if (filter.type === 'price') {
    minPrice.value = priceBounds.min
    maxPrice.value = priceBounds.max
  } else if (filter.type === 'stock') {
    onlyInStock.value = false
  }
  focusResults()
}

function resetFilters() {
  selectedCategories.value = []
  selectedMaterials.value = []
  minPrice.value = priceBounds.min
  maxPrice.value = priceBounds.max
  onlyInStock.value = false

  focusResults()
}
const cartCount = computed(() => {
  return Object.values(cartItems.value).reduce(
      (total, quantity) => total + quantity,
      0,
  )
})

function imageUrl(filename) {
  return `${import.meta.env.BASE_URL}images/catalog/${filename}`
}

function addToCart(product) {
  if (!product.inStock) {
    return
  }

  const quantity = (cartItems.value[product.id] ?? 0) + 1
  cartItems.value[product.id] = quantity

  cartMessage.value =
      `«${product.name}» добавлен в корзину. Количество этого товара: ${quantity}.`
}
</script>

<template>
  <div class="catalog-page">
    <header class="catalog-header">
      <div class="catalog-container catalog-header__inner">

        <RouterLink
            class="catalog-header__back"
            :to="{ name: 'home' }"
        >
          ← Все кейсы
        </RouterLink>

        <p class="catalog-header__cart">
          Корзина <span>({{ cartCount }})</span>
        </p>
      </div>
    </header>

    <main class="catalog-container catalog-main">
      <div class="catalog-intro">
        <p class="catalog-intro__eyebrow">Предметы для дома</p>
        <h1>Вещи на каждый день</h1>
        <p class="catalog-intro__description">
          Предметы для дома, к которым приятно возвращаться.
        </p>
      </div>

      <div class="catalog-layout">
        <aside
            class="catalog-filters"
            aria-labelledby="catalog-filters-title"
        >
          <div class="catalog-filters__heading">
            <h2 id="catalog-filters-title">Фильтры</h2>

            <button
                class="catalog-text-button"
                type="button"
                :disabled="activeFilters.length === 0"
                @click="resetFilters"
            >
              Сбросить
            </button>
          </div>

          <fieldset class="catalog-filter">
            <legend>Категория</legend>

            <label
                v-for="(label, value) in categoryLabels"
                :key="value"
                class="catalog-check"
            >
              <input
                  v-model="selectedCategories"
                  type="checkbox"
                  :value="value"
              >
              <span>{{ label }}</span>
            </label>
          </fieldset>

          <fieldset class="catalog-filter">
            <legend>Цена, ₽</legend>

            <div class="catalog-price-fields">
              <label>
                <span>От</span>
                <input
                    type="number"
                    :min="priceBounds.min"
                    :max="maxPrice"
                    step="1"
                    :value="minPrice"
                    @change="setPrice('min', $event)"
                >
              </label>

              <label>
                <span>До</span>
                <input
                    type="number"
                    :min="minPrice"
                    :max="priceBounds.max"
                    step="1"
                    :value="maxPrice"
                    @change="setPrice('max', $event)"
                >
              </label>
            </div>

            <div
                class="catalog-price-range"
                :style="priceRangeStyle"
            >
              <div
                  class="catalog-price-range__track"
                  aria-hidden="true"
              ></div>

              <input
                  class="catalog-price-range__input catalog-price-range__input--min"
                  type="range"
                  aria-label="Минимальная цена"
                  :aria-valuetext="priceFormatter.format(minPrice)"
                  :min="priceBounds.min"
                  :max="priceBounds.max"
                  :value="minPrice"
                  :style="{ zIndex: minPrice === priceBounds.max ? 3 : 1 }"
                  step="1"
                  @input="setPrice('min', $event)"
              >

              <input
                  class="catalog-price-range__input"
                  type="range"
                  aria-label="Максимальная цена"
                  :aria-valuetext="priceFormatter.format(maxPrice)"
                  :min="priceBounds.min"
                  :max="priceBounds.max"
                  :value="maxPrice"
                  step="1"
                  @input="setPrice('max', $event)"
              >
            </div>
          </fieldset>

          <fieldset class="catalog-filter">
            <legend>Материал</legend>

            <label
                v-for="(label, value) in materialLabels"
                :key="value"
                class="catalog-check"
            >
              <input
                  v-model="selectedMaterials"
                  type="checkbox"
                  :value="value"
              >
              <span>{{ label }}</span>
            </label>
          </fieldset>

          <fieldset class="catalog-filter">
            <legend>Наличие</legend>

            <label class="catalog-check">
              <input
                  v-model="onlyInStock"
                  type="checkbox"
              >
              <span>Только в наличии</span>
            </label>
          </fieldset>
        </aside>

        <section
            class="catalog-results"
            aria-labelledby="catalog-products-title"
        >
          <div class="catalog-toolbar">
            <div>
              <h2
                  id="catalog-products-title"
                  ref="resultsTitle"
                  tabindex="-1"
              >
                Все предметы
              </h2>

              <p
                  class="catalog-results-count"
                  role="status"
                  aria-atomic="true"
              >
                Найдено товаров: {{ displayedProducts.length }}
              </p>
            </div>

            <label class="catalog-sort">
              <span>Сортировка</span>

              <select v-model="sortOrder">
                <option value="popular">По популярности</option>
                <option value="price-asc">Сначала дешевле</option>
                <option value="price-desc">Сначала дороже</option>
              </select>
            </label>
          </div>

          <ul
              v-if="activeFilters.length > 0"
              class="catalog-active-filters"
              aria-label="Активные фильтры"
          >
            <li
                v-for="filter in activeFilters"
                :key="filter.key"
            >
              <button
                  class="catalog-filter-chip"
                  type="button"
                  :aria-label="`Убрать фильтр: ${filter.label}`"
                  @click="removeFilter(filter)"
              >
                {{ filter.label }}
                <span aria-hidden="true">×</span>
              </button>
            </li>
          </ul>

        <p
            class="catalog-feedback"
            role="status"
            aria-atomic="true"
        >
          {{ cartMessage }}
        </p>

          <ul
              v-if="displayedProducts.length > 0"
              class="catalog-grid"
          >
          <li
              v-for="(product, index) in displayedProducts"
              :key="product.id"
          >
            <article
                class="product-card"
                :aria-labelledby="`product-title-${product.id}`"
            >
              <div class="product-card__photo">
                <img
                    :src="imageUrl(product.image)"
                    :alt="product.imageAlt"
                    :loading="index < 3 ? 'eager' : 'lazy'"
                    width="1200"
                    height="1200"
                >
                <span
                    v-if="product.isNew"
                    class="product-card__badge"
                >
                  Новинка
                </span>
              </div>

              <h3
                  :id="`product-title-${product.id}`"
                  class="product-card__title"
              >
                {{ product.name }}
              </h3>

              <p class="product-card__material">
                {{ materialLabels[product.material] }}
              </p>

              <div class="product-card__footer">
                <p class="product-card__price">
                  {{ priceFormatter.format(product.price) }}
                </p>

                <button
                    class="product-card__button"
                    type="button"
                    :disabled="!product.inStock"
                    :aria-label="
                    product.inStock
                      ? `Добавить в корзину: ${product.name}`
                      : `${product.name}: нет в наличии`
                  "
                    @click="addToCart(product)"
                >
                  {{ product.inStock ? 'В корзину' : 'Нет в наличии' }}
                </button>
              </div>
            </article>
          </li>
        </ul>

          <div
              v-else
              class="catalog-empty"
          >
            <h3>Ничего не нашлось</h3>
            <p>Попробуйте расширить диапазон цены или убрать часть фильтров.</p>

            <button
                class="product-card__button"
                type="button"
                @click="resetFilters"
            >
              Сбросить фильтры
            </button>
          </div>
      </section>
      </div>

      <p class="catalog-demo-note">
        Демонстрационный каталог. Названия и цены условные.
        Корзина работает в памяти страницы, оформление заказа недоступно.
      </p>
    </main>
  </div>
</template>

<style scoped>
.catalog-page {
  --catalog-background: #f8f6f2;
  --catalog-text: #302b26;
  --catalog-muted: #70685f;
  --catalog-border: #ddd7ce;
  --catalog-accent: #a25238;
  --catalog-accent-hover: #82402b;

  min-height: 100vh;
  background: var(--catalog-background);
  color: var(--catalog-text);
  font-family: Arial, sans-serif;
  line-height: 1.5;
}

.catalog-page,
.catalog-page *,
.catalog-page *::before,
.catalog-page *::after {
  box-sizing: border-box;
}

.catalog-container {
  width: min(100% - 64px, 1440px);
  margin-inline: auto;
}

.catalog-header {
  border-bottom: 1px solid var(--catalog-border);
}

.catalog-header__inner {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px 32px;
  min-height: 100px;
  padding-block: 16px;
}

.catalog-header__brand {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 40px;
  line-height: 1.1;
}

.catalog-header__back {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--catalog-muted);
  text-underline-offset: 4px;
}

.catalog-header__cart {
  margin: 0 0 0 auto;
  font-weight: 600;
}

.catalog-main {
  padding-block: 48px;
}

.catalog-intro {
  margin-bottom: 40px;
}

.catalog-intro__eyebrow {
  margin: 0 0 16px;
  color: var(--catalog-muted);
  font-size: 14px;
}

.catalog-intro h1 {
  margin: 0;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(36px, 4.5vw, 64px);
  font-weight: 400;
  line-height: 1.15;
}

.catalog-intro__description {
  max-width: 640px;
  margin: 20px 0 0;
  color: var(--catalog-muted);
  font-size: 18px;
}

.catalog-toolbar {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 24px;
  padding-block: 20px;
  border-top: 1px solid var(--catalog-border);
}

.catalog-toolbar h2 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
}

.catalog-toolbar p {
  margin: 0;
  color: var(--catalog-muted);
}

.catalog-feedback {
  min-height: 48px;
  margin: 0 0 16px;
  color: var(--catalog-accent);
  overflow-wrap: anywhere;
}

.catalog-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 48px 28px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.catalog-grid > li {
  min-width: 0;
}

.product-card {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.product-card__photo {
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
  border: 1px solid var(--catalog-border);
  border-radius: 4px;
  background: #fff;
}

.product-card__photo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.product-card__badge {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 5px 12px;
  border-radius: 24px;
  background: #e8e6c8;
  color: #4c4b32;
  font-size: 14px;
}

.product-card__title {
  margin: 16px 0 4px;
  font-size: 18px;
  font-weight: 500;
  overflow-wrap: anywhere;
}

.product-card__material {
  margin: 0 0 20px;
  color: var(--catalog-muted);
}

.product-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: auto;
}

.product-card__price {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
}

.product-card__button {
  min-height: 44px;
  padding: 10px 16px;
  border: 1px solid transparent;
  border-radius: 4px;
  background: var(--catalog-accent);
  color: #fff;
  font: inherit;
  cursor: pointer;
  transition: background-color 160ms ease;
}

.product-card__button:disabled {
  border-color: var(--catalog-border);
  background: #eae5dd;
  color: #655d54;
  cursor: default;
}

.catalog-demo-note {
  max-width: 760px;
  margin: 56px 0 0;
  color: var(--catalog-muted);
  font-size: 14px;
}

.catalog-header__back:focus-visible,
.product-card__button:focus-visible {
  outline: 3px solid var(--catalog-accent);
  outline-offset: 4px;
}

.catalog-layout {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  align-items: start;
  gap: 40px;
}

.catalog-results {
  min-width: 0;
}

.catalog-filters {
  min-width: 0;
  border-top: 1px solid var(--catalog-border);
}

.catalog-filters__heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 76px;
}

.catalog-filters__heading h2 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
}

.catalog-text-button {
  min-height: 44px;
  padding: 8px 0;
  border: 0;
  background: transparent;
  color: var(--catalog-accent);
  font: inherit;
  text-decoration: underline;
  text-underline-offset: 4px;
  cursor: pointer;
}

.catalog-text-button:disabled {
  color: var(--catalog-muted);
  text-decoration: none;
  cursor: default;
}

.catalog-filter {
  min-width: 0;
  margin: 0 0 24px;
  padding: 0 0 24px;
  border: 0;
  border-bottom: 1px solid var(--catalog-border);
}

.catalog-filter legend {
  margin-bottom: 10px;
  padding: 0;
  font-weight: 600;
}

.catalog-check {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  cursor: pointer;
}

.catalog-check input {
  flex: none;
  width: 18px;
  height: 18px;
  margin: 0;
  accent-color: var(--catalog-accent);
}

.catalog-price-fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.catalog-price-fields label {
  display: grid;
  gap: 6px;
  min-width: 0;
  color: var(--catalog-muted);
  font-size: 14px;
}

.catalog-price-fields input,
.catalog-sort select {
  width: 100%;
  min-width: 0;
  min-height: 44px;
  padding: 10px;
  border: 1px solid var(--catalog-border);
  border-radius: 4px;
  background: var(--catalog-background);
  color: var(--catalog-text);
  font: inherit;
}

.catalog-price-range {
  position: relative;
  height: 44px;
  margin-top: 12px;
}

.catalog-price-range__track {
  position: absolute;
  top: 20px;
  right: 10px;
  left: 10px;
  height: 4px;
  border-radius: 4px;
  background: linear-gradient(
      to right,
      var(--catalog-border) 0%,
      var(--catalog-border) var(--range-start),
      var(--catalog-accent) var(--range-start),
      var(--catalog-accent) var(--range-end),
      var(--catalog-border) var(--range-end),
      var(--catalog-border) 100%
  );
}

.catalog-price-range__input {
  position: absolute;
  inset: 0;
  z-index: 2;
  width: 100%;
  height: 44px;
  margin: 0;
  appearance: none;
  -webkit-appearance: none;
  background: transparent;
  pointer-events: none;
}

.catalog-price-range__input::-webkit-slider-runnable-track {
  height: 4px;
  background: transparent;
}

.catalog-price-range__input::-moz-range-track {
  height: 4px;
  background: transparent;
}

.catalog-price-range__input::-webkit-slider-thumb {
  width: 20px;
  height: 20px;
  margin-top: -8px;
  border: 2px solid var(--catalog-accent);
  border-radius: 50%;
  appearance: none;
  -webkit-appearance: none;
  background: var(--catalog-background);
  pointer-events: auto;
  cursor: grab;
}

.catalog-price-range__input::-moz-range-thumb {
  width: 16px;
  height: 16px;
  border: 2px solid var(--catalog-accent);
  border-radius: 50%;
  background: var(--catalog-background);
  pointer-events: auto;
  cursor: grab;
}

.catalog-price-range__input:focus-visible {
  z-index: 4 !important;
  outline: none;
}

.catalog-price-range__input:focus-visible::-webkit-slider-thumb {
  outline: 3px solid var(--catalog-accent);
  outline-offset: 3px;
}

.catalog-price-range__input:focus-visible::-moz-range-thumb {
  outline: 3px solid var(--catalog-accent);
  outline-offset: 3px;
}

.catalog-toolbar {
  align-items: center;
}

.catalog-toolbar .catalog-results-count {
  margin-top: 6px;
  font-size: 14px;
}

.catalog-sort {
  display: grid;
  gap: 6px;
  max-width: 100%;
  color: var(--catalog-muted);
  font-size: 14px;
}

.catalog-active-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0 0 20px;
  padding: 0;
  list-style: none;
}

.catalog-active-filters li {
  max-width: 100%;
}

.catalog-filter-chip {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  max-width: 100%;
  min-height: 44px;
  padding: 8px 12px;
  border: 1px solid var(--catalog-border);
  border-radius: 24px;
  background: #eee8df;
  color: var(--catalog-text);
  font: inherit;
  font-size: 14px;
  text-align: left;
  overflow-wrap: anywhere;
  cursor: pointer;
}

.catalog-filter-chip span {
  flex: none;
  font-size: 20px;
}

.catalog-empty {
  padding: 48px 24px;
  border: 1px solid var(--catalog-border);
  border-radius: 4px;
  text-align: center;
}

.catalog-empty h3 {
  margin: 0;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 28px;
  font-weight: 400;
}

.catalog-empty p {
  margin: 16px 0 24px;
  color: var(--catalog-muted);
}

.catalog-text-button:focus-visible,
.catalog-check input:focus-visible,
.catalog-price-fields input:focus-visible,
.catalog-sort select:focus-visible,
.catalog-filter-chip:focus-visible {
  outline: 3px solid var(--catalog-accent);
  outline-offset: 4px;
}

#catalog-products-title:focus {
  outline: 2px solid var(--catalog-accent);
  outline-offset: 5px;
  border-radius: 2px;
}

@media (hover: hover) {
  .catalog-header__back:hover {
    color: var(--catalog-accent);
  }

  .product-card__button:hover:not(:disabled) {
    background: var(--catalog-accent-hover);
  }
}

@media (max-width: 999px) {
  .catalog-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .catalog-layout {
    grid-template-columns: 200px minmax(0, 1fr);
    gap: 24px;
  }
}

@media (max-width: 759px) {
  .catalog-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }

  .catalog-filters {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0 24px;
  }

  .catalog-filters__heading {
    grid-column: 1 / -1;
  }
}

@media (max-width: 599px) {
  .catalog-container {
    width: calc(100% - 32px);
  }

  .catalog-header__inner {
    gap: 8px 16px;
  }

  .catalog-header__brand {
    flex-basis: 100%;
    font-size: 32px;
  }

  .catalog-main {
    padding-block: 32px;
  }

  .catalog-intro__description {
    font-size: 16px;
  }

  .catalog-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }

  .catalog-filters {
    grid-template-columns: minmax(0, 1fr);
  }

  .catalog-sort {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .product-card__button {
    transition: none;
  }
}
</style>