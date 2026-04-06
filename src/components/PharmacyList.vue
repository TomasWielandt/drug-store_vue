<script setup>
import { computed, onMounted } from 'vue'
import { useDrugstoreService } from '@/composables/useDrugstoreService.js'
import { useUserLocation } from '@/composables/useUserLocation.js'
import PharmacyCard from './PharmacyCard.vue'
import PharmacyControls from './PharmacyControls.vue'
import LoadingSpinner from './LoadingSpinner.vue'
import { ref } from 'vue'

// Composable del fetch de farmacias
const { drugstores, loading, error: fetchError, fetchDrugstores } = useDrugstoreService()

// NUEVO (patrón del profe): composable de geolocalización.
// Antes la lógica de geo estaba mezclada directamente en este componente.
// Ahora la extraemos a useUserLocation igual que hicimos con el fetch.
const {
  getLocation,
  clearCoords,
  updatedPermission,
  hasCoord,
  loading: geoLoading,
  error: geoError,
  coords,
} = useUserLocation()

const selectedAmount = ref(10)

// Combinamos los errores del fetch y de la geo en un solo mensaje.
const errorMessage = computed(() => fetchError.value || geoError.value || '')

// Fórmula de Haversine: calcula distancia en km entre dos coordenadas.
function haversine(lat1, lng1, lat2, lng2) {
  const R = 6371
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLng = ((lng2 - lng1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
    Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLng / 2) ** 2
  return R * 2 * Math.asin(Math.sqrt(a))
}

// Computed que ordena y corta el array.
// CAMBIO vs versión anterior: ahora usa coords.value del composable
// en vez del userCoords local. coords.value es un GeolocationCoordinates,
// por eso usamos .latitude y .longitude en vez de .lat y .lng.
const renderDrugstores = computed(() => {
  if (!coords.value) {
    return drugstores.value.slice(0, selectedAmount.value)
  }

  const { latitude, longitude } = coords.value
  return [...drugstores.value]
    .map((p) => ({
      ...p,
      _distance: haversine(
        latitude,
        longitude,
        parseFloat(p.local_lat),
        parseFloat(p.local_lng),
      ),
    }))
    .sort((a, b) => a._distance - b._distance)
    .slice(0, selectedAmount.value)
})

onMounted(() => {
  fetchDrugstores()
  // Patrón del profe: consultamos el estado del permiso al montar.
  // Así sabemos de entrada si el usuario ya había denegado la geo antes.
  updatedPermission()
})

// Maneja el emit toggleGeo de PharmacyControls.
// CAMBIO vs versión anterior: ahora delega en el composable useUserLocation.
function handleToggleGeo(isActive) {
  if (isActive) {
    getLocation()
  } else {
    clearCoords()
  }
}
</script>

<template>
  <PharmacyControls
    :selected-amount="selectedAmount"
    :has-location="hasCoord"
    :is-locating="geoLoading"
    @changeAmount="selectedAmount = $event"
    @toggleGeo="handleToggleGeo"
  />

  <p v-if="errorMessage" class="list__error">{{ errorMessage }}</p>

  <div v-if="loading" class="list__loading">
    <LoadingSpinner :size="50" />
  </div>

  <main v-else class="cards">
    <!--
      CAMBIO vs versión anterior: se agregan :lat y :lng para que PharmacyCard
      pueda pasarlos al mapa Leaflet. parseFloat porque la API los envía como strings.
    -->
    <PharmacyCard
      v-for="item in renderDrugstores"
      :key="item.local_id"
      :name="item.local_nombre"
      :commune="item.comuna_nombre"
      :address="item.local_direccion"
      :phone="item.local_telefono"
      :open-time="item.funcionamiento_hora_apertura"
      :close-time="item.funcionamiento_hora_cierre"
      :day="item.funcionamiento_dia"
      :lat="parseFloat(item.local_lat)"
      :lng="parseFloat(item.local_lng)"
      :distance="item._distance ?? null"
    />
  </main>
</template>

<style scoped>
.list__error {
  font-size: 0.875rem;
  color: #d63031;
}

.list__loading {
  display: flex;
  justify-content: center;
  padding: 40px;
}

.cards {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 24px;
}
</style>
