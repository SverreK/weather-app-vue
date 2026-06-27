<script setup lang="ts">
import WeatherCard from '../components/WeatherCard.vue';

const cities = ['Oslo', 'Bergen', 'Trondheim']

</script>

<template>
  <div class="cards">
    <WeatherCard v-for="city in cities" :key="city" :city="city" />
  </div>
</template>

<style scoped>
.cards {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 50px;
  flex-wrap: wrap;
}
</style>
