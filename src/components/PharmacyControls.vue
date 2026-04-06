<script setup>
// NUEVO: Componente que encapsula los controles de la lista de farmacias.
// Mismo patrón que SearchForm en pokemon_card_vue: extrae la UI de controles
// y usa emit para comunicar cambios al padre (PharmacyList).
// PharmacyList es el que mantiene el estado real — PharmacyControls solo emite.

// Props que recibe desde PharmacyList:
// - selectedAmount: cuántas farmacias están seleccionadas actualmente (controla el radio activo)
// - hasLocation: si ya hay coordenadas del usuario (controla si el checkbox está marcado)
// - isLocating: si está en proceso de obtener la ubicación (para deshabilitar el checkbox)
defineProps({
  selectedAmount: {
    type: Number,
    default: 10,
  },
  hasLocation: {
    type: Boolean,
    default: false,
  },
  isLocating: {
    type: Boolean,
    default: false,
  },
})

// Emits hacia PharmacyList:
// - changeAmount: cuando el usuario elige una cantidad distinta de farmacias
// - toggleGeo: cuando el usuario activa o desactiva la geolocalización
const emit = defineEmits(['changeAmount', 'toggleGeo'])
</script>

<template>
  <div class="controls">

    <!-- Radio buttons: reemplazan el <select> que teníamos antes.
         Más claro visualmente: el usuario ve las tres opciones de una vez.
         :checked compara el valor del radio con el prop selectedAmount del padre. -->
    <fieldset class="controls__fieldset">
      <legend class="controls__legend">Mostrar:</legend>

      <label
        v-for="amount in [10, 15, 20]"
        :key="amount"
        class="controls__radio-label"
      >
        <input
          type="radio"
          name="pharmacy-amount"
          :value="amount"
          :checked="selectedAmount === amount"
          class="controls__radio"
          @change="emit('changeAmount', amount)"
        />
        {{ amount }}
      </label>
    </fieldset>

    <!-- Checkbox: reemplaza el botón de geolocalización que teníamos antes.
         Con el botón no había forma de desactivar la geo una vez activada.
         Con checkbox el usuario puede marcar y desmarcar libremente.
         :checked usa hasLocation || isLocating para que permanezca marcado
         visualmente mientras se está obteniendo la ubicación (feedback al usuario). -->
    <label class="controls__checkbox-label">
      <input
        type="checkbox"
        class="controls__checkbox"
        :checked="hasLocation || isLocating"
        :disabled="isLocating"
        @change="emit('toggleGeo', $event.target.checked)"
      />
      {{ isLocating ? 'Obteniendo ubicación...' : 'Ordenar por cercanía' }}
    </label>

  </div>
</template>

<style scoped>
.controls {
  display: flex;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
  justify-content: center;
  width: 100%;
  max-width: 600px;
}

.controls__fieldset {
  border: 2px solid #dfe6e9;
  border-radius: 8px;
  padding: 8px 16px;
  display: flex;
  align-items: center;
  gap: 16px;
}

.controls__legend {
  font-size: 0.85rem;
  font-weight: 600;
  color: #2d3436;
  padding: 0 4px;
}

.controls__radio-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.9rem;
  color: #2d3436;
  cursor: pointer;
}

.controls__radio {
  accent-color: #00b894;
  cursor: pointer;
  width: 16px;
  height: 16px;
}

.controls__checkbox-label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  color: #2d3436;
  cursor: pointer;
}

.controls__checkbox {
  accent-color: #00b894;
  cursor: pointer;
  width: 16px;
  height: 16px;
}

.controls__checkbox:disabled {
  cursor: not-allowed;
}
</style>
