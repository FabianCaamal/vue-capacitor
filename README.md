# vue-capcacitor

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
pnpm install
```

### Compile and Hot-Reload for Development

```sh
pnpm dev
```

### Type-Check, Compile and Minify for Production

```sh
pnpm build
```

The production build type-checks application and configuration files, excluding tests.
Run `pnpm build-ts` to build with test type-checking, or `pnpm type-check` to
check all types without building.

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
pnpm test:unit
```

## CAPTCHA en el inicio de sesión

El formulario usa el widget de Cloudflare Turnstile, sin librerías adicionales.
Para probarlo, añade a `.env.local` la clave pública de prueba de Cloudflare:

```sh
VITE_TURNSTILE_SITE_KEY=1x00000000000000000000AA
```

Reinicia Vite después de cambiarla. Esta clave siempre supera el desafío y es
solo para pruebas. Para un widget real, crea uno en Cloudflare y configura su
sitekey pública y sus dominios autorizados. No incluyas la clave secreta en
variables `VITE_` ni en la aplicación.

**Esto todavía no protege el inicio de sesión:** el token de Turnstile no se
envía ni se valida en un servidor. Para proteger el login, envía el token junto
con las credenciales y exige que el servidor lo verifique
con [Siteverify](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/)
antes de autenticar. Valida también el origen esperado y rechaza tokens inválidos
o expirados. El acceso biométrico está deshabilitado.

Para Android e iOS, configura los orígenes correspondientes y verifica el widget
en dispositivos reales siguiendo las [indicaciones para WebView](https://developers.cloudflare.com/turnstile/get-started/mobile-implementation/).

## Servicios y autenticación

Configura `VITE_BASE_API` con el origen de la API. El inicio de sesión usa
`POST /Auth/login` con `username` y `password`; refresh usa
`POST /Auth/refresh` con `refreshToken`. Ambos esperan `accessToken`,
`refreshToken`, `tokenType` y `expiresIn`. El cierre usa provisionalmente
`POST /Auth/logout` con `refreshToken`; confirma esa ruta con el backend.

Los tokens permanecen solo en memoria, tanto en web como en la app; al reiniciar
hay que iniciar sesión de nuevo. El store de autenticación conserva únicamente el
nombre de usuario. Ante un 401, las solicitudes protegidas comparten una renovación
y se reintentan una vez. Si el servidor rechaza la renovación, se solicita de
nuevo la contraseña. Un error de red se comunica al consumidor sin cerrar sesión.

Para una API nueva se puede extender `BaseService`; sus métodos devuelven el
cuerpo de la respuesta y propagan errores:

```ts
class ProfileService extends BaseService<Profile> {
  protected module = 'Profile'
}

const profileService = new ProfileService()
const profile = await profileService.get<Profile>()
await profileService.post<Profile, ProfileInput>(input)
```

### Modo de prueba sin API

Para activar los mocks durante el desarrollo, añade esto a `.env.local` y
reinicia Vite:

```sh
VITE_USE_MOCKS=true
```

Al compilar, Vite usa el modo `production`: `.env.production` tiene prioridad
sobre `.env` y `.env.local`. Para una compilación de prueba con mocks, pasa la
variable al comando (las variables del entorno tienen mayor prioridad):

```sh
VITE_USE_MOCKS=true pnpm build
```

Para compilar y sincronizar una app nativa de prueba, usa
`VITE_USE_MOCKS=true make sync-android` o `VITE_USE_MOCKS=true make sync-ios`.
También puedes definirla en `.env.production.local`, que tiene prioridad sobre
`.env.production`; recuerda retirarla antes de generar una versión de producción.

En este modo, el inicio de sesión acepta cualquier usuario y contraseña no
vacíos y no carga Turnstile. Login, renovación, usuario y logout son simulados.
Las peticiones HTTP sin mock fallan con 501, sin intentar conectarse a la red;
para agregar una, implementa su respuesta en `src/mocks/authService.ts` (o
extiende el adaptador). No hay cambio automático de modo al perder conexión.
En Android o iOS hay que volver a compilar y sincronizar la app después de
cambiar esta variable.

Para probar errores, configura una operación y reinicia Vite:

```sh
VITE_MOCK_ERROR=auth.login
```

Las operaciones disponibles son `auth.login`, `auth.refresh`, `auth.me`,
`auth.logout`, `auth.registerValidate`, `auth.registerVerify`, `auth.register`,
`contract.getContract`, `payments.getPayments` y
`accountStatement.getAccountStatement`, `home.getHome` y
`events.getProximos`, `accountStatement.getPagosRealizadosByFolio` y
`accountStatement.getPagosPendientesByFolio`, `accountStatement.getByFolio`.
Los errores de autenticación simulados
incluyen una respuesta HTTP 500 con `data.message`. Los errores de los demás
servicios rechazan la promesa con un mensaje; la carga inicial registra los
fallos en la consola, pero todavía no los muestra en pantalla. Elimina la
variable para volver a respuestas exitosas.

Con `VITE_USE_MOCKS` ausente o distinto de `true`, autenticación usa la API y
Turnstile como antes. Contratos, pagos y estado de cuenta siguen siendo
simulados en ambos modos hasta definir sus contratos de backend. El modo mock
no ofrece seguridad y nunca debe habilitarse en una compilación de producción.
La app debe estar disponible localmente para abrirse sin conexión; algunos
recursos, como imágenes remotas, pueden no estar disponibles. El backend debe
validar Turnstile antes de usar el login real en producción.

### Lint with [ESLint](https://eslint.org/)

```sh
pnpm lint
```

make build pnpm build
make sync-android build + pnpm cap sync android
make sync-ios build + pnpm cap sync ios
make sync build + sync de android e ios
make android sync android + abre Android Studio
make ios sync iOS + abre Xcode

## Privacidad de pantalla

En Android se bloquean las capturas y grabaciones con `FLAG_SECURE`. En iOS,
la app se oculta en el selector de aplicaciones y muestra una pantalla negra
mientras el sistema detecta grabación o duplicación de pantalla. Esta protección
depende de la detección del sistema y no bloquea capturas individuales en iOS.

## Visor de estado de cuenta

El botón «Ver estado de cuenta» abre una pantalla completa con un PDF de ejemplo
desde `src/data/Google.pdf`. El visor PDF permite cambiar de página y el
visor Excel permite cambiar de hoja y consultar las filas por páginas.

La vista Excel muestra valores de celdas, no reproduce todo el formato de Excel
ni recalcula fórmulas. Los archivos `.xls`, los documentos protegidos y la
selección de archivos y descarga desde una API aún no están implementados. Cuando se defina el origen
real, hay que sustituir el ejemplo por el documento obtenido de forma segura.

«Enviar por correo» adjunta el documento mostrado: en Android abre las aplicaciones
compatibles con correo y adjuntos; en iOS abre el menú de compartir del sistema,
que también puede mostrar otras aplicaciones. En web se informa que la función
solo está disponible en la aplicación móvil. El archivo compartido se copia a la
caché privada de la aplicación, que el sistema puede eliminar cuando sea necesario.

**Antes de distribuir la aplicación**, reemplaza el PDF de ejemplo por uno sin
datos personales: Vite lo incluye en la compilación y Capacitor lo empaqueta en
la aplicación. Para probar cambios nativos, ejecuta `make sync-android` o
`make sync-ios` y verifica la visualización en cada plataforma.

## Instrucciones para asistentes de IA

Antes de trabajar en este repositorio, consulta [AGENTS.md](./AGENTS.md) y la
[skill de contexto del proyecto](./.github/SKILL.md).
La skill resume la arquitectura, los flujos y los límites conocidos; verifica
siempre los detalles en el código.
