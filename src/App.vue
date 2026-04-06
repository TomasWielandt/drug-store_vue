<script setup>
// Igual que en pokemon: App.vue solo renderiza el componente principal.
// Toda la lógica vive en PharmacyList.
import PharmacyList from './components/PharmacyList.vue'
</script>

<template>
  <div class="app">
    <h1 class="app__title">Farmacias de Turno</h1>
    <PharmacyList />
  </div>
</template>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  padding: 40px 20px;
  gap: 32px;
  background-color: #f0f0f0;
  font-family: 'Segoe UI', Tahoma, sans-serif;
}

.app__title {
  font-size: 2rem;
  font-weight: 700;
  color: #2d3436;
}
</style>
