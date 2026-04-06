<script setup>
// NUEVO (del profe): Componente que muestra un mapa Leaflet con un marcador
// en la ubicación de la farmacia. Leaflet es una librería de mapas open source
// que usa tiles de OpenStreetMap (gratuitos, sin API key).

import L from 'leaflet'
import { onBeforeUnmount, onMounted, ref } from 'vue'

// Fix necesario para Vite: Leaflet busca los íconos del marcador con rutas
// relativas que Vite no resuelve bien. Esto los importa explícitamente.
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
})

const props = defineProps({
  latitude: Number,
  longitude: Number,
  name: String,
})

// ref al div del DOM donde Leaflet va a montar el mapa.
// Leaflet necesita un elemento del DOM real, por eso usamos onMounted.
const mapContainer = ref(null)
let map = null

onMounted(() => {
  // L.map(): inicializa el mapa en el div referenciado.
  // setView([lat, lng], zoom): centra el mapa con zoom 15 (nivel de calle).
  map = L.map(mapContainer.value).setView([props.latitude, props.longitude], 15)

  // tileLayer: carga los tiles (imágenes) del mapa desde OpenStreetMap.
  // {s}, {z}, {x}, {y} son variables que Leaflet reemplaza automáticamente.
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
  }).addTo(map)

  // marker: agrega un pin en las coordenadas de la farmacia.
  // bindPopup: muestra el nombre al hacer click.
  // openPopup: lo abre automáticamente al cargar.
  L.marker([props.latitude, props.longitude])
    .addTo(map)
    .bindPopup(props.name)
    .openPopup()
})

// onBeforeUnmount: destruye el mapa antes de que Vue elimine el componente.
// Sin esto Leaflet deja listeners y memoria sin limpiar.
onBeforeUnmount(() => {
  if (map) {
    map.remove()
  }
})
</script>

<template>
  <!-- El div referenciado donde Leaflet monta el mapa.
       La altura se define en CSS — Leaflet la necesita explícita. -->
  <div ref="mapContainer" class="map"></div>
</template>

<style scoped>
.map {
  height: 180px;
}
</style>
