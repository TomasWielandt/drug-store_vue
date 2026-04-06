<!-- Mismo componente que en pokemon_card_vue, copiado a drug-stores.
     Spinner animado para mostrar mientras cargan las farmacias. -->
<template>
  <div v-if="visible" class="spinner"></div>
</template>

<script setup>
defineProps({
  visible: {
    type: Boolean,
    default: true,
  },
  size: {
    type: Number,
    default: 40,
  },
  color: {
    type: String,
    default: '#00b894',
  },
})
</script>

<style scoped>
.spinner {
  border-radius: 50%;
  border: 4px solid #e5e7eb;
  /* v-bind en CSS: conecta el prop directamente al estilo sin pasar por :style en el template */
  border-top-color: v-bind(color);
  animation: spin 0.8s linear infinite;
  width: v-bind(size + 'px');
  height: v-bind(size + 'px');
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
