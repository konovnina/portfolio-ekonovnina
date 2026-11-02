<script setup>
import { computed, nextTick, reactive, ref } from 'vue'
import { IMaskComponent } from 'vue-imask'

const currentStep = ref(1)

const contact = reactive({
  name: '',
  email: '',
  phone: '',
})

const errors = reactive({
  name: '',
  email: '',
})

const task = reactive({
  projectType: '',
  stage: '',
  description: '',
  startDate: '',
  budget: '',
})

const taskErrors = reactive({
  projectType: '',
  stage: '',
  description: '',
  budget: '',
})

const projectTypes = [
  { value: 'website', label: 'Сайт' },
  { value: 'store', label: 'Интернет-магазин' },
  { value: 'interface', label: 'Интерфейс продукта' },
]

const stages = [
  { value: 'idea', label: 'Есть идея' },
  { value: 'design', label: 'Есть дизайн' },
  { value: 'existing', label: 'Есть работающий продукт' },
]

const budgets = [
  'До 150 000 ₽',
  '150 000–300 000 ₽',
  'Более 300 000 ₽',
  'Пока не определён',
]

const submitted = ref(false)

const review = computed(() => ({
  name: contact.name.trim(),
  email: contact.email.trim(),
  phone: contact.phone.trim(),
  projectType: projectTypes.find(
      (type) => type.value === task.projectType,
  )?.label ?? '',
  stage: stages.find(
      (stage) => stage.value === task.stage,
  )?.label ?? '',
  description: task.description.trim(),
  startDate: task.startDate
      ? task.startDate.split('-').reverse().join('.')
      : 'Не указана',
  budget: task.budget,
}))

function editContacts() {
  currentStep.value = 1
}

function editTask() {
  currentStep.value = 2
}

function submitDemo() {
  submitted.value = true
}

function continueToReview() {
  taskErrors.projectType = task.projectType
      ? ''
      : 'Выберите тип проекта.'
  taskErrors.stage = task.stage
      ? ''
      : 'Выберите стадию проекта.'
  taskErrors.description = task.description.trim()
      ? ''
      : 'Кратко опишите задачу.'
  taskErrors.budget = task.budget
      ? ''
      : 'Выберите бюджет.'

  const firstInvalidField = [
    ['projectType', 'project-type-website'],
    ['stage', 'stage-idea'],
    ['description', 'description'],
    ['budget', 'budget'],
  ].find(([field]) => taskErrors[field])

  if (firstInvalidField) {
    nextTick(() => {
      document.getElementById(firstInvalidField[1])?.focus()
    })
    return
  }

  currentStep.value = 3
}

function returnToTask() {
  currentStep.value = 2
}

function focusStepHeading() {
  document.getElementById('page-title')?.focus()
}

function continueToTask() {
  errors.name = contact.name.trim()
      ? ''
      : 'Укажите, как к вам обращаться.'

  const email = contact.email.trim()

  if (!email) {
    errors.email = 'Укажите электронную почту.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Проверьте адрес электронной почты.'
  } else {
    errors.email = ''
  }

  const phoneDigits = contact.phone.replace(/\D/g, '')

  errors.phone = phoneDigits && !/^7\d{10}$/.test(phoneDigits)
      ? 'Введите номер полностью: +7 (999) 999-99-99.'
      : ''

  const invalidField = ['name', 'email', 'phone'].find(
      (field) => errors[field],
  )

  if (invalidField) {
    nextTick(() => {
      document.getElementById(invalidField)?.focus()
    })

    return
  }

  currentStep.value = 2
}

function returnToContacts() {
  currentStep.value = 1
}
</script>

<template>
  <main class="application">
    <div class="application__container">
      <RouterLink class="application__back-link" :to="{ name: 'home' }">
        ← К списку кейсов
      </RouterLink>

      <div class="application__layout">
        <div class="application__rail">
          <h2 id="aside-title" class="application__rail-heading">
            Ваша заявка
          </h2>
          <nav class="steps" aria-label="Этапы заполнения заявки">
            <ol class="steps__list">
              <li
                v-for="step in [
                  { number: 1, label: 'О вас' },
                  { number: 2, label: 'Задача' },
                  { number: 3, label: 'Проверка' },
                ]"
                :key="step.number"
                class="steps__item"
                :class="{
                  'steps__item--current':
                    !submitted && currentStep === step.number,
                  'steps__item--completed':
                    submitted || currentStep > step.number,
                }"
                :aria-current="
                  !submitted && currentStep === step.number ? 'step' : undefined
                "
              >
                <span class="steps__number" aria-hidden="true">
                  {{
                    submitted || currentStep > step.number ? '✓' : step.number
                  }}
                </span>
                <span class="steps__label">{{ step.label }}</span>
              </li>
            </ol>
          </nav>
          <aside class="application__aside" aria-label="Информация о заявке">
            <p>Формат: консультация</p>
            <p>Длительность: 30 минут</p>

            <div class="application__aside-section">
              <h3>О демонстрации</h3>
              <p>
                Используйте вымышленные контактные данные. Форма работает только
                в браузере: данные никуда не отправляются.
              </p>
            </div>
          </aside>
        </div>
        <section class="application__main" aria-labelledby="page-title">
          <Transition
            name="step-fade"
            mode="out-in"
            @after-enter="focusStepHeading"
          >
            <div
              v-if="currentStep === 1"
              key="contacts"
              class="application__step"
            >
              <h1 id="page-title" tabindex="-1">Как с вами связаться?</h1>
              <p class="application__lead">
                Укажите контактные данные, чтобы заполнить демонстрационную
                заявку.
              </p>

              <form
                class="contact-form"
                novalidate
                @submit.prevent="continueToTask"
              >
                <div class="field">
                  <label class="field__label" for="name">
                    Как к вам обращаться?
                    <span class="field__required" aria-label="обязательное поле"
                      >*</span
                    >
                  </label>
                  <input
                    id="name"
                    v-model="contact.name"
                    class="field__control"
                    :class="{ 'field__control--invalid': errors.name }"
                    type="text"
                    name="name"
                    autocomplete="name"
                    required
                    :aria-invalid="errors.name ? 'true' : undefined"
                    :aria-describedby="errors.name ? 'name-error' : undefined"
                    @input="errors.name = ''"
                  />
                  <p v-if="errors.name" id="name-error" class="field__error">
                    {{ errors.name }}
                  </p>
                </div>

                <div class="field">
                  <label class="field__label" for="email">
                    Электронная почта
                    <span class="field__required" aria-label="обязательное поле"
                      >*</span
                    >
                  </label>
                  <input
                    id="email"
                    v-model="contact.email"
                    class="field__control"
                    :class="{ 'field__control--invalid': errors.email }"
                    type="email"
                    name="email"
                    autocomplete="email"
                    inputmode="email"
                    required
                    :aria-invalid="errors.email ? 'true' : undefined"
                    :aria-describedby="
                      errors.email ? 'email-error' : 'email-hint'
                    "
                    @input="errors.email = ''"
                  />
                  <p id="email-hint" class="field__hint">
                    Для демонстрации используйте вымышленный адрес.
                  </p>
                  <p v-if="errors.email" id="email-error" class="field__error">
                    {{ errors.email }}
                  </p>
                </div>

                <div class="field">
                  <label class="field__label" for="phone"> Телефон </label>

                  <IMaskComponent
                    id="phone"
                    v-model:masked="contact.phone"
                    class="field__control"
                    :class="{ 'field__control--invalid': errors.phone }"
                    mask="+{7} (000) 000-00-00"
                    :lazy="true"
                    type="tel"
                    name="phone"
                    autocomplete="tel"
                    inputmode="tel"
                    placeholder="+7 (999) 999-99-99"
                    :aria-invalid="errors.phone ? 'true' : undefined"
                    :aria-describedby="
                      errors.phone ? 'phone-hint phone-error' : 'phone-hint'
                    "
                    @accept="errors.phone = ''"
                  />

                  <p id="phone-hint" class="field__hint">
                    Необязательно. Формат: +7 (999) 999-99-99.
                  </p>

                  <p v-if="errors.phone" id="phone-error" class="field__error">
                    {{ errors.phone }}
                  </p>
                </div>

                <p class="contact-form__note">
                  Контакты используются только внутри этой демонстрационной
                  формы.
                </p>

                <p class="application__mobile-notice">
                  Демо: данные никуда не отправляются.
                </p>

                <div class="form-actions form-actions--single">
                  <button class="button button--primary" type="submit">
                    Продолжить
                  </button>
                </div>
              </form>
            </div>

            <div
              v-else-if="currentStep === 2"
              key="task"
              class="application__step"
            >
              <h1 id="page-title" tabindex="-1">Расскажите о задаче</h1>
              <p class="application__lead">
                Выберите тип проекта и кратко опишите, что нужно сделать.
              </p>

              <form
                class="contact-form"
                novalidate
                @submit.prevent="continueToReview"
              >
                <fieldset
                  class="choice-group"
                  :aria-describedby="
                    taskErrors.projectType ? 'project-type-error' : undefined
                  "
                >
                  <legend class="field__label">
                    Тип проекта
                    <span class="field__required" aria-label="обязательное поле"
                      >*</span
                    >
                  </legend>

                  <div class="project-types">
                    <label
                      v-for="type in projectTypes"
                      :key="type.value"
                      class="project-type"
                      :class="{
                        'project-type--selected':
                          task.projectType === type.value,
                      }"
                    >
                      <input
                        :id="`project-type-${type.value}`"
                        v-model="task.projectType"
                        type="radio"
                        name="projectType"
                        :value="type.value"
                        :aria-invalid="
                          taskErrors.projectType ? 'true' : undefined
                        "
                        @change="taskErrors.projectType = ''"
                      />
                      <span>{{ type.label }}</span>
                    </label>
                  </div>

                  <p
                    v-if="taskErrors.projectType"
                    id="project-type-error"
                    class="field__error"
                  >
                    {{ taskErrors.projectType }}
                  </p>
                </fieldset>

                <fieldset
                  class="choice-group"
                  :aria-describedby="
                    taskErrors.stage ? 'stage-error' : undefined
                  "
                >
                  <legend class="field__label">
                    На какой стадии проект?
                    <span class="field__required" aria-label="обязательное поле"
                      >*</span
                    >
                  </legend>

                  <div class="stage-options">
                    <label v-for="stage in stages" :key="stage.value">
                      <input
                        :id="`stage-${stage.value}`"
                        v-model="task.stage"
                        type="radio"
                        name="stage"
                        :value="stage.value"
                        :aria-invalid="taskErrors.stage ? 'true' : undefined"
                        @change="taskErrors.stage = ''"
                      />
                      <span>{{ stage.label }}</span>
                    </label>
                  </div>

                  <p
                    v-if="taskErrors.stage"
                    id="stage-error"
                    class="field__error"
                  >
                    {{ taskErrors.stage }}
                  </p>
                </fieldset>

                <div class="field">
                  <label class="field__label" for="description">
                    Кратко опишите задачу
                    <span class="field__required" aria-label="обязательное поле"
                      >*</span
                    >
                  </label>
                  <textarea
                    id="description"
                    v-model="task.description"
                    class="field__control field__control--textarea"
                    :class="{
                      'field__control--invalid': taskErrors.description,
                    }"
                    name="description"
                    rows="5"
                    :aria-invalid="taskErrors.description ? 'true' : undefined"
                    :aria-describedby="
                      taskErrors.description ? 'description-error' : undefined
                    "
                    @input="taskErrors.description = ''"
                  />
                  <p
                    v-if="taskErrors.description"
                    id="description-error"
                    class="field__error"
                  >
                    {{ taskErrors.description }}
                  </p>
                </div>

                <div class="task-details">
                  <div class="field">
                    <label class="field__label" for="start-date">
                      Когда планируете начать?
                    </label>
                    <input
                      id="start-date"
                      v-model="task.startDate"
                      class="field__control"
                      type="date"
                      name="startDate"
                    />
                  </div>

                  <div class="field">
                    <label class="field__label" for="budget">
                      Бюджет проекта
                      <span
                        class="field__required"
                        aria-label="обязательное поле"
                        >*</span
                      >
                    </label>
                    <select
                      id="budget"
                      v-model="task.budget"
                      class="field__control"
                      :class="{ 'field__control--invalid': taskErrors.budget }"
                      name="budget"
                      :aria-invalid="taskErrors.budget ? 'true' : undefined"
                      :aria-describedby="
                        taskErrors.budget ? 'budget-error' : undefined
                      "
                      @change="taskErrors.budget = ''"
                    >
                      <option value="" disabled>Выберите бюджет</option>
                      <option
                        v-for="budget in budgets"
                        :key="budget"
                        :value="budget"
                      >
                        {{ budget }}
                      </option>
                    </select>
                    <p
                      v-if="taskErrors.budget"
                      id="budget-error"
                      class="field__error"
                    >
                      {{ taskErrors.budget }}
                    </p>
                  </div>
                </div>

                <p class="application__mobile-notice">
                  Демо: данные никуда не отправляются.
                </p>

                <div class="form-actions">
                  <button
                    class="button button--secondary"
                    type="button"
                    @click="returnToContacts"
                  >
                    Назад
                  </button>
                  <button class="button button--primary" type="submit">
                    Продолжить
                  </button>
                </div>
              </form>
            </div>

            <div v-else-if="!submitted" key="review" class="application__step">
              <h1 id="page-title" tabindex="-1">Проверьте заявку</h1>
              <p class="application__lead">
                Если нужно что-то исправить, вернитесь к соответствующему
                разделу.
              </p>

              <div class="review">
                <section
                  class="review__section"
                  aria-labelledby="review-contacts-title"
                >
                  <div class="review__heading">
                    <h2 id="review-contacts-title">О вас</h2>
                    <button
                      class="review__edit"
                      type="button"
                      aria-label="Изменить контактные данные"
                      @click="editContacts"
                    >
                      Изменить
                    </button>
                  </div>

                  <dl class="review__details">
                    <div>
                      <dt>Имя</dt>
                      <dd>{{ review.name }}</dd>
                    </div>
                    <div>
                      <dt>Электронная почта</dt>
                      <dd>{{ review.email }}</dd>
                    </div>
                    <div v-if="review.phone">
                      <dt>Телефон</dt>
                      <dd>{{ review.phone }}</dd>
                    </div>
                  </dl>
                </section>

                <section
                  class="review__section"
                  aria-labelledby="review-task-title"
                >
                  <div class="review__heading">
                    <h2 id="review-task-title">О задаче</h2>
                    <button
                      class="review__edit"
                      type="button"
                      aria-label="Изменить данные о задаче"
                      @click="editTask"
                    >
                      Изменить
                    </button>
                  </div>

                  <dl class="review__details">
                    <div>
                      <dt>Тип проекта</dt>
                      <dd>{{ review.projectType }}</dd>
                    </div>
                    <div>
                      <dt>Стадия</dt>
                      <dd>{{ review.stage }}</dd>
                    </div>
                    <div>
                      <dt>Описание</dt>
                      <dd class="review__description">
                        {{ review.description }}
                      </dd>
                    </div>
                    <div>
                      <dt>Планируемое начало</dt>
                      <dd>{{ review.startDate }}</dd>
                    </div>
                    <div>
                      <dt>Бюджет</dt>
                      <dd>{{ review.budget }}</dd>
                    </div>
                  </dl>
                </section>
              </div>

              <p class="application__mobile-notice">
                Демо: данные никуда не отправляются.
              </p>

              <div class="form-actions">
                <button
                  class="button button--secondary"
                  type="button"
                  @click="returnToTask"
                >
                  Назад
                </button>
                <button
                  class="button button--primary"
                  type="button"
                  @click="submitDemo"
                >
                  Отправить заявку
                </button>
              </div>
            </div>

            <div
              v-else
              key="success"
              class="application__step application__step--success"
            >
              <h1 id="page-title" tabindex="-1">Демонстрация завершена</h1>
              <p class="application__lead">
                Заявка заполнена для демонстрации. Данные никуда не отправлены.
              </p>
              <RouterLink class="application__back-link" :to="{ name: 'home' }">
                Вернуться к списку кейсов
              </RouterLink>
            </div>
          </Transition>
        </section>
      </div>
    </div>
  </main>
</template>

<style scoped>
/* Локальные токены и основа страницы */
.application {
  --application-color-text: #203936;
  --application-color-muted: #536c67;
  --application-color-accent: #1d6b62;
  --application-color-accent-hover: #185d55;
  --application-color-error: #b02e40;
  --application-color-border: #b8cbc6;
  --application-color-background: #dff1eb;
  --application-color-surface: #ffffff;
  --application-color-rail: #eef8f4;
  --application-color-selected: #e5f3ed;
  --application-color-divider: #dce7e2;
  --application-color-success: #23734e;
  --application-space-1: 4px;
  --application-space-2: 8px;
  --application-space-3: 12px;
  --application-space-4: 16px;
  --application-space-5: 24px;
  --application-space-6: 32px;
  --application-space-7: 48px;
  --application-font-small: 0.875rem;
  --application-font-body: 1rem;
  --application-font-heading: clamp(1.625rem, 2.5vw, 2.125rem);
  --application-radius-control: 6px;
  --application-radius-panel: 16px;
  --application-container-width: 1100px;
  --application-shadow: 0 18px 48px rgb(29 66 56 / 10%);

  min-height: 100vh;
  padding: var(--application-space-6) var(--application-space-5)
    var(--application-space-7);
  background: var(--application-color-background);
  color: var(--application-color-text);
  font-family: Arial, sans-serif;
  font-size: var(--application-font-body);
  line-height: 1.5;
}

.application *,
.application *::before,
.application *::after {
  box-sizing: border-box;
}

.application button,
.application input,
.application select,
.application textarea {
  font: inherit;
}

.application__container {
  max-width: var(--application-container-width);
  margin-inline: auto;
}

.application__back-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  margin-bottom: var(--application-space-4);
  color: var(--application-color-accent);
  text-underline-offset: 4px;
  transition: color 160ms ease;
}

.application__layout {
  display: grid;
  grid-template-columns: 272px minmax(0, 1fr);
  overflow: clip;
  border: 8px solid var(--application-color-surface);
  border-radius: var(--application-radius-panel);
  background: var(--application-color-surface);
  box-shadow: var(--application-shadow);
}

/* Левая панель: этапы и постоянная информация о демо */
.application__rail {
  min-width: 0;
  padding: var(--application-space-6);
  background: var(--application-color-rail);
}

.application__rail-heading {
  margin: 0 0 var(--application-space-6);
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.3;
}

.steps__list {
  display: grid;
  gap: var(--application-space-6);
  margin: 0;
  padding: 0;
  list-style: none;
}

.steps__item {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--application-space-3);
  min-width: 0;
  color: var(--application-color-muted);
  font-size: var(--application-font-small);
}

.steps__item:not(:last-child)::after {
  position: absolute;
  top: 40px;
  left: 17px;
  width: 1px;
  height: 20px;
  background: var(--application-color-border);
  content: '';
}

.steps__number {
  display: grid;
  flex: 0 0 36px;
  height: 36px;
  place-items: center;
  border: 1px solid var(--application-color-border);
  border-radius: 50%;
  background: var(--application-color-rail);
  font-weight: 600;
}

.steps__item--current {
  color: var(--application-color-text);
  font-weight: 700;
}

.steps__item--current .steps__number {
  border-color: var(--application-color-accent);
  background: var(--application-color-accent);
  color: var(--application-color-surface);
}

.steps__item--completed {
  color: var(--application-color-success);
}

.steps__item--completed .steps__number {
  border-color: var(--application-color-success);
  background: var(--application-color-success);
  color: var(--application-color-surface);
}

.application__aside {
  margin-top: var(--application-space-7);
  color: var(--application-color-muted);
  font-size: var(--application-font-small);
  overflow-wrap: anywhere;
}

.application__aside p {
  margin: 0 0 var(--application-space-2);
}

.application__aside-section {
  margin-top: var(--application-space-5);
  padding-top: var(--application-space-5);
  border-top: 1px solid var(--application-color-border);
}

.application__aside h3 {
  margin: 0 0 var(--application-space-2);
  color: var(--application-color-text);
  font-size: var(--application-font-small);
  font-weight: 700;
}

/* Рабочая область */
.application__main {
  min-width: 0;
  padding: var(--application-space-7);
}

.application__step > h1 {
  margin: 0;
  font-size: var(--application-font-heading);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.025em;
  overflow-wrap: anywhere;
}

.application__lead {
  max-width: 56ch;
  margin: var(--application-space-3) 0 var(--application-space-6);
  color: var(--application-color-muted);
}

.contact-form {
  min-width: 0;
}

/* Поля и сообщения */
.field,
.choice-group {
  min-width: 0;
  margin: 0 0 var(--application-space-5);
}

.field__label {
  display: block;
  margin-bottom: var(--application-space-2);
  color: var(--application-color-text);
  font-size: var(--application-font-small);
  font-weight: 600;
  line-height: 1.5;
}

.field__required,
.field__error {
  color: var(--application-color-error);
}

.field__control {
  display: block;
  width: 100%;
  min-width: 0;
  min-height: 48px;
  padding: var(--application-space-3) var(--application-space-4);
  border: 1px solid var(--application-color-border);
  border-radius: var(--application-radius-control);
  background: var(--application-color-surface);
  color: var(--application-color-text);
  transition:
    border-color 160ms ease,
    background-color 160ms ease;
}

.field__control::placeholder {
  color: var(--application-color-muted);
  opacity: 1;
}

.field__control--textarea {
  min-height: 128px;
  resize: vertical;
}

.field__hint,
.field__error {
  margin: var(--application-space-2) 0 0;
  font-size: var(--application-font-small);
  line-height: 1.5;
}

.field__hint,
.contact-form__note {
  color: var(--application-color-muted);
}

.contact-form__note {
  margin: var(--application-space-6) 0 var(--application-space-5);
  font-size: var(--application-font-small);
}

/* Радиогруппы и компоновка второго шага */
.choice-group {
  padding: 0;
  border: 0;
}

.choice-group legend {
  padding: 0;
}

.project-types,
.stage-options,
.task-details {
  display: grid;
  gap: var(--application-space-3);
}

.project-type {
  display: flex;
  align-items: flex-start;
  gap: var(--application-space-3);
  min-width: 0;
  min-height: 48px;
  padding: var(--application-space-3) var(--application-space-4);
  border: 1px solid var(--application-color-border);
  border-radius: var(--application-radius-control);
  background: var(--application-color-surface);
  font-size: var(--application-font-small);
  cursor: pointer;
  transition:
    border-color 160ms ease,
    background-color 160ms ease;
}

.project-type--selected {
  border-color: var(--application-color-accent);
  background: var(--application-color-selected);
}

.stage-options {
  gap: var(--application-space-1);
}

.stage-options label {
  display: flex;
  align-items: flex-start;
  gap: var(--application-space-3);
  min-height: 44px;
  padding-block: 10px;
  font-size: var(--application-font-small);
  cursor: pointer;
}

.stage-options input,
.project-type input {
  flex: none;
  width: 16px;
  height: 16px;
  margin: 3px 0 0;
  accent-color: var(--application-color-accent);
}

/* Сводка: смысловые секции без отдельных карточек */
.review {
  margin-bottom: var(--application-space-6);
}

.review__section {
  padding-block: var(--application-space-5);
  border-top: 1px solid var(--application-color-divider);
}

.review__section:last-child {
  border-bottom: 1px solid var(--application-color-divider);
}

.review__heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--application-space-2) var(--application-space-4);
  margin-bottom: var(--application-space-4);
}

.review__heading h2 {
  margin: 0;
  font-size: 1.125rem;
  font-weight: 600;
}

.review__edit {
  flex: none;
  min-height: 44px;
  padding: var(--application-space-2);
  border: 0;
  border-radius: var(--application-radius-control);
  background: transparent;
  color: var(--application-color-accent);
  font-size: var(--application-font-small);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 4px;
  cursor: pointer;
  transition: color 160ms ease;
}

.review__details {
  display: grid;
  gap: var(--application-space-4);
  margin: 0;
}

.review__details > div {
  min-width: 0;
}

.review__details dt {
  margin-bottom: var(--application-space-1);
  color: var(--application-color-muted);
  font-size: var(--application-font-small);
}

.review__details dd {
  min-width: 0;
  margin: 0;
  overflow-wrap: anywhere;
}

.review__description {
  white-space: pre-wrap;
}

/* Действия и завершение */
.application__mobile-notice {
  display: none;
  margin: 0 0 var(--application-space-4);
  color: var(--application-color-muted);
  font-size: var(--application-font-small);
}

.form-actions {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--application-space-3);
  margin-top: var(--application-space-5);
  padding-top: var(--application-space-5);
  border-top: 1px solid var(--application-color-divider);
}

.form-actions--single {
  justify-content: flex-end;
}

.button {
  min-width: 112px;
  min-height: 48px;
  padding: var(--application-space-3) var(--application-space-5);
  border: 1px solid var(--application-color-accent);
  border-radius: var(--application-radius-control);
  font-weight: 600;
  line-height: 1.4;
  text-align: center;
  cursor: pointer;
  transition:
    background-color 160ms ease,
    border-color 160ms ease,
    color 160ms ease;
}

.button--primary {
  background: var(--application-color-accent);
  color: var(--application-color-surface);
}

.button--secondary {
  border-color: var(--application-color-border);
  background: var(--application-color-surface);
  color: var(--application-color-text);
}

.application__step--success .application__back-link {
  margin-bottom: 0;
}

/* Взаимодействие и состояния ошибок */
@media (hover: hover) {
  .application__back-link:hover,
  .review__edit:hover {
    color: var(--application-color-accent-hover);
  }

  .field__control:hover:not(:disabled),
  .project-type:hover {
    border-color: var(--application-color-accent);
  }

  .button--primary:hover {
    border-color: var(--application-color-accent-hover);
    background: var(--application-color-accent-hover);
  }

  .button--secondary:hover {
    border-color: var(--application-color-accent);
    background: var(--application-color-rail);
  }
}

.field__control--invalid,
.field__control--invalid:hover:not(:disabled) {
  border-color: var(--application-color-error);
}

.application__back-link:focus-visible,
.field__control:focus-visible,
.button:focus-visible,
.review__edit:focus-visible,
.stage-options input:focus-visible,
.project-type input:focus-visible {
  outline: 3px solid var(--application-color-accent);
  outline-offset: 3px;
}

#page-title:focus {
  outline: none;
}

.step-fade-enter-active,
.step-fade-leave-active {
  transition: opacity 180ms ease;
}

.step-fade-enter-from,
.step-fade-leave-to {
  opacity: 0;
}

/* Пары полей и сводка при достаточной ширине */
@media (min-width: 1000px) {
  .task-details {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .review__details > div {
    display: grid;
    grid-template-columns: minmax(0, 38%) minmax(0, 1fr);
    gap: var(--application-space-4);
  }

  .review__details dt {
    margin-bottom: 0;
  }
}

/* Одноколоночная форма: этапы сверху, справка после содержимого */
@media (max-width: 799px) {
  .application {
    padding: var(--application-space-4);
  }

  .application__layout {
    grid-template-columns: minmax(0, 1fr);
  }

  .application__rail {
    display: contents;
  }

  .application__rail-heading {
    margin: 0;
    padding: var(--application-space-5) var(--application-space-5)
      var(--application-space-4);
    background: var(--application-color-rail);
  }

  .steps {
    padding: 0 var(--application-space-5) var(--application-space-5);
    background: var(--application-color-rail);
  }

  .steps__list {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--application-space-2);
  }

  .steps__item {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--application-space-2);
  }

  .steps__item:not(:last-child)::after {
    top: 18px;
    right: var(--application-space-2);
    left: 44px;
    width: auto;
    height: 1px;
  }

  .steps__number {
    flex-basis: auto;
    width: 36px;
  }

  .steps__label {
    overflow-wrap: anywhere;
  }

  .application__main {
    padding: var(--application-space-6) var(--application-space-5);
  }

  .application__aside {
    grid-row: 4;
    margin: 0;
    padding: var(--application-space-5);
    border-top: 1px solid var(--application-color-divider);
    background: var(--application-color-rail);
  }

  .application__aside-section {
    margin-top: var(--application-space-4);
    padding-top: var(--application-space-4);
  }

  .application__mobile-notice {
    display: block;
  }
}

@media (max-width: 399px) {
  .application {
    padding: var(--application-space-2);
  }

  .application__layout {
    border-width: 4px;
  }

  .application__main,
  .application__aside {
    padding: var(--application-space-5) var(--application-space-4);
  }

  .application__rail-heading {
    padding-inline: var(--application-space-4);
  }

  .steps {
    padding-inline: var(--application-space-4);
  }

  .form-actions {
    flex-direction: column;
  }

  .form-actions .button {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .step-fade-enter-active,
  .step-fade-leave-active,
  .application__back-link,
  .field__control,
  .button,
  .project-type,
  .review__edit {
    transition-duration: 0.01ms;
  }
}
</style>
