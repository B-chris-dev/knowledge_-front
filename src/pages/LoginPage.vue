<script setup lang="ts">
import { useAuthStore } from '@/stores/auth'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const email = ref<string>('')
const password = ref<string>('')
const error = ref<string>('')

const router = useRouter()
const authStore = useAuthStore()

const submit = async (): Promise<void> => {
  try {
    error.value = ''

    await authStore.login(email.value, password.value)

    // Rediriger vers le dashboard si admin, sinon vers home
    if (authStore.user?.roles.includes('ROLE_ADMIN')) {
      router.push('/dashboard')
    } else {
      router.push('/home')
    }
  } catch {
    error.value = 'Email ou mot de passe incorrect'
  }
}
</script>

<template>
  <div>
    <h1>Connexion</h1>

    <form @submit.prevent="submit">
      <input v-model="email" type="email" placeholder="Email" />

      <input v-model="password" type="password" placeholder="Mot de passe" />

      <button>Se connecter</button>

      <p v-if="error">
        {{ error }}
      </p>
    </form>
  </div>
</template>
