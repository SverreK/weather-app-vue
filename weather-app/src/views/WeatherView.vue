<script setup lang="ts">
import { useRoute } from 'vue-router'
import { useWeather } from '@/composables/useWeather';
import { RouterLink } from 'vue-router';

const route = useRoute()
const city = route.params.name as string

const { status, data, error } = useWeather(city)
</script>

<template>
  <RouterLink to="/">Tlbake</RouterLink>
  <div v-if="status === 'success' && data">
    <h1>{{ city }}</h1>
    <p>{{ data.values.temperature }}</p>
  </div>
</template>

<style scoped></style>