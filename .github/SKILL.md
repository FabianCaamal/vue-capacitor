---
name: vue-capacitor-project
description: Contexto, arquitectura, comandos y límites funcionales de vue-capacitor. Cargar antes de responder o modificar este repositorio.
---

# Guía del proyecto vue-capacitor

Usa esta skill como contexto inicial para cualquier tarea en este repositorio.
Lee siempre `package.json` antes de responder o modificar el proyecto para
conocer las versiones declaradas, los scripts y el requisito de Node vigentes;
consulta `pnpm-lock.yaml` cuando necesites una versión resuelta exacta. Confirma
en el código los detalles que afecten el cambio; esta guía no sustituye la
inspección de la implementación actual.

## Contexto y stack

- Aplicación móvil/web en Vue 3, TypeScript, Vite y Capacitor 8.
- UI basada en Konsta UI, Tailwind CSS 4 y estilos propios en `src/assets/styles/`.
- Estado con Pinia y `pinia-plugin-persistedstate`.
- Navegación con Vue Router; pruebas unitarias con Vitest y Vue Test Utils.
- Gestor de paquetes: pnpm. La versión de Node declarada está en `package.json`.
- `@` es un alias de `src/`, configurado en `vite.config.ts`.
- App Capacitor: `com.autofinanciamiento.app`, nombre `Hyundai-contigo`; `webDir` es `dist`.

## Estructura principal

- `src/views/`: pantallas de autenticación y secciones internas.
- `src/components/core/`: componentes reutilizables de bajo nivel.
- `src/components/modules/`: componentes agrupados por funcionalidad.
- `src/components/layouts/`: layouts de autenticación y de la app.
- `src/router/`: rutas con nombre y guardia de autenticación.
- `src/stores/`: estado Pinia; los stores consumen servicios.
- `src/services/`: acceso a datos y servicios de dominio.
- `src/native/`: adaptadores de plugins nativos de Capacitor.
- `src/models/`: tipos de dominio.
- `src/helpers/` y `src/composables/`: utilidades y lógica reutilizable de Vue.
- `android/` y `ios/`: proyectos nativos; `dist/` es salida generada y no es
  fuente de la app.

## Flujos y límites funcionales

- `src/main.ts` registra Pinia con persistencia y el router, aplica servicios
  nativos de privacidad y splash, y después monta la aplicación.
- Las rutas de `src/router/routes.ts` distinguen autenticación, inicio, pagos,
  estado de cuenta, eventos, ajustes y vista del documento. Las vistas de
  `src/views/index.ts` se importan de forma diferida para Vue Router; Capacitor
  empaqueta los chunks generados en `dist`. `src/router/index.ts` aplica la
  redirección según el usuario guardado y la sesión autenticada.
- El store de autenticación persiste solo `username`; los tokens no se persisten
  y la sesión no se restaura al reiniciar. `src/stores/session.ts` carga en
  paralelo los stores de contratos, pagos y estado de cuenta; no carga
  `authService.me()` ni espera a que se resuelva primero el contrato.
- `src/services/api.instance.ts` exporta dos clientes Axios con la misma
  configuración. `apiInstance` añade el access token y, ante un `401`, comparte
  una renovación en curso y reintenta la petición una vez; si la renovación
  devuelve `401` o `403`, limpia la sesión. `authApiInstance` no tiene esos
  interceptores y se reserva para login, refresh y logout, evitando que un
  `401` al renovar vuelva a disparar otra renovación. `AuthService` extiende
  `BaseService`, pero usa
  `authApiInstance`; su método `me()` usa explícitamente `apiInstance` porque
  `/Auth/me` requiere autenticación. Los servicios protegidos nuevos deben
  extender `BaseService` sin reemplazar su cliente predeterminado.
- `BaseService` antepone `/<module>` a la URL, ofrece `makeRequest`, `get` y
  `post`, y devuelve el cuerpo de la respuesta Axios. Con `VITE_USE_MOCKS=true`,
  los clientes Axios usan el adaptador de `src/mocks/` y rechazan rutas no
  simuladas con `501` sin acceder a la red. Los handlers están separados por
  servicio y coordinados por `src/mocks/mockAdapter.ts`; el modo no simulado
  usa la API configurada. La recuperación de contraseña, los movimientos y el
  PDF de estado de cuenta no tienen handler mock actualmente. Comprueba los
  handlers y sus pruebas al agregar endpoints; `VITE_MOCK_ERROR` permite
  simular fallos en operaciones compatibles.
- Vite incorpora las variables `VITE_` durante la compilación. Al generar para
  producción, los archivos del modo de producción tienen prioridad sobre
  `.env`; las variables presentes en el proceso tienen prioridad sobre ambos.
  Para una compilación nativa de prueba con mocks, usa
  `VITE_USE_MOCKS=true make sync-android` o `VITE_USE_MOCKS=true make sync-ios`.
- El login usa `AppCaptcha`, que carga Cloudflare Turnstile desde
  `VITE_TURNSTILE_SITE_KEY`, emite el token y permite reiniciar o reintentar el
  widget. Fuera del modo mock, las vistas de login exigen un token y lo
  reinician si falla el login; `AuthService` lo envía en `X-Captcha-Token`.
  La validación en servidor no puede verificarse en este repositorio: no
  presentes el CAPTCHA del cliente como protección suficiente para autenticar.
  Para tests de vistas de autenticación, mockea `AppCaptcha` desde
  `@/components/core` o usa un stub que emita `token` y exponga `reset`. El
  acceso biométrico está deshabilitado.
- En `LoginPasswordView.vue`, «Usar otra cuenta» limpia el `username` guardado,
  cierra/limpia la sesión y reemplaza la ruta por el login para no dejar la
  pantalla anterior en el historial.
- El visor de documentos usa PDF.js para PDF y ExcelJS para `.xlsx`; estos
  archivos se procesan localmente. La pantalla solicita el PDF del folio por
  `estadoCuentaService.getPdfByFolio` y muestra el `Blob` devuelto, sin PDF
  local de respaldo. La selección de documentos y la descarga no están
  implementadas. Permite compartir el archivo en iOS y enviarlo mediante
  aplicaciones de correo compatibles en Android, pero no en web.
- Los eventos se cargan mediante `eventosService` y `events.store.ts`. Las
  funciones de fechas reutilizables están en `src/helpers/dateFunctions.ts` y
  las específicas de eventos en `src/helpers/eventFunctions.ts`; prefiere
  `date-fns` para nueva lógica de fechas. El carrusel de anuncios avanza cada
  cinco segundos y reinicia el temporizador al cambiar de imagen.
- Los adaptadores de `src/native/` envuelven capacidades de Capacitor. Comprueba
  la disponibilidad nativa antes de asumir que una función se comporta igual en
  navegador, Android e iOS. `privacy.native.ts` bloquea capturas en Android y
  configura el desenfoque de privacidad en iOS; no aplica el plugin en web.
  En iOS, `SceneDelegate.swift` también oculta la app cuando el sistema detecta
  grabación o duplicación de pantalla; no bloquea capturas individuales.

## Jerarquía de `<script setup>`

Organiza el contenido de cada bloque `<script setup>` en este orden. Conserva
las secciones aunque alguna no aplique; no agregues código innecesario para
llenarlas:

1. Imports de librerías externas y del framework.
2. Imports de funciones, APIs y helpers internos.
3. Imports de componentes Vue.
4. Declaraciones de `defineProps`, `defineEmits` y `defineModel`.
5. Inicialización de stores.
6. Inicialización de composables.
7. Variables temporales no reactivas.
8. Estados reactivos (`ref`, `reactive`, `shallowRef`).
9. Valores computados (`computed`).
10. Funciones y handlers.
11. Observadores reactivos (`watch`, `watchEffect`).
12. Hooks de ciclo de vida del componente, como `onMounted` y
    `onBeforeUnmount`, al final.

Agrupa las declaraciones de una misma categoría. Si alguna dependencia del
componente requiere una excepción, mantén el orden general y haz que la
dependencia sea clara. Usa
`src/components/modules/accountStatus/PdfDocumentViewer.vue` como ejemplo de
organización.

## Convenciones para cambios

1. Identifica el flujo y los tests relevantes antes de editar. Sigue el patrón
   existente de vista → store → service cuando aplique, y reutiliza componentes,
   modelos y estilos ya presentes.
2. Mantén TypeScript tipado y la interfaz en español. Conserva rutas nombradas,
   tokens de diseño y comportamiento existente salvo que la tarea pida cambiarlo.
3. Todo estilo nuevo o modificado debe funcionar en los temas claro y oscuro.
   Prioriza las utilidades semánticas de `src/assets/styles/theme.css`, que
   consumen los tokens de `src/assets/styles/tokens.css` y cambian con la clase
   `.dark` aplicada a `<html>` por `useTheme`. Evita colores fijos que solo
   funcionen en un tema; si hacen falta, define valores adecuados para ambos.
   Revisa visualmente los dos temas, incluidos contraste, estados interactivos,
   bordes y superficies.
4. No agregues credenciales ni tokens a código, logs, ejemplos o variables
   `VITE_`. `.env` y `.env.*` están ignorados; no leas ni copies sus valores.
   No añadas logs de datos sensibles.
5. No afirmes que una integración simulada es real. Para convertir una
   simulación a integración, define y valida primero el contrato de backend;
   la verificación de Turnstile debe hacerse en servidor.
6. Si modificas lógica de negocio, añade o ajusta pruebas puntuales en la
   ubicación de tests existente. Evita cambios fuera del alcance.
7. Si cambias la app web y necesitas actualizar proyectos nativos, usa los
   comandos `make sync-android` o `make sync-ios`; inspecciona el diff para
   evitar sobrescribir cambios locales en `android/` o `ios/`.

## Comandos

- `pnpm install`: instalar dependencias según el lockfile.
- `pnpm dev`: servidor Vite.
- `pnpm build`: verificación de tipos y compilación de producción.
- `pnpm exec vitest run`: ejecutar tests unitarios una sola vez.
- `pnpm exec vitest run ruta/al/test.spec.ts`: ejecutar un test puntual.
- `pnpm lint`: ejecuta Oxlint y ESLint con `--fix`; puede modificar archivos.
  Revisa el diff y, para validación sin auto-fix, usa los linters sin esa opción.
- `make sync-android` / `make sync-ios`: construir y sincronizar Capacitor.
- `make android` / `make ios`: sincronizar y abrir el proyecto nativo.

## Fuentes de verdad

Las versiones y scripts vigentes están en `package.json`; las rutas en
`src/router/`; los flujos funcionales en vistas, stores y servicios. El README
puede quedar desactualizado: contrasta cualquier afirmación con el código antes
de usarla como hecho.
