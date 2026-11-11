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

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
pnpm test:unit
```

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

## Visor de estado de cuenta

El botón «Ver estado de cuenta» abre una pantalla completa con un PDF de ejemplo
desde `src/data/CURP.pdf`. El icono de carpeta permite probar otro PDF o un
archivo Excel `.xlsx` local; los archivos se procesan en el dispositivo y no
se envían a un servicio externo. El visor PDF permite cambiar de página y el
visor Excel permite cambiar de hoja y consultar las filas por páginas.

La vista Excel muestra valores de celdas, no reproduce todo el formato de Excel
ni recalcula fórmulas. Los archivos `.xls`, los documentos protegidos y la
descarga desde una API aún no están implementados. Cuando se defina el origen
real, hay que sustituir el ejemplo por el documento obtenido de forma segura.

**Antes de distribuir la aplicación**, reemplaza el PDF de ejemplo por uno sin
datos personales: Vite lo incluye en la compilación y Capacitor lo empaqueta en
la aplicación. Para probar cambios nativos, ejecuta `make sync-android` o
`make sync-ios` y verifica la visualización en cada plataforma.
