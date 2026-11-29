# Ideas pendientes de MixTube

## 1. Pre-escucha con un segundo celular ("modo audífonos") ⭐ recomendada

**El problema:** al mezclar en vivo, el público escucha el deck A por el parlante Bluetooth,
y el DJ necesita escuchar el deck B en audífonos para encontrar el momento exacto de entrada.

**Por qué no se puede con un solo celular:**
- Android manda todo el audio a una sola salida (parlante Bluetooth *o* audífonos), no una canción a cada uno.
- El navegador no permite enviar el sonido de un video de YouTube a una salida distinta.

**La solución:** usar un segundo dispositivo (celular viejo o tablet) con audífonos, vinculado al principal.

Cómo funcionaría:
1. En el celular principal (conectado al parlante) se toca **"Vincular pre-escucha"** y aparece un código corto o un QR.
2. En el segundo dispositivo se abre MixTube y se elige **"Modo pre-escucha"** con ese código.
3. Cuando se carga una canción en el deck B del principal, aparece sola en el segundo dispositivo.
4. Con audífonos, el DJ escucha la B, busca el momento de entrada y marca un **Cue**.
5. Ese cue se envía al instante al celular principal. Al tocarlo, la B empieza justo ahí, y se hace el fundido de A a B.

Extras posibles:
- Ver en el segundo dispositivo cuánto le queda a la canción A.
- Marcar varios cues y elegir cuál usar.
- Medir los BPM con TAP desde el segundo dispositivo.

**Qué se necesita para construirla:**
- Un pequeño servicio en tiempo real que conecte los dos dispositivos (por ejemplo, Supabase Realtime, con plan gratuito).
- La biblioteca no necesita sincronizarse: basta enviar el ID del video, el título y los cues.
- Funciona con videos de YouTube y con archivos offline.

**Esfuerzo estimado:** medio (más que los cambios anteriores, pero totalmente posible).

## 2. Otras ideas mencionadas
- Ecualizador de 3 bandas, filtro, eco y reverb para los **archivos offline** (con YouTube no se puede).
- Buscar videos de YouTube dentro de la app (requiere una clave gratuita de la API de YouTube).
- Sincronizar la biblioteca entre dispositivos con una cuenta.
- En computador: enviar el deck B a audífonos y el A al parlante (solo con archivos offline).
