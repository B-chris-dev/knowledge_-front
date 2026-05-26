<script setup lang="ts">
import Navbar from '@/components/Navbar.vue'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
</script>

<template>
  <div id="app">
    <Navbar v-if="authStore.token" />
    <RouterView />
  </div>
</template>

<style scoped></style>
