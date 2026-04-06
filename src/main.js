import { createApp } from 'vue'
import App from './App.vue'
// CSS global de Leaflet: debe importarse aquí para que esté disponible
// en toda la app. Sin esto el mapa se renderiza sin estilos.
import 'leaflet/dist/leaflet.css'

createApp(App).mount('#app')
