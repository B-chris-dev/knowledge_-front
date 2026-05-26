<script setup lang="ts">
import { createCursus, createLesson, createTheme } from '@/services/adminService'
import { useAuthStore } from '@/stores/auth'
import { useCursusStore } from '@/stores/cursus'
import { useLessonStore } from '@/stores/lesson'
import { useThemeStore } from '@/stores/theme'
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()
const cursusStore = useCursusStore()
const themeStore = useThemeStore()
const lessonStore = useLessonStore()

// Cursus form
const cursusName = ref('')
const cursusPrice = ref('')
const cursusLoading = ref(false)

// Lesson form
const lessonName = ref('')
const lessonPrice = ref('')
const lessonText = ref('')
const lessonVideo = ref('')
const lessonCursus = ref<number | null>(null)
const lessonLoading = ref(false)
const cursusTheme = ref<number | null>(null)

// Theme form
const themeName = ref('')
const themeLoading = ref(false)

// Messages
const successMessage = ref('')
const errorMessage = ref('')

onMounted(async () => {
  // Vérifier que l'utilisateur est admin
  if (!authStore.user && authStore.token) {
    await authStore.fetchUser()
  }

  if (!authStore.user || !authStore.user.roles.includes('ROLE_ADMIN')) {
    router.push('/home')
    return
  }

  try {
    await Promise.all([
      cursusStore.fetchCursuses(),
      themeStore.fetchThemes(),
      lessonStore.fetchLessons(),
    ])
  } catch (error) {
    console.error('Erreur lors du chargement des données:', error)
  }
})

const handleCreateCursus = async () => {
  if (!cursusName.value || !cursusPrice.value || !cursusTheme.value) {
    errorMessage.value = 'Tous les champs sont requis, y compris le thème'
    return
  }

  cursusLoading.value = true
  try {
    await createCursus(cursusName.value, String(cursusPrice.value), cursusTheme.value)
    successMessage.value = 'Cursus créé avec succès'
    cursusName.value = ''
    cursusPrice.value = ''
    cursusTheme.value = null

    // Recharger les cursus
    await cursusStore.fetchCursuses()

    setTimeout(() => {
      successMessage.value = ''
    }, 3000)
  } catch (error: unknown) {
    errorMessage.value = getApiErrorMessage(error, 'Erreur lors de la création du cursus')
    setTimeout(() => {
      errorMessage.value = ''
    }, 3000)
  } finally {
    cursusLoading.value = false
  }
}

const handleCreateLesson = async () => {
  if (
    !lessonName.value ||
    !lessonPrice.value ||
    !lessonText.value ||
    !lessonVideo.value ||
    !lessonCursus.value
  ) {
    errorMessage.value = 'Tous les champs sont requis'
    return
  }

  lessonLoading.value = true
  try {
    await createLesson(
      lessonName.value,
      lessonPrice.value,
      lessonText.value,
      lessonVideo.value,
      lessonCursus.value,
    )
    successMessage.value = 'Leçon créée avec succès'
    lessonName.value = ''
    lessonPrice.value = ''
    lessonText.value = ''
    lessonVideo.value = ''
    lessonCursus.value = null

    await lessonStore.fetchLessons()

    setTimeout(() => {
      successMessage.value = ''
    }, 3000)
  } catch (error: unknown) {
    errorMessage.value = getApiErrorMessage(error, 'Erreur lors de la création de la leçon')
    setTimeout(() => {
      errorMessage.value = ''
    }, 3000)
  } finally {
    lessonLoading.value = false
  }
}

const getApiErrorMessage = (error: unknown, fallback: string) => {
  if (typeof error === 'object' && error !== null && 'response' in error) {
    return (
      (error as { response?: { data?: { detail?: string } } }).response?.data?.detail || fallback
    )
  }
  if (error instanceof Error) {
    return error.message
  }
  return fallback
}

const handleCreateTheme = async () => {
  if (!themeName.value) {
    errorMessage.value = 'Le nom du thème est requis'
    return
  }

  themeLoading.value = true
  try {
    await createTheme(themeName.value)
    successMessage.value = 'Thème créé avec succès'
    themeName.value = ''

    await themeStore.fetchThemes()

    setTimeout(() => {
      successMessage.value = ''
    }, 3000)
  } catch (error: unknown) {
    errorMessage.value = getApiErrorMessage(error, 'Erreur lors de la création du thème')
    setTimeout(() => {
      errorMessage.value = ''
    }, 3000)
  } finally {
    themeLoading.value = false
  }
}
</script>

<template>
  <div class="dashboard-container">
    <h1>Dashboard Admin</h1>

    <div v-if="successMessage" class="message success">
      {{ successMessage }}
    </div>

    <div v-if="errorMessage" class="message error">
      {{ errorMessage }}
    </div>

    <div class="dashboard-grid">
      <!-- Formulaire Thème -->
      <div class="form-card">
        <h2>Créer un Thème</h2>
        <form @submit.prevent="handleCreateTheme">
          <div class="form-group">
            <label for="theme-name">Nom du thème</label>
            <input
              id="theme-name"
              v-model="themeName"
              type="text"
              placeholder="Ex: Mode Sombre"
              required
            />
          </div>

          <button type="submit" :disabled="themeLoading" class="btn btn-primary">
            {{ themeLoading ? 'Création...' : 'Créer le thème' }}
          </button>
        </form>
      </div>

      <!-- Formulaire Cursus -->
      <div class="form-card">
        <h2>Créer un Cursus</h2>
        <form @submit.prevent="handleCreateCursus">
          <div class="form-group">
            <label for="cursus-theme">Thème</label>
            <select id="cursus-theme" v-model.number="cursusTheme" required>
              <option :value="null">Sélectionner un thème</option>
              <option v-for="theme in themeStore.themes" :key="theme.id" :value="theme.id">
                {{ theme.name }}
              </option>
            </select>
          </div>

          <div class="form-group">
            <label for="cursus-name">Nom du cursus</label>
            <input
              id="cursus-name"
              v-model="cursusName"
              type="text"
              placeholder="Ex: JavaScript Avancé"
              required
            />
          </div>

          <div class="form-group">
            <label for="cursus-price">Prix (€)</label>
            <input
              id="cursus-price"
              v-model="cursusPrice"
              type="number"
              step="0.01"
              placeholder="Ex: 29.99"
              required
            />
          </div>

          <button type="submit" :disabled="cursusLoading" class="btn btn-primary">
            {{ cursusLoading ? 'Création...' : 'Créer le cursus' }}
          </button>
        </form>
      </div>

      <!-- Formulaire Leçon -->
      <div class="form-card">
        <h2>Créer une Leçon</h2>
        <form @submit.prevent="handleCreateLesson">
          <div class="form-group">
            <label for="lesson-cursus">Cursus</label>
            <select id="lesson-cursus" v-model.number="lessonCursus" required>
              <option :value="null">Sélectionner un cursus</option>
              <option v-for="cursus in cursusStore.cursuses" :key="cursus.id" :value="cursus.id">
                {{ cursus.name }}
              </option>
            </select>
          </div>

          <div class="form-group">
            <label for="lesson-name">Nom de la leçon</label>
            <input
              id="lesson-name"
              v-model="lessonName"
              type="text"
              placeholder="Ex: Promises et Async/Await"
              required
            />
          </div>

          <div class="form-group">
            <label for="lesson-price">Prix (€)</label>
            <input
              id="lesson-price"
              v-model="lessonPrice"
              type="number"
              step="0.01"
              placeholder="Ex: 9.99"
              required
            />
          </div>

          <div class="form-group">
            <label for="lesson-text">Description</label>
            <textarea
              id="lesson-text"
              v-model="lessonText"
              placeholder="Description de la leçon"
              rows="4"
              required
            ></textarea>
          </div>

          <div class="form-group">
            <label for="lesson-video">URL vidéo</label>
            <input
              id="lesson-video"
              v-model="lessonVideo"
              type="url"
              placeholder="https://example.com/video.mp4"
              required
            />
          </div>

          <button type="submit" :disabled="lessonLoading" class="btn btn-primary">
            {{ lessonLoading ? 'Création...' : 'Créer la leçon' }}
          </button>
        </form>
      </div>
    </div>
  </div>

  <!-- theme/cursus/lesson list -->

  <div class="themes-list">
    <h2>Liste des thèmes</h2>

    <div v-for="theme in themeStore.themes" :key="theme.id" class="theme-card">
      <h3>{{ theme.name }}</h3>

      <div v-for="cursus in theme.cursuses" :key="cursus.id" class="cursus-card">
        <h4>{{ cursus.name }} - {{ cursus.price }} €</h4>

        <ul>
          <li v-for="lesson in cursus.lessons" :key="lesson.id">
            {{ lesson.name }} - {{ lesson.price }} €
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dashboard-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.dashboard-container h1 {
  margin-bottom: 30px;
  color: #333;
}

.message {
  padding: 15px;
  margin-bottom: 20px;
  border-radius: 4px;
  font-weight: 600;
}

.message.success {
  background-color: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
}

.message.error {
  background-color: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 30px;
}

.form-card {
  background: #f9f9f9;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 25px;
}

.form-card h2 {
  margin-top: 0;
  margin-bottom: 20px;
  color: #333;
  font-size: 20px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: #333;
}

.form-group input,
.form-group textarea,
.form-group select {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  font-family: inherit;
}

.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
  outline: none;
  border-color: #0066cc;
  box-shadow: 0 0 0 3px rgba(0, 102, 204, 0.1);
}

.form-group textarea {
  resize: vertical;
  font-family: 'Courier New', monospace;
}

.btn {
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-primary {
  background-color: #0066cc;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background-color: #0052a3;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .dashboard-grid {
    grid-template-columns: 1fr;
  }
}
</style>
