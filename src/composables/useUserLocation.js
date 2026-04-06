// NUEVO (patrón del profe): Composable que extrae toda la lógica de geolocalización.
// Antes vivía mezclada dentro de PharmacyList.vue.
// Ahora es reutilizable y tiene mejor manejo de estado (permisos, loading, error).

import { computed, ref } from 'vue'

export function useUserLocation() {
  // Verificamos si el navegador soporta geolocalización.
  // Hacemos la verificación una sola vez al cargar el composable.
  const supported = typeof navigator !== 'undefined' && 'geolocation' in navigator

  // Estado reactivo
  const coords = ref(null)       // GeolocationCoordinates | null
  const timestamp = ref(null)
  const loading = ref(false)
  const error = ref(null)

  // Estado del permiso: "unknown" | "unsupported" | "denied" | "granted" | "prompt"
  // Nos permite mostrar mensajes distintos según si el usuario bloqueó la geo o no.
  const permission = ref('unknown')

  // computed: true si ya tenemos coordenadas del usuario
  const hasCoord = computed(() => !!coords.value)

  // Consulta el estado actual del permiso de geolocalización.
  // Patrón del profe: usa la Permissions API del navegador.
  // CORRECCIÓN vs profe: status.state (no status.value) y
  //   status.onchange = fn (asignación, no llamada a función).
  const updatedPermission = async () => {
    if (!supported) {
      permission.value = 'unsupported'
      return
    }

    try {
      const status = await navigator.permissions.query({ name: 'geolocation' })
      permission.value = status.state

      // Se ejecuta si el usuario cambia el permiso mientras la app está abierta
      status.onchange = () => {
        permission.value = status.state
      }
    } catch {
      // Algunos navegadores no soportan la Permissions API.
      // No necesitamos el error, solo manejamos el caso con un fallback.
      permission.value = 'unknown'
    }
  }

  // Obtiene la ubicación actual del usuario.
  // CORRECCIÓN vs profe: loading.value = false va dentro de los callbacks
  // (éxito y error), NO en un finally. getCurrentPosition usa callbacks,
  // no promesas, así que el finally corre antes de que llegue la respuesta.
  function getLocation() {
    if (!supported) {
      permission.value = 'unsupported'
      error.value = 'Tu navegador no soporta geolocalización'
      return
    }

    loading.value = true
    error.value = null

    navigator.geolocation.getCurrentPosition(
      (position) => {
        coords.value = position.coords
        timestamp.value = position.timestamp
        loading.value = false
      },
      () => {
        error.value = 'No se pudo obtener tu ubicación. Verifica los permisos del navegador.'
        loading.value = false
      },
    )
  }

  // Limpia las coordenadas para volver al orden original sin geo.
  // El profe no lo tenía — lo agregamos porque nuestro checkbox necesita poder desactivarse.
  function clearCoords() {
    coords.value = null
    timestamp.value = null
    error.value = null
  }

  return {
    getLocation,
    clearCoords,
    updatedPermission,
    hasCoord,
    loading,
    error,
    permission,
    coords,
    timestamp,
  }
}
