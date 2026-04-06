<script setup>
// NUEVO: importamos PharmacyMap para mostrar el mapa dentro de cada card.
// Patrón del profe: DrugstoreCard incluía DrugstoreMap.
import PharmacyMap from './PharmacyMap.vue'

// CAMBIO vs versión anterior: se agregan lat y lng para pasarlos al mapa.
defineProps({
  name: String,
  commune: String,
  address: String,
  phone: String,
  openTime: String,
  closeTime: String,
  day: String,
  lat: Number,
  lng: Number,
  distance: { type: Number, default: null },
})
</script>

<template>
  <article class="pharmacy-card">
    <header class="pharmacy-card__header">
      <h2 class="pharmacy-card__title">{{ name }}</h2>
      <span class="pharmacy-card__commune">{{ commune }}</span>
    </header>

    <div class="pharmacy-card__description">
      <p class="pharmacy-card__stat">
        <span class="pharmacy-card__stat-label">Dirección: </span>
        <span class="pharmacy-card__stat-value">{{ address }}</span>
      </p>
      <p class="pharmacy-card__stat">
        <span class="pharmacy-card__stat-label">Teléfono: </span>
        <span class="pharmacy-card__stat-value">{{ phone || 'No informado' }}</span>
      </p>
      <p class="pharmacy-card__stat">
        <span class="pharmacy-card__stat-label">Horario: </span>
        <span class="pharmacy-card__stat-value">{{ openTime }} – {{ closeTime }}</span>
      </p>
      <p class="pharmacy-card__stat">
        <span class="pharmacy-card__stat-label">Día: </span>
        <span class="pharmacy-card__stat-value">{{ day }}</span>
      </p>
      <p v-if="distance !== null" class="pharmacy-card__stat pharmacy-card__stat--distance">
        <span class="pharmacy-card__stat-label">Distancia: </span>
        <span class="pharmacy-card__stat-value">{{ distance.toFixed(1) }} km</span>
      </p>
    </div>

    <!-- NUEVO: mapa Leaflet con la ubicación de la farmacia.
         Solo se muestra si lat y lng tienen valores válidos. -->
    <div v-if="lat && lng" class="pharmacy-card__map">
      <PharmacyMap :latitude="lat" :longitude="lng" :name="name" />
    </div>
  </article>
</template>

<style scoped>
.pharmacy-card {
  width: 280px;
  background-color: #ffffff;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: transform 0.2s ease;
}

.pharmacy-card:hover {
  transform: translateY(-6px);
}

.pharmacy-card__header {
  background-color: #00b894;
  padding: 20px 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.pharmacy-card__title {
  font-size: 1rem;
  font-weight: 700;
  color: #ffffff;
  line-height: 1.3;
}

.pharmacy-card__commune {
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.85);
  font-weight: 500;
}

.pharmacy-card__description {
  padding: 12px 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.pharmacy-card__stat {
  font-size: 0.875rem;
  color: #636e72;
}

.pharmacy-card__stat-label {
  font-weight: 600;
  color: #2d3436;
}

.pharmacy-card__stat--distance .pharmacy-card__stat-value {
  color: #00b894;
  font-weight: 600;
}

/* El mapa ocupa todo el ancho de la card en la parte inferior */
.pharmacy-card__map {
  border-top: 1px solid #f0f0f0;
}
</style>
