<script setup>
import { computed, ref, watch } from 'vue'
import BackToCases from '../../components/BackToCases.vue'

const plans = [
  {
    id: 'start',
    name: 'Старт',
    price: 4900,
    description:
        'Базовые инструменты для эффективной работы небольшой команды.',
  },
  {
    id: 'team',
    name: 'Команда',
    price: 8900,
    description:
        'Расширенные возможности для растущих команд и сложных процессов.',
  },
]

const paidOptions = [
  {
    id: 'analytics',
    name: 'Расширенная аналитика',
    price: 1200,
    description:
        'Подробные отчёты и аналитика по данным вашей компании.',
  },
  {
    id: 'history',
    name: 'История изменений',
    price: 600,
    description:
        'Отслеживайте, кто и когда вносил изменения в документы.',
  },
]

const participantPrice = 700
const participantLimits = { min: 0, max: 50 }

const selectedPlanId = ref('start')
const extraParticipants = ref(2)
const selectedOptionIds = ref(['analytics'])
const singleSignOn = ref(false)
const confirmation = ref('')

const currency = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
})

const selectedPlan = computed(() => {
  return plans.find((plan) => plan.id === selectedPlanId.value)
})

const canUseSingleSignOn = computed(() => {
  return selectedPlanId.value === 'team'
})

const selectedOptions = computed(() => {
  return paidOptions.filter((option) => {
    return selectedOptionIds.value.includes(option.id)
  })
})

const participantsCost = computed(() => {
  return extraParticipants.value * participantPrice
})

const summaryLines = computed(() => {
  const lines = [
    {
      id: 'plan',
      label: `Тариф «${selectedPlan.value.name}»`,
      price: selectedPlan.value.price,
    },
  ]

  if (extraParticipants.value > 0) {
    lines.push({
      id: 'participants',
      label: `Доп. участники: ${extraParticipants.value} × ${currency.format(participantPrice)}`,
      price: participantsCost.value,
    })
  }

  for (const option of selectedOptions.value) {
    lines.push({
      id: option.id,
      label: option.name,
      price: option.price,
    })
  }

  if (canUseSingleSignOn.value && singleSignOn.value) {
    lines.push({
      id: 'sso',
      label: 'Единый вход',
      price: 0,
    })
  }

  return lines
})

const total = computed(() => {
  return summaryLines.value.reduce((sum, line) => sum + line.price, 0)
})

function choosePlan(planId) {
  selectedPlanId.value = planId

  if (!canUseSingleSignOn.value) {
    singleSignOn.value = false
  }
}

function changeParticipants(change) {
  extraParticipants.value = Math.max(
      participantLimits.min,
      Math.min(
          participantLimits.max,
          extraParticipants.value + change,
      ),
  )
}

function continueConfiguration() {
  confirmation.value =
      `Вы выбрали тариф «${selectedPlan.value.name}». `
      + `Стоимость: ${currency.format(total.value)} в месяц. `
      + 'Это демонстрация: данные не отправлены, оплата не производится.'
}

watch(
    [
      selectedPlanId,
      extraParticipants,
      () => selectedOptionIds.value.join(','),
      singleSignOn,
    ],
    () => {
      confirmation.value = ''
    },
    { flush: 'sync' },
)
</script>

<template>
  <div class="configurator">
    <main class="configurator__container">
      <div class="configurator__back">
        <BackToCases />
      </div>

      <div class="configurator__intro">
        <h1>Соберите тариф под свою команду</h1>
        <p>
          Выберите нужные возможности — итоговая стоимость
          обновится сразу.
        </p>
      </div>

      <form
          class="configurator__layout"
          @submit.prevent="continueConfiguration"
      >
        <div class="configurator__settings">
          <section
              class="config-panel"
              aria-labelledby="plan-title"
          >
            <h2 id="plan-title">Основа тарифа</h2>

            <div
                class="plan-grid"
                role="radiogroup"
                aria-labelledby="plan-title"
            >
              <label
                  v-for="plan in plans"
                  :key="plan.id"
                  class="plan-card"
                  :class="{
                  'plan-card--selected': selectedPlanId === plan.id,
                }"
              >
                <input
                    class="plan-card__input"
                    type="radio"
                    name="plan"
                    :value="plan.id"
                    :checked="selectedPlanId === plan.id"
                    @change="choosePlan(plan.id)"
                >

                <span class="plan-card__heading">
                  <span class="plan-card__name">{{ plan.name }}</span>
                  <span
                      class="plan-card__indicator"
                      aria-hidden="true"
                  >
                    {{ selectedPlanId === plan.id ? '✓' : '' }}
                  </span>
                </span>

                <span class="plan-card__price">
                  {{ currency.format(plan.price) }}<span>/мес.</span>
                </span>

                <span class="plan-card__description">
                  {{ plan.description }}
                </span>
              </label>
            </div>
          </section>

          <section
              class="config-panel"
              aria-labelledby="participants-title"
          >
            <h2 id="participants-title">
              Дополнительные участники
            </h2>

            <div class="participants">
              <div
                  class="participants__counter"
                  role="group"
                  aria-labelledby="participants-title"
                  aria-describedby="participants-limits"
              >
                <button
                    type="button"
                    aria-label="Убрать одного участника"
                    :disabled="extraParticipants === participantLimits.min"
                    @click="changeParticipants(-1)"
                >
                  −
                </button>

                <output
                    aria-label="Дополнительных участников"
                    aria-live="polite"
                    aria-atomic="true"
                >
                  {{ extraParticipants }}
                </output>

                <button
                    type="button"
                    aria-label="Добавить одного участника"
                    :disabled="extraParticipants === participantLimits.max"
                    @click="changeParticipants(1)"
                >
                  +
                </button>
              </div>

              <div class="participants__description">
                <p class="participants__price">
                  {{ currency.format(participantPrice) }}/мес.
                  за участника
                </p>
                <p>
                  Дополнительные участники сверх тех,
                  что включены в базовый тариф.
                </p>
                <p id="participants-limits">
                  От {{ participantLimits.min }}
                  до {{ participantLimits.max }} дополнительных участников.
                </p>
              </div>
            </div>
          </section>

          <section
              class="config-panel"
              aria-labelledby="options-title"
          >
            <h2 id="options-title">Дополнительные возможности</h2>

            <div class="config-options">
              <label
                  v-for="option in paidOptions"
                  :key="option.id"
                  class="config-option"
                  :class="{
                  'config-option--selected':
                    selectedOptionIds.includes(option.id),
                }"
              >
                <input
                    v-model="selectedOptionIds"
                    type="checkbox"
                    :value="option.id"
                    :aria-describedby="`option-description-${option.id}`"
                >

                <span class="config-option__content">
                  <span class="config-option__heading">
                    <span class="config-option__name">
                      {{ option.name }}
                    </span>
                    <span class="config-option__price">
                      {{ currency.format(option.price) }}/мес.
                    </span>
                  </span>

                  <span
                      :id="`option-description-${option.id}`"
                      class="config-option__description"
                  >
                    {{ option.description }}
                  </span>
                </span>
              </label>

              <label
                  class="config-option"
                  :class="{
                  'config-option--disabled': !canUseSingleSignOn,
                  'config-option--selected': singleSignOn,
                }"
              >
                <input
                    v-model="singleSignOn"
                    type="checkbox"
                    :disabled="!canUseSingleSignOn"
                    aria-describedby="sso-description"
                >

                <span class="config-option__content">
                  <span class="config-option__heading">
                    <span class="config-option__name">
                      Единый вход
                    </span>
                    <span class="config-option__price">
                      Без доплаты
                    </span>
                  </span>

                  <span
                      id="sso-description"
                      class="config-option__description"
                  >
                    {{
                      canUseSingleSignOn
                          ? 'Вход через корпоративную учётную запись.'
                          : 'Доступен только на тарифе «Команда».'
                    }}
                  </span>
                </span>
              </label>
            </div>
          </section>
        </div>

        <section
            class="config-summary"
            aria-labelledby="summary-title"
        >
          <h2 id="summary-title">Ваш тариф</h2>

          <dl class="config-summary__lines">
            <div
                v-for="line in summaryLines"
                :key="line.id"
                class="config-summary__line"
            >
              <dt>{{ line.label }}</dt>
              <dd>{{ currency.format(line.price) }}</dd>
            </div>
          </dl>

          <div class="config-summary__total">
            <p>Итого в месяц</p>
            <p
                class="config-summary__amount"
                role="status"
                aria-atomic="true"
            >
              <span class="visually-hidden">Итого в месяц: </span>
              {{ currency.format(total) }}
            </p>
          </div>

          <p class="config-summary__note">
            Расчёт за месяц. Цены демонстрационные,
            списания не производятся.
          </p>

          <button
              class="config-summary__continue"
              type="submit"
          >
            Продолжить
          </button>

          <p
              class="config-summary__confirmation"
              role="status"
              aria-atomic="true"
          >
            {{ confirmation }}
          </p>
        </section>
      </form>
    </main>
  </div>
</template>

<style scoped>
.configurator {
  --config-accent: #6243c6;
  --config-accent-hover: #4e33a7;
  --config-text: #14212c;
  --config-muted: #596773;
  --config-border: #dce1e6;
  --back-link-color: var(--config-muted);
  --back-link-accent: var(--config-accent);

  min-height: 100vh;
  background: #f5f6f7;
  color: var(--config-text);
  font-family: Arial, sans-serif;
  line-height: 1.5;
}

.configurator,
.configurator *,
.configurator *::before,
.configurator *::after {
  box-sizing: border-box;
}

.configurator__container {
  width: min(100% - 64px, 1320px);
  margin-inline: auto;
  padding-block: 24px 64px;
}

.configurator__back {
  margin-bottom: 36px;
}

.configurator__intro {
  margin-bottom: 36px;
}

.configurator__intro h1 {
  margin: 0;
  font-size: clamp(30px, 3.4vw, 46px);
  line-height: 1.15;
  letter-spacing: -0.03em;
}

.configurator__intro p {
  max-width: 850px;
  margin: 20px 0 0;
  color: var(--config-muted);
  font-size: 18px;
}

.configurator__layout {
  display: grid;
  grid-template-columns: minmax(0, 1.8fr) minmax(320px, 1fr);
  align-items: start;
  gap: 24px;
}

.configurator__settings {
  display: grid;
  gap: 16px;
  min-width: 0;
}

.config-panel,
.config-summary {
  min-width: 0;
  padding: 24px;
  border: 1px solid var(--config-border);
  border-radius: 12px;
  background: #fff;
}

.config-panel h2 {
  margin: 0 0 22px;
  font-size: 22px;
  line-height: 1.3;
}

.plan-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.plan-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
  padding: 22px;
  border: 2px solid var(--config-border);
  border-radius: 12px;
  cursor: pointer;
}

.plan-card--selected {
  border-color: var(--config-accent);
  background: #f2eefb;
}

.plan-card__input {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
}

.plan-card:has(.plan-card__input:focus-visible) {
  outline: 3px solid var(--config-accent);
  outline-offset: 4px;
}

.plan-card__heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.plan-card__name {
  font-size: 25px;
}

.plan-card__indicator {
  display: grid;
  flex: none;
  place-items: center;
  width: 28px;
  height: 28px;
  border: 2px solid #adb6bf;
  border-radius: 50%;
  color: #fff;
  font-size: 18px;
}

.plan-card--selected .plan-card__indicator {
  border-color: var(--config-accent);
  background: var(--config-accent);
}

.plan-card__price {
  font-size: 25px;
  line-height: 1.3;
}

.plan-card__price span {
  font-size: 18px;
}

.plan-card__description {
  color: var(--config-muted);
}

.participants {
  display: flex;
  align-items: center;
  gap: 24px;
}

.participants__counter {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 12px;
  border: 1px solid var(--config-border);
  border-radius: 12px;
}

.participants__counter button {
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--config-text);
  font: inherit;
  font-size: 28px;
  cursor: pointer;
}

.participants__counter button:disabled {
  color: #909aa4;
  cursor: default;
}

.participants__counter output {
  min-width: 40px;
  font-size: 28px;
  font-weight: 700;
  text-align: center;
  font-variant-numeric: tabular-nums;
}

.participants__description p {
  margin: 8px 0 0;
  color: var(--config-muted);
}

.participants__description .participants__price {
  margin-top: 0;
  color: var(--config-text);
  font-weight: 600;
}

#participants-limits {
  font-size: 14px;
}

.config-options {
  display: grid;
  gap: 12px;
}

.config-option {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 18px;
  border: 1px solid transparent;
  border-radius: 10px;
  cursor: pointer;
}

.config-option--selected {
  background: #f2eefb;
}

.config-option--disabled {
  background: #f4f5f6;
  cursor: not-allowed;
}

.config-option input {
  flex: none;
  width: 22px;
  height: 22px;
  margin: 3px 0 0;
  accent-color: var(--config-accent);
}

.config-option__content {
  display: grid;
  flex: 1;
  gap: 6px;
  min-width: 0;
}

.config-option__heading {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px 16px;
}

.config-option__name {
  font-weight: 600;
}

.config-option__price {
  white-space: nowrap;
}

.config-option__description {
  color: var(--config-muted);
  font-size: 14px;
}

.config-option--disabled .config-option__name,
.config-option--disabled .config-option__price {
  color: var(--config-muted);
}

.config-summary {
  position: sticky;
  top: 24px;
  padding: 28px;
}

.config-summary h2 {
  margin: 0 0 28px;
  font-size: 30px;
  line-height: 1.2;
}

.config-summary__lines {
  display: grid;
  gap: 20px;
  margin: 0;
}

.config-summary__line {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 16px;
}

.config-summary__line dt {
  overflow-wrap: anywhere;
}

.config-summary__line dd {
  margin: 0;
  text-align: right;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.config-summary__total {
  margin-top: 28px;
  padding-top: 24px;
  border-top: 1px solid var(--config-border);
}

.config-summary__total > p {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
}

.config-summary__total .config-summary__amount {
  margin-top: 8px;
  font-size: clamp(36px, 4vw, 52px);
  line-height: 1.2;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}

.config-summary__note {
  margin: 20px 0 28px;
  color: var(--config-muted);
}

.config-summary__continue {
  width: 100%;
  min-height: 54px;
  padding: 12px 20px;
  border: 0;
  border-radius: 9px;
  background: var(--config-accent);
  color: #fff;
  font: inherit;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
}

.config-summary__confirmation {
  margin: 0;
  color: var(--config-muted);
  font-size: 14px;
  overflow-wrap: anywhere;
}

.config-summary__confirmation:not(:empty) {
  margin-top: 20px;
}

.participants__counter button:focus-visible,
.config-option input:focus-visible,
.config-summary__continue:focus-visible {
  outline: 3px solid var(--config-accent);
  outline-offset: 4px;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

@media (hover: hover) {
  .plan-card:hover {
    border-color: var(--config-accent);
  }

  .participants__counter button:hover:not(:disabled) {
    background: #f2eefb;
  }

  .config-summary__continue:hover {
    background: var(--config-accent-hover);
  }
}

@media (max-width: 1099px) {
  .configurator__layout {
    grid-template-columns: minmax(0, 1fr) 320px;
    gap: 20px;
  }

  .plan-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .participants {
    align-items: flex-start;
    flex-direction: column;
    gap: 16px;
  }
}

@media (max-width: 799px) {
  .configurator__layout {
    grid-template-columns: minmax(0, 1fr);
  }

  .config-summary {
    position: static;
  }

  .plan-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 539px) {
  .configurator__container {
    width: calc(100% - 32px);
    padding-bottom: 32px;
  }

  .configurator__back {
    margin-bottom: 24px;
  }

  .configurator__intro p {
    font-size: 16px;
  }

  .config-panel,
  .config-summary {
    padding: 20px;
  }

  .plan-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .config-option {
    padding: 12px;
  }

  .config-summary__line {
    gap: 12px;
    font-size: 14px;
  }
}
</style>