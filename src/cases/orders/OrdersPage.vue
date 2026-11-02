<script setup>
import { computed, nextTick, ref, watch } from 'vue'

const orders = ref([
  {
    id: '100382',
    customer: 'ООО «Альфа Трейд»',
    createdAt: '2026-10-18',
    itemsCount: 5,
    total: 24900,
    status: 'processing',
  },
  {
    id: '100381',
    customer: 'ИП Кузнецова А. В.',
    createdAt: '2026-10-17',
    itemsCount: 3,
    total: 12760,
    status: 'delivered',
  },
  {
    id: '100380',
    customer: 'ЗАО «ТехноПром»',
    createdAt: '2026-10-16',
    itemsCount: 8,
    total: 48320,
    status: 'shipped',
  },
  {
    id: '100379',
    customer: 'ООО «СтройМир»',
    createdAt: '2026-10-15',
    itemsCount: 2,
    total: 8450,
    status: 'paused',
  },
  {
    id: '100378',
    customer: 'ИП Смирнов С. П.',
    createdAt: '2026-10-14',
    itemsCount: 4,
    total: 19800,
    status: 'processing',
  },
  {
    id: '100377',
    customer: 'ООО «Вектор»',
    createdAt: '2026-10-13',
    itemsCount: 7,
    total: 36750,
    status: 'delivered',
  },
  {
    id: '100376',
    customer: 'ИП Фёдорова Е. Н.',
    createdAt: '2026-10-12',
    itemsCount: 1,
    total: 4200,
    status: 'shipped',
  },
  {
    id: '100375',
    customer: 'ООО «Гарант»',
    createdAt: '2026-10-11',
    itemsCount: 6,
    total: 27690,
    status: 'paused',
  },
])

const statusLabels = {
  processing: 'В обработке',
  delivered: 'Доставлен',
  shipped: 'Отправлен',
  paused: 'Приостановлен',
}

const searchQuery = ref('')
const statusFilter = ref('')
const sortBy = ref('createdAt')
const sortDirection = ref('desc')

function toggleSort(field) {
  if (sortBy.value === field) {
    sortDirection.value = sortDirection.value === 'asc' ? 'desc' : 'asc'
    return
  }

  sortBy.value = field
  sortDirection.value = 'desc'
}

function getSortAria(field) {
  if (sortBy.value !== field) {
    return undefined
  }

  return sortDirection.value === 'asc' ? 'ascending' : 'descending'
}

function getSortButtonLabel(field) {
  const isAscendingNext = sortBy.value === field
      && sortDirection.value === 'desc'

  if (field === 'createdAt') {
    return isAscendingNext
        ? 'Дата: показать сначала старые заказы'
        : 'Дата: показать сначала новые заказы'
  }

  return isAscendingNext
      ? 'Сумма: сортировать по возрастанию'
      : 'Сумма: сортировать по убыванию'
}

function normalizeSearch(value) {
  return value
      .trim()
      .toLocaleLowerCase('ru-RU')
      .replace(/ё/g, 'е')
}

const filteredOrders = computed(() => {
  const query = normalizeSearch(searchQuery.value)

  return orders.value.filter((order) => {
    const matchesSearch = !query
        || normalizeSearch(order.id).includes(query)
        || normalizeSearch(order.customer).includes(query)

    const matchesStatus = !statusFilter.value
        || order.status === statusFilter.value

    return matchesSearch && matchesStatus
  })
})

const sortedOrders = computed(() => {
  const direction = sortDirection.value === 'asc' ? 1 : -1

  return [...filteredOrders.value].sort((first, second) => {
    let comparison = 0

    if (sortBy.value === 'total') {
      comparison = first.total - second.total
    } else {
      comparison = first.createdAt.localeCompare(second.createdAt)
    }

    if (comparison === 0) {
      return first.id.localeCompare(second.id)
    }

    return comparison * direction
  })
})

const selectedOrderIds = ref([])

const bulkStatus = ref('')

const actionMessage = ref('')

const selectedCount = computed(() => selectedOrderIds.value.length)

const allFilteredSelected = computed(() => {
  return filteredOrders.value.length > 0
      && filteredOrders.value.every(
          (order) => selectedOrderIds.value.includes(order.id),
      )
})

const someFilteredSelected = computed(() => {
  return selectedCount.value > 0 && !allFilteredSelected.value
})

function clearSelection() {
  selectedOrderIds.value = []
  bulkStatus.value = ''
}

async function finishBulkAction(message) {
  clearSelection()
  actionMessage.value = message

  await nextTick()

  document.getElementById('orders-action-result')?.focus()
}

async function closeActionMessage() {
  actionMessage.value = ''

  await nextTick()

  document.getElementById('orders-table-region')?.focus({
    preventScroll: true,
  })
}

function applyBulkStatus() {
  if (
      selectedCount.value === 0
      || !Object.hasOwn(statusLabels, bulkStatus.value)
  ) {
    return
  }

  const selectedIds = new Set(selectedOrderIds.value)
  const nextStatus = bulkStatus.value

  let changedCount = 0

  orders.value.forEach((order) => {
    if (selectedIds.has(order.id) && order.status !== nextStatus) {
      order.status = nextStatus
      changedCount += 1
    }
  })

  const message = changedCount > 0
      ? `Статус «${statusLabels[nextStatus]}» установлен. Изменено заказов: ${changedCount}.`
      : 'Изменения не требуются: у выбранных заказов уже установлен этот статус.'

  finishBulkAction(message)
}

function deleteSelectedOrders() {
  if (selectedCount.value === 0) {
    return
  }

  const confirmed = window.confirm(
      `Удалить выбранные заказы (${selectedCount.value})? Отменить удаление без обновления страницы нельзя.`,
  )

  if (!confirmed) {
    return
  }

  const selectedIds = new Set(selectedOrderIds.value)
  const previousCount = orders.value.length

  orders.value = orders.value.filter(
      (order) => !selectedIds.has(order.id),
  )

  const deletedCount = previousCount - orders.value.length

  finishBulkAction(`Удалено заказов: ${deletedCount}.`)
}

function toggleAllFiltered(event) {
  selectedOrderIds.value = event.target.checked
      ? filteredOrders.value.map((order) => order.id)
      : []
}

watch([searchQuery, statusFilter], clearSelection)

watch(selectedOrderIds, (ids) => {
  if (ids.length > 0) {
    actionMessage.value = ''
  }
})

const hasActiveFilters = computed(() => {
  return searchQuery.value !== '' || statusFilter.value !== ''
})

function resetFilters() {
  searchQuery.value = ''
  statusFilter.value = ''
}

const currencyFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
})

const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

const itemsPluralRules = new Intl.PluralRules('ru-RU')

const itemForms = {
  one: 'товар',
  few: 'товара',
  many: 'товаров',
  other: 'товара',
}

function formatCurrency(value) {
  return currencyFormatter.format(value)
}

function formatDate(value) {
  return dateFormatter.format(new Date(`${value}T00:00:00Z`))
}

function formatItemsCount(count) {
  const form = itemsPluralRules.select(count)

  return `${count} ${itemForms[form]}`
}
</script>

<template>
  <main class="orders-page">
    <div class="orders-page__container">
      <RouterLink
          class="orders-page__back-link"
          :to="{ name: 'home' }"
      >
        ← К списку кейсов
      </RouterLink>

      <header class="orders-page__header">
        <h1 class="orders-page__title">Заказы</h1>
        <p class="orders-page__description">
          Отслеживайте и обрабатывайте новые заказы
        </p>
      </header>

      <section
          class="orders-panel"
          aria-labelledby="orders-list-title"
      >
        <div class="orders-panel__header">
          <h2 id="orders-list-title" class="orders-panel__title">
            Список заказов
          </h2>
          <p
              class="orders-panel__count"
              role="status"
              aria-atomic="true"
          >
            Показано: {{ filteredOrders.length }} из {{ orders.length }}
          </p>
        </div>

        <form
            class="orders-filters"
            role="search"
            aria-label="Поиск и фильтрация заказов"
            @submit.prevent
        >
          <div class="orders-filters__field orders-filters__field--search">
            <label class="orders-filters__label" for="orders-search">
              Номер заказа или клиент
            </label>
            <input
                id="orders-search"
                v-model="searchQuery"
                class="orders-filters__control"
                type="search"
                name="ordersSearch"
                placeholder="Например, 100382 или Альфа"
                autocomplete="off"
            >
          </div>

          <div class="orders-filters__field">
            <label class="orders-filters__label" for="orders-status">
              Статус
            </label>
            <select
                id="orders-status"
                v-model="statusFilter"
                class="orders-filters__control"
                name="ordersStatus"
            >
              <option value="">Все статусы</option>
              <option
                  v-for="(label, value) in statusLabels"
                  :key="value"
                  :value="value"
              >
                {{ label }}
              </option>
            </select>
          </div>

          <button
              class="orders-filters__reset"
              type="button"
              :disabled="!hasActiveFilters"
              @click="resetFilters"
          >
            Сбросить фильтры
          </button>
        </form>

        <div
            v-if="selectedCount > 0 || actionMessage"
            class="orders-selection"
            role="group"
            :aria-label="
    actionMessage
      ? 'Результат действия с заказами'
      : 'Действия с выбранными заказами'
  "
        >
          <template v-if="actionMessage">
            <div class="orders-selection__result">
              <p
                  id="orders-action-result"
                  class="orders-selection__message"
                  tabindex="-1"
              >
                {{ actionMessage }}
              </p>

              <button
                  class="orders-selection__clear"
                  type="button"
                  @click="closeActionMessage"
              >
                Закрыть
              </button>
            </div>
          </template>

          <template v-else>
            <div class="orders-selection__summary">
              <p
                  class="orders-selection__count"
                  role="status"
                  aria-atomic="true"
              >
                Выбрано: {{ selectedCount }}
              </p>

              <button
                  class="orders-selection__clear"
                  type="button"
                  @click="clearSelection"
              >
                Снять выделение
              </button>
            </div>

            <div class="orders-selection__actions">
              <form
                  class="orders-selection__status-form"
                  @submit.prevent="applyBulkStatus"
              >
                <div class="orders-selection__status-field">
                  <label
                      class="orders-filters__label"
                      for="orders-bulk-status"
                  >
                    Изменить статус
                  </label>

                  <select
                      id="orders-bulk-status"
                      v-model="bulkStatus"
                      class="orders-filters__control"
                      name="ordersBulkStatus"
                  >
                    <option value="" disabled>Выберите статус</option>
                    <option
                        v-for="(label, value) in statusLabels"
                        :key="value"
                        :value="value"
                    >
                      {{ label }}
                    </option>
                  </select>
                </div>

                <button
                    class="orders-action orders-action--primary"
                    type="submit"
                    :disabled="!bulkStatus"
                >
                  Применить
                </button>
              </form>

              <button
                  class="orders-action orders-action--danger"
                  type="button"
                  @click="deleteSelectedOrders"
              >
                Удалить
              </button>
            </div>
          </template>
        </div>

        <p id="orders-scroll-hint" class="orders-panel__hint">
          На узком экране таблицу можно прокручивать по горизонтали.
        </p>

        <div
            id="orders-table-region"
            class="orders-table-scroll"
            role="region"
            aria-labelledby="orders-list-title"
            aria-describedby="orders-scroll-hint"
            tabindex="0"
        >
          <table class="orders-table">
            <caption class="orders-page__visually-hidden">
              Заказы: номер, клиент, дата, количество товаров, сумма и статус.
            </caption>

            <thead>
            <tr>
              <th scope="col" class="orders-table__selection">
                <input
                    class="orders-checkbox"
                    type="checkbox"
                    aria-label="Выбрать все заказы по текущим фильтрам"
                    :checked="allFilteredSelected"
                    :indeterminate="someFilteredSelected"
                    :disabled="filteredOrders.length === 0"
                    @change="toggleAllFiltered"
                >
              </th>
              <th scope="col">№ заказа</th>
              <th scope="col">Клиент</th>
              <th
                  scope="col"
                  class="orders-table__sortable"
                  :aria-sort="getSortAria('createdAt')"
              >
                <button
                    class="orders-sort"
                    type="button"
                    :aria-label="getSortButtonLabel('createdAt')"
                    @click="toggleSort('createdAt')"
                >
                  <span>Дата</span>
                  <span class="orders-sort__indicator" aria-hidden="true">
      {{
                      sortBy === 'createdAt'
                          ? (sortDirection === 'asc' ? '↑' : '↓')
                          : '↕'
                    }}
    </span>
                </button>
              </th>
              <th scope="col">Товары</th>
              <th
                  scope="col"
                  class="orders-table__amount orders-table__sortable"
                  :aria-sort="getSortAria('total')"
              >
                <button
                    class="orders-sort"
                    type="button"
                    :aria-label="getSortButtonLabel('total')"
                    @click="toggleSort('total')"
                >
                  <span>Сумма</span>
                  <span class="orders-sort__indicator" aria-hidden="true">
      {{
                      sortBy === 'total'
                          ? (sortDirection === 'asc' ? '↑' : '↓')
                          : '↕'
                    }}
    </span>
                </button>
              </th>
              <th scope="col">Статус</th>
            </tr>
            </thead>

            <tbody>
            <tr
                v-for="order in sortedOrders"
                :key="order.id"
                :class="{
    'orders-table__row--selected': selectedOrderIds.includes(order.id),
  }"
            >
              <td class="orders-table__selection">
                <input
                    v-model="selectedOrderIds"
                    class="orders-checkbox"
                    type="checkbox"
                    :value="order.id"
                    :aria-label="`Выбрать заказ № ${order.id}, ${order.customer}`"
                >
              </td>
              <th scope="row" class="orders-table__id">
                {{ order.id }}
              </th>
              <td class="orders-table__customer">
                {{ order.customer }}
              </td>
              <td class="orders-table__date">
                <time :datetime="order.createdAt">
                  {{ formatDate(order.createdAt) }}
                </time>
              </td>
              <td class="orders-table__items">
                {{ formatItemsCount(order.itemsCount) }}
              </td>
              <td class="orders-table__amount">
                {{ formatCurrency(order.total) }}
              </td>
              <td>
                  <span
                      class="order-status"
                      :class="`order-status--${order.status}`"
                  >
                    {{ statusLabels[order.status] }}
                  </span>
              </td>
            </tr>
            <tr v-if="filteredOrders.length === 0">
              <td class="orders-table__empty" colspan="7">
                <p class="orders-table__empty-title">
                  {{ orders.length === 0 ? 'Заказов пока нет' : 'Заказы не найдены' }}
                </p>
                <p class="orders-table__empty-description">
                  {{
                    orders.length === 0
                        ? 'Все демонстрационные заказы удалены. Обновите страницу, чтобы восстановить исходные данные.'
                        : 'Измените запрос или сбросьте фильтры.'
                  }}
                </p>
              </td>
            </tr>
            </tbody>
          </table>
        </div>
      </section>

      <p class="orders-page__demo-note">
        Демонстрационные данные. Изменения статусов и удаление работают только
        в памяти страницы. После обновления исходные заказы восстановятся.
      </p>
    </div>
  </main>
</template>

<style scoped>
/* Локальные токены и основа страницы */

.orders-page {
  --orders-color-background: #f3f6fa;
  --orders-color-surface: #ffffff;
  --orders-color-text: #172337;
  --orders-color-muted: #526175;
  --orders-color-accent: #1456c0;
  --orders-color-accent-hover: #10449a;
  --orders-color-border: #dce3ed;
  --orders-color-table-heading: #f7f9fc;
  --orders-color-danger: #a52c3b;
  --orders-color-danger-background: #fff0f2;

  --orders-color-processing-background: #eaf1ff;
  --orders-color-processing-text: #174ea6;
  --orders-color-delivered-background: #e5f5eb;
  --orders-color-delivered-text: #21613b;
  --orders-color-shipped-background: #edf2fa;
  --orders-color-shipped-text: #365379;
  --orders-color-paused-background: #fff1dc;
  --orders-color-paused-text: #885000;

  min-height: 100vh;
  padding: 24px;
  background: var(--orders-color-background);
  color: var(--orders-color-text);
  font-family: Arial, sans-serif;
  font-size: 16px;
  line-height: 1.5;
}

.orders-page__container {
  max-width: 1440px;
  margin-inline: auto;
}

.orders-page__back-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  margin-bottom: 24px;
  color: var(--orders-color-accent);
  text-underline-offset: 4px;
  transition: color 160ms ease;
}

/* Заголовок страницы */

.orders-page__header {
  margin-bottom: 32px;
}

.orders-page__title {
  margin: 0;
  font-size: clamp(28px, 3vw, 36px);
  font-weight: 700;
  line-height: 1.2;
}

.orders-page__description {
  max-width: 60ch;
  margin: 12px 0 0;
  color: var(--orders-color-muted);
}

/* Панель списка */

.orders-panel {
  min-width: 0;
  border: 1px solid var(--orders-color-border);
  border-radius: 8px;
  background: var(--orders-color-surface);
}

.orders-panel__header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 24px;
  padding: 24px;
}

.orders-panel__title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  line-height: 1.4;
}

.orders-panel__count {
  margin: 0;
  color: var(--orders-color-muted);
  font-size: 14px;
}

.orders-panel__hint {
  margin: 0;
  padding: 0 24px 16px;
  color: var(--orders-color-muted);
  font-size: 14px;
}

/* Поиск и фильтрация */

.orders-filters {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
  padding: 0 24px 24px;
}

.orders-filters__field {
  min-width: 0;
}

.orders-filters__label {
  display: block;
  margin-bottom: 8px;
  color: var(--orders-color-text);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.5;
}

.orders-filters__control {
  display: block;
  width: 100%;
  min-width: 0;
  min-height: 44px;
  padding: 10px 12px;
  border: 1px solid var(--orders-color-border);
  border-radius: 6px;
  background: var(--orders-color-surface);
  color: var(--orders-color-text);
  font: inherit;
  line-height: 1.5;
  transition: border-color 160ms ease;
}

.orders-filters__control::placeholder {
  color: var(--orders-color-muted);
  opacity: 1;
}

.orders-filters__reset {
  justify-self: start;
  min-height: 44px;
  padding: 10px 12px;
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  color: var(--orders-color-accent);
  font: inherit;
  font-weight: 600;
  line-height: 1.5;
  text-align: left;
  cursor: pointer;
  transition: color 160ms ease, background-color 160ms ease;
}

.orders-filters__reset:disabled {
  color: var(--orders-color-muted);
  cursor: default;
}

/* Выбранные заказы */

.orders-selection {
  display: grid;
  gap: 16px;
  margin: 0 24px 16px;
  padding: 16px;
  border-radius: 6px;
  background: var(--orders-color-processing-background);
}

.orders-selection__count {
  margin: 0;
  color: var(--orders-color-processing-text);
  font-weight: 600;
}

.orders-selection__clear {
  min-height: 44px;
  padding: 10px 12px;
  border: 1px solid transparent;
  border-radius: 4px;
  background: transparent;
  color: var(--orders-color-accent);
  font: inherit;
  font-weight: 600;
  line-height: 1.5;
  cursor: pointer;
  transition: color 160ms ease, background-color 160ms ease;
}

.orders-selection__summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 16px;
}

.orders-selection__result {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px 16px;
}

.orders-selection__message {
  flex: 1 1 240px;
  min-width: 0;
  margin: 0;
  padding-block: 10px;
  color: var(--orders-color-text);
  font-weight: 600;
  overflow-wrap: anywhere;
}

.orders-selection__message:focus {
  outline: 2px solid var(--orders-color-accent);
  outline-offset: 4px;
  border-radius: 2px;
}

.orders-selection__result .orders-selection__clear {
  flex: none;
}

.orders-selection__actions {
  display: flex;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 16px;
}

.orders-selection__status-form {
  display: flex;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 12px;
  min-width: 0;
}

.orders-selection__status-field {
  flex: 1 1 220px;
  min-width: 0;
}

.orders-action {
  min-height: 44px;
  padding: 10px 16px;
  border: 1px solid transparent;
  border-radius: 6px;
  font: inherit;
  font-weight: 600;
  line-height: 1.5;
  cursor: pointer;
  transition: background-color 160ms ease, border-color 160ms ease,
  color 160ms ease;
}

.orders-action--primary {
  background: var(--orders-color-accent);
  color: var(--orders-color-surface);
}

.orders-action--danger {
  margin-left: auto;
  border-color: var(--orders-color-danger);
  background: var(--orders-color-surface);
  color: var(--orders-color-danger);
}

.orders-action:disabled {
  border-color: var(--orders-color-border);
  background: var(--orders-color-table-heading);
  color: var(--orders-color-muted);
  cursor: default;
}

/* Таблица и локальная прокрутка */

.orders-table-scroll {
  max-width: 100%;
  overflow-x: auto;
  border-radius: 0 0 8px 8px;
}

.orders-table {
  width: 100%;
  min-width: 900px;
  border-collapse: collapse;
  text-align: left;
}

.orders-table th,
.orders-table td {
  padding: 18px 24px;
  border-bottom: 1px solid var(--orders-color-border);
  vertical-align: middle;
}

.orders-table th.orders-table__sortable {
  padding-inline: 16px;
}

.orders-table thead th {
  background: var(--orders-color-table-heading);
  color: var(--orders-color-muted);
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
}

.orders-table tbody tr:last-child th,
.orders-table tbody tr:last-child td {
  border-bottom: 0;
}

.orders-table__id {
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.orders-table__customer {
  min-width: 220px;
  overflow-wrap: anywhere;
}

.orders-table__date,
.orders-table__items,
.orders-table__amount {
  white-space: nowrap;
}

.orders-table .orders-table__amount {
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.orders-table td.orders-table__amount {
  font-weight: 600;
}

.orders-table .orders-table__empty {
  padding: 48px 24px;
  text-align: center;
  white-space: normal;
}

.orders-table__empty-title {
  margin: 0;
  font-weight: 600;
}

.orders-table__empty-description {
  margin: 8px 0 0;
  color: var(--orders-color-muted);
}

/* Выбор строк */

.orders-table .orders-table__selection {
  width: 64px;
  padding: 6px 10px;
  text-align: center;
}

.orders-checkbox {
  display: block;
  width: 22px;
  height: 22px;
  margin: 0 auto;
  accent-color: var(--orders-color-accent);
  cursor: pointer;
}

.orders-checkbox:disabled {
  cursor: default;
}

.orders-table__row--selected {
  background: var(--orders-color-processing-background);
}

/* Сортировка в заголовках таблицы */

.orders-sort {
  display: inline-flex;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
  min-height: 44px;
  padding: 8px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-weight: inherit;
  line-height: 1.5;
  white-space: nowrap;
  cursor: pointer;
  transition: color 160ms ease, background-color 160ms ease;
}

.orders-sort__indicator {
  display: inline-block;
  flex: none;
  width: 1em;
  text-align: center;
}

.orders-table th[aria-sort] .orders-sort {
  color: var(--orders-color-accent);
}

/* Текстовые статусы */

.order-status {
  display: inline-block;
  padding: 6px 10px;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
  white-space: nowrap;
}

.order-status--processing {
  background: var(--orders-color-processing-background);
  color: var(--orders-color-processing-text);
}

.order-status--delivered {
  background: var(--orders-color-delivered-background);
  color: var(--orders-color-delivered-text);
}

.order-status--shipped {
  background: var(--orders-color-shipped-background);
  color: var(--orders-color-shipped-text);
}

.order-status--paused {
  background: var(--orders-color-paused-background);
  color: var(--orders-color-paused-text);
}

/* Пояснение и доступность */

.orders-page__demo-note {
  margin: 16px 0 0;
  color: var(--orders-color-muted);
  font-size: 14px;
}

.orders-page__visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  padding: 0;
  border: 0;
  clip-path: inset(50%);
  white-space: nowrap;
}

.orders-page__back-link:focus-visible,
.orders-table-scroll:focus-visible,
.orders-filters__control:focus-visible,
.orders-filters__reset:focus-visible,
.orders-sort:focus-visible,
.orders-selection__clear:focus-visible,
.orders-checkbox:focus-visible,
.orders-action:focus-visible{
  outline: 3px solid var(--orders-color-accent);
  outline-offset: 3px;
}

/* Интерактивные состояния */

@media (hover: hover) {
  .orders-page__back-link:hover {
    color: var(--orders-color-accent-hover);
  }

  .orders-filters__control:hover {
    border-color: var(--orders-color-accent);
  }

  .orders-filters__reset:hover:not(:disabled) {
    background: var(--orders-color-table-heading);
    color: var(--orders-color-accent-hover);
  }

  .orders-sort:hover {
    background: var(--orders-color-processing-background);
    color: var(--orders-color-accent);
  }

  .orders-selection__clear:hover {
    background: var(--orders-color-surface);
    color: var(--orders-color-accent-hover);
  }

  .orders-action--primary:hover:not(:disabled) {
    background: var(--orders-color-accent-hover);
  }

  .orders-action--danger:hover:not(:disabled) {
    background: var(--orders-color-danger-background);
  }
}

/* Адаптация */
@media (min-width: 760px) {
  .orders-filters {
    grid-template-columns: minmax(0, 1fr) 220px auto;
    align-items: end;
  }
}

@media (min-width: 1000px) {
  .orders-page {
    padding: 32px 40px 48px;
  }
}

@media (max-width: 599px) {
  .orders-page {
    padding: 16px;
  }

  .orders-page__back-link {
    margin-bottom: 16px;
  }

  .orders-page__header {
    margin-bottom: 24px;
  }

  .orders-panel__header {
    padding: 20px 16px;
  }

  .orders-panel__hint {
    padding-inline: 16px;
  }

  .orders-table th,
  .orders-table td {
    padding-inline: 16px;
  }

  .orders-filters {
    padding-inline: 16px;
  }

  .orders-table th.orders-table__sortable {
    padding-inline: 8px;
  }

  .orders-selection {
    margin-inline: 16px;
  }

  .orders-selection__actions,
  .orders-selection__status-form {
    flex-direction: column;
    align-items: stretch;
    width: 100%;
  }

  .orders-selection__status-field {
    flex: initial;
  }

  .orders-action--danger {
    margin-left: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .orders-page__back-link,
  .orders-filters__control,
  .orders-filters__reset,
  .orders-sort,
  .orders-selection__clear,
  .orders-action {
    transition-duration: 0.01ms;
  }
}
</style>