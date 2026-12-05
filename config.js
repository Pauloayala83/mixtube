// Configuración de Google para MixTube (la completa el propietario del proyecto en Google Cloud).
// - youtubeApiKey: clave de API restringida a "YouTube Data API v3" y al referente
//   https://pauloayala83.github.io/mixtube/*  (es pública por naturaleza: la protege esa restricción).
// - googleClientId: ID de cliente OAuth "Aplicación web" con origen autorizado https://pauloayala83.github.io
// Nunca pongas aquí tokens de acceso ni secretos de cliente: MixTube no los necesita.
window.MIXTUBE_CONFIG = {
  youtubeApiKey: '',
  googleClientId: ''
};
