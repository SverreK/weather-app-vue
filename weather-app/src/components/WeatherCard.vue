<script setup lang="ts">
import { useWeather } from '@/composables/useWeather';

const props = defineProps<{ city: string }>()
const { status, data, error } = useWeather(props.city)
</script>

<template>
  <div class="card">
    <h2>{{ props.city }}</h2>
    <p v-if="status === 'loading'">Laster...</p>
    <p v-if="status === 'error'">{{ error }}</p>
    <div v-if="status === 'success' && data">
      <p>{{ data.values.temperature }} {{ data.units.temperature }}</p>
      <p>{{ data.values.windspeed }} {{ data.units.windspeed }}</p>
      <p>{{ data.values.time }}</p>
    </div>

  </div>

</template>

<style scoped>
.card {
  position: relative;
  overflow: hidden;
  background: linear-gradient(145deg, #baecf5, #9dc7ce);
  box-shadow: 7px 7px 39px #607a7e,
    -7px -7px 39px #d1ffff;
  border-radius: 40px;
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(20px);
  padding: 24px;
  width: 200px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  text-align: center;
}
</style>
