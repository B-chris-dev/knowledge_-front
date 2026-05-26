<script setup lang="ts">
import type { Purchase } from '@/services/cursusService'
import { getPurchases, hasPurchased } from '@/services/cursusService'
import { useAuthStore } from '@/stores/auth'
import { useCursusStore } from '@/stores/cursus'
import { useLessonStore } from '@/stores/lesson'
import { useThemeStore } from '@/stores/theme'
import { computed, onMounted, ref } from 'vue'

const authStore = useAuthStore()
const themeStore = useThemeStore()
const cursusStore = useCursusStore()
const lessonStore = useLessonStore()
const purchases = ref<Purchase[]>([])
const loading = ref(true)

const themes = computed(() => themeStore.themes)
const cursuses = computed(() => cursusStore.cursuses)
const getLessonsForCursus = (cursusId: number) => lessonStore.byCursus(cursusId)

onMounted(async () => {
  if (!authStore.user && authStore.token) {
    await authStore.fetchUser()
  }

  try {
    const [purchaseData] = await Promise.all([
      getPurchases(),
      themeStore.fetchThemes(),
      cursusStore.fetchCursuses(),
      lessonStore.fetchLessons(),
    ])
    purchases.value = purchaseData
  } catch (error) {
    console.error('Erreur lors du chargement des données :', error)
  } finally {
    loading.value = false
  }
})

const handleBuyLesson = (lessonId: number, price: string) => {
  console.log(`Achat de la leçon ${lessonId} pour ${price}€`)
  // À implémenter: redirection vers Stripe
}

const handleAccessLesson = (lessonId: number) => {
  console.log(`Accès à la leçon ${lessonId}`)
  // À implémenter: redirection vers la leçon
}
</script>

<template>
  <div class="home-container">
    <h1>Cursus Disponibles</h1>

    <div v-if="loading" class="loading">Chargement des cursus...</div>

    <div v-else>
      <div v-if="themes.length === 0" class="no-content">
        Aucun thème disponible pour le moment.
      </div>

      <div v-for="theme in themes" :key="theme.id" class="theme-section">
        <h2 class="theme-title">{{ theme.name }}</h2>

        <div class="cursuses-in-theme">
          <div
            v-for="cursus in cursuses.filter((c) => c.theme?.id === theme.id)"
            :key="cursus.id"
            class="cursus-card"
          >
            <h3>{{ cursus.name }}</h3>
            <p class="cursus-price">Prix du cursus : {{ cursus.price }}€</p>

            <div v-if="getLessonsForCursus(cursus.id).length > 0" class="lessons-list">
              <div
                v-for="lesson in getLessonsForCursus(cursus.id)"
                :key="lesson.id"
                class="lesson-item"
              >
                <div class="lesson-header">
                  <h4>{{ lesson.name }}</h4>
                  <span class="lesson-price">{{ lesson.price }}€</span>
                </div>

                <p class="lesson-text">{{ lesson.text.substring(0, 100) }}...</p>

                <div class="lesson-actions">
                  <button
                    v-if="!hasPurchased(lesson.id, purchases)"
                    @click="handleBuyLesson(lesson.id, lesson.price)"
                    class="btn-buy"
                  >
                    Acheter
                  </button>
                  <button v-else @click="handleAccessLesson(lesson.id)" class="btn-access">
                    Accéder à la leçon
                  </button>
                </div>
              </div>
            </div>

            <div v-else class="no-lessons">Aucune leçon dans ce cursus.</div>
          </div>

          <div
            v-if="cursuses.filter((c) => c.theme?.id === theme.id).length === 0"
            class="no-cursuses"
          >
            Aucun cursus dans ce thème.
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.loading {
  text-align: center;
  padding: 40px;
  color: #666;
}

.no-content {
  text-align: center;
  padding: 40px;
  color: #999;
}

.theme-section {
  margin-bottom: 50px;
}

.theme-title {
  font-size: 2rem;
  color: #282c34;
  border-bottom: 3px solid #61dafb;
  padding-bottom: 10px;
  margin-bottom: 30px;
}

.cursuses-in-theme {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 20px;
}

.cursus-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 20px;
  background: #f9f9f9;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.cursus-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.cursus-card h3 {
  margin-top: 0;
  color: #333;
  font-size: 1.3rem;
}

.cursus-price {
  font-weight: bold;
  color: #0066cc;
  margin-bottom: 20px;
}

.lessons-list {
  margin-top: 20px;
}

.lesson-item {
  background: white;
  border: 1px solid #eee;
  border-radius: 6px;
  padding: 15px;
  margin-bottom: 15px;
}

.lesson-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.lesson-header h4 {
  margin: 0;
  color: #333;
  flex: 1;
}

.lesson-price {
  font-weight: bold;
  color: #666;
  white-space: nowrap;
  margin-left: 10px;
}

.lesson-text {
  color: #666;
  margin: 10px 0;
  font-size: 14px;
}

.lesson-actions {
  display: flex;
  gap: 10px;
  margin-top: 15px;
}

.btn-buy,
.btn-access {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.3s ease;
  flex: 1;
}

.btn-buy {
  background-color: #61dafb;
  color: #282c34;
}

.btn-buy:hover {
  background-color: #4ca8cc;
}

.btn-access {
  background-color: #4caf50;
  color: white;
}

.btn-access:hover {
  background-color: #45a049;
}

.no-lessons {
  color: #999;
  font-size: 14px;
  font-style: italic;
}

.no-cursuses {
  grid-column: 1 / -1;
  text-align: center;
  color: #999;
  padding: 40px;
}
</style>
