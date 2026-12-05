# Configurar Google Cloud para MixTube

MixTube usa la **YouTube Data API v3** para buscar videos y, si el usuario lo pide, **Google Identity Services**
con permiso de **solo lectura** (`youtube.readonly`) para leer sus listas. Hay que crear dos valores y ponerlos
en `config.js`: una **clave de API** y un **ID de cliente OAuth**. Ninguno de los dos es un secreto: la clave queda
visible en la página y se protege con restricciones. **No se usa ni se guarda ningún secreto de cliente ni token.**

## 1. Proyecto y API
1. Entra a https://console.cloud.google.com con la cuenta dueña del proyecto.
2. Arriba, en el selector de proyectos: **Nuevo proyecto** → nombre `MixTube` → **Crear**. Déjalo seleccionado.
3. Menú → **APIs y servicios** → **Biblioteca** → busca **YouTube Data API v3** → **Habilitar**.

## 2. Clave de API (búsqueda sin iniciar sesión)
1. **APIs y servicios** → **Credenciales** → **Crear credenciales** → **Clave de API**. Copia la clave.
2. Abre la clave recién creada (**Editar clave de API**):
   - **Restricciones de aplicaciones**: **Sitios web** → **Agregar** → `https://pauloayala83.github.io/mixtube/*`
   - **Restricciones de API**: **Restringir clave** → marca solo **YouTube Data API v3**.
3. **Guardar**. Los cambios pueden tardar unos minutos en aplicarse.

## 3. Pantalla de consentimiento (para "Mis listas de YouTube")
En **APIs y servicios** → **Pantalla de consentimiento de OAuth** (en consolas nuevas aparece como **Google Auth Platform**):
1. **Comenzar / Información de la app**: nombre `MixTube`, correo de asistencia (el tuyo). **Público: Externo**. Correo de contacto. Aceptar y **Crear**.
2. **Acceso a los datos** → **Agregar o quitar permisos** → busca y marca
   `https://www.googleapis.com/auth/youtube.readonly` (*Ver tu cuenta de YouTube*) → **Actualizar** → **Guardar**.
3. **Público** → deja el estado en **Prueba (Testing)** → **Usuarios de prueba** → **Agregar usuarios** → agrega tu
   correo de Google (y el de cada persona que vaya a conectar su cuenta, hasta 100).

> Mientras la app esté en **Prueba**, solo los usuarios de prueba pueden conectar su cuenta. Publicarla para cualquier
> persona exige la verificación de Google para este permiso (dominio propio verificado, política de privacidad, etc.).
> La búsqueda sin cuenta funciona para todos, sin esta verificación.

## 4. ID de cliente OAuth
1. **Credenciales** (o **Google Auth Platform → Clientes**) → **Crear credenciales** → **ID de cliente de OAuth**.
2. **Tipo de aplicación: Aplicación web**. Nombre: `MixTube web`.
3. **Orígenes de JavaScript autorizados** → **Agregar URI** → `https://pauloayala83.github.io`
   (sin `/mixtube` y sin barra final). **No** hace falta ninguna URI de redireccionamiento.
4. **Crear**. Copia el **ID de cliente** (termina en `.apps.googleusercontent.com`). No necesitas el secreto: no lo copies a ningún lado.

## 5. Ponerlo en MixTube
1. Abre https://github.com/Pauloayala83/mixtube/edit/main/config.js
2. Completa:
   ```js
   window.MIXTUBE_CONFIG = {
     youtubeApiKey: 'LA-CLAVE-DE-API',
     googleClientId: 'EL-ID.apps.googleusercontent.com'
   };
   ```
3. **Commit changes**. En 1–2 minutos GitHub Pages publica el cambio. Abre MixTube y recarga.

## Cuota
La cuota por defecto es **10.000 unidades al día** por proyecto. Cada **Buscar** o **Ver más resultados** cuesta
**100 unidades** (unas 100 búsquedas al día); abrir listas y revisar la disponibilidad de los videos cuesta 1 unidad
por cada página de 50. Si se agota, MixTube lo avisa en la pestaña y se puede seguir usando **Pegar enlace**.
Se puede pedir más cuota en **APIs y servicios → YouTube Data API v3 → Cuotas**.
