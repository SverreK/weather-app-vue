<script setup lang="ts">
const cities = ['Oslo', 'Bergen', 'Trondheim']
</script>

<template>
  <h1>Vær i Norge</h1>
  <div class="cards">
    <div class="card" v-for="city in cities" :key="city">
      <h2>{{ city }}</h2>
      <p>Værdata kommer her</p>
    </div>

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