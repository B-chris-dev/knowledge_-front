<script setup lang="ts">
import { useAuthStore } from '@/stores/auth'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const email = ref<string>('')
const password = ref<string>('')
const success = ref<string>('')
const error = ref<string>('')

const router = useRouter()
const authStore = useAuthStore()

const submit = async (): Promise<void> => {
  try {
    error.value = ''
    success.value = ''

    await authStore.register(email.value, password.value)

    success.value = 'Compte créé. Vérifie tes emails.'

    setTimeout(() => {
      router.push('/')
    }, 2000)
  } catch {
    error.value = 'Erreur lors de l’inscription'
  }
}
</script>

<template>
  <div>
    <h1>Inscription</h1>

    <form @submit.prevent="submit">
      <input v-model="email" type="email" placeholder="Email" autocomplete="email" />

      <input
        v-model="password"
        type="password"
        placeholder="Mot de passe"
        autocomplete="new-password"
      />

      <button>S'inscrire</button>

      <p v-if="success">
        {{ success }}
      </p>

      <p v-if="error">
        {{ error }}
      </p>
    </form>
  </div>
</template>
