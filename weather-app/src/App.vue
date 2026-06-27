<script setup lang="ts">
import WeatherCard from './components/WeatherCard.vue';

const cities = ['Oslo', 'Bergen', 'Trondheim']

</script>

<template>
  <h1>Vær i Norge</h1>
  <div class="cards">
    <WeatherCard v-for="city in cities" :key="city" :city="city" />
  </div>

</template>

<style scoped>
h1 {
  text-align: center;
  margin-top: 30px;
}

.cards {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 50px;
  flex-wrap: wrap;
}
</style>