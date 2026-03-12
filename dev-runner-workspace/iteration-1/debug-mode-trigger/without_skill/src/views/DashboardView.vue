<template>
  <div class="dashboard-container">
    <h1>Welcome to PetCare Dashboard</h1>
    <p>Hello, {{ user?.name || 'User' }}!</p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const user = computed(() => authStore.user)
</script>

<style scoped>
.dashboard-container {
  padding: 20px;
}
</style>
