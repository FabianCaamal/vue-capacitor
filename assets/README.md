# Assets de la aplicacion

Coloca en esta carpeta las imagenes fuente que `@capacitor/assets` usara para
generar los iconos y las pantallas de inicio nativas.

## Modo personalizado

Usa estos nombres exactos. Las imagenes deben ser PNG o JPG y tener al menos
las dimensiones indicadas:

| Archivo | Dimensiones minimas | Uso |
| --- | --- | --- |
| `icon-only.png` | 1024 x 1024 px | Icono principal |
| `icon-foreground.png` | 1024 x 1024 px | Capa frontal del icono adaptable de Android |
| `icon-background.png` | 1024 x 1024 px | Capa de fondo del icono adaptable de Android |
| `splash.png` | 2732 x 2732 px | Pantalla de inicio |
| `splash-dark.png` | 2732 x 2732 px | Opcional: pantalla de inicio para modo oscuro |

Deja espacio transparente alrededor del logo en `icon-foreground.png`, ya que
Android puede recortar el icono adaptable en distintas formas.

## Generar los assets

Para generar los recursos de Android e iOS desde la raiz del proyecto:

```sh
pnpm exec capacitor-assets generate --android --ios
```

El target `make update-assets` genera los recursos de Android e iOS.

El splash actual usa el logo de `src/assets/images/logo_contigo_blanco.svg`
sobre el fondo `#003366`. Si cambias el diseño, actualiza `splash.png` y
regenera los recursos. Actualiza también
`android/app/src/main/res/drawable/splash_logo.png`, que Android usa para el
splash del sistema, y conserva espacio transparente alrededor del logo.
El splash se oculta cuando la app está montada y han transcurrido al menos
3 segundos desde el inicio de su código JavaScript.

## Modo sencillo

Como alternativa al modo personalizado, puedes proporcionar solo `icon.png` o
`logo.png` (opcionalmente `logo-dark.png`). Se recomienda que el logo sea
cuadrado y de 1024 x 1024 px o mas; el generador crea las variantes necesarias.
