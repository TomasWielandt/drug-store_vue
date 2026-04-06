// Composable que centraliza el fetch de farmacias de turno.
// Mismo patrón que usePokemonService en pokemon_card_vue:
// extrae el estado reactivo y la lógica de red fuera del componente.
//
// PharmacyList llama a useDrugstoreService() y recibe todo listo para usar.

import { ref } from 'vue'

export function useDrugstoreService() {
  const apiURL = 'https://midas.minsal.cl/farmacia_v2/WS/getLocalesTurnos.php'

  // Estado reactivo: igual que usePokemonService pero para farmacias.
  // drugstores: array con todas las farmacias de turno del día.
  // loading: true mientras espera la respuesta de la API.
  // error: mensaje de error si el fetch falla, null si todo está bien.
  const drugstores = ref([])
  const loading = ref(false)
  const error = ref(null)

  // Patrón del profe: async function con try/catch/finally.
  async function fetchDrugstores() {
    loading.value = true
    error.value = null
    drugstores.value = []

    try {
      const response = await fetch(apiURL)

      if (!response.ok) throw new Error(`Error ${response.status}: no se pudieron obtener las farmacias`)

      const data = await response.json()
      drugstores.value = data
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Error inesperado'
    } finally {
      // finally siempre corre, tanto en éxito como en error
      loading.value = false
    }
  }

  return { drugstores, loading, error, fetchDrugstores }
}
