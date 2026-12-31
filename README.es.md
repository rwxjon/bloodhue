<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/logo-dark.svg">
    <img src="docs/logo-light.svg" width="260" alt="Bloodhue">
  </picture>
</h1>

[English](README.md)

Un proyecto para probar WebAssembly con Blood. Aprende teoría del color con una rueda y con tus propias fotos. Está escrito en [Blood](https://github.com/anomalyco/blood) con [blood-web](https://github.com/anomalyco/blood-web).

**[Abrir Bloodhue](https://rwxjon.github.io/bloodhue/)**. No hay que instalar nada y tus fotos no salen del navegador.

![Pantalla de la rueda: controles del color activo, rueda con cinco puntos enlazados, la armonía con los motivos por los que funciona la paleta, y la paleta abajo](docs/wheel.png)

## Qué hace

Hay cinco pantallas. Rueda, Foto, Grading y Legibilidad trabajan con la misma paleta, que está siempre abajo: lo que se cambia en una se ve en todas. Práctica usa sus propios colores.

<img src="docs/icons/wheel.svg" width="20" align="top" alt=""> **Rueda de color.** Paletas de cinco colores con once reglas: análoga, monocromática, tonos, complementaria, complementaria dividida, doble dividida, tríada, cuadrada, tétrada, compuesta y personalizada. Cada color se arrastra por la rueda (el ángulo es el matiz y la distancia al centro, la saturación) y los demás se mueven con él. «¿Por qué funciona?» explica la paleta que hay en pantalla mientras la cambias y dice lo que más importa de ella. Si algo puede funcionar mejor, un botón hace el cambio más pequeño que lo consigue, compara el antes y el después, y se puede deshacer.

<img src="docs/icons/sliders.svg" width="20" align="top" alt=""> **Ajuste y códigos.** Controles HSL, HSB y RGB, y copia en HEX, RGB, HSL, HSB y OKLCH.

<img src="docs/icons/photo.svg" width="20" align="top" alt=""> **Colores de una foto.** Saca cinco colores por ambiente y marca de qué punto sale cada uno. Los puntos se pueden mover y la paleta cambia con ellos. También dice qué armonía sigue la foto y saca un degradado de las sombras a las luces. Si no hay una foto a mano, trae cinco de ejemplo, una por cada armonía que reconoce; van dentro de la página y funcionan sin conexión. La foto se procesa en el navegador y no se envía a ningún sitio.

<img src="docs/icons/grading.svg" width="20" align="top" alt=""> **Color grading.** Tiñe las sombras, los medios y las luces de una foto desde una sola rueda, a partir de la armonía que la foto ya sigue, y explica qué hace cada cambio. Un divisor compara el antes y el después, y el ambiente se descarga como una LUT `.cube` para Photoshop, Premiere, DaVinci Resolve o Affinity Photo, y como un perfil `.xmp` para Lightroom y Camera Raw.

<img src="docs/icons/legibility.svg" width="20" align="top" alt=""> **Legibilidad.** Contraste WCAG entre dos colores, con un arreglo automático, y simulación de daltonismo que avisa de los colores que se confunden.

<img src="docs/icons/practice.svg" width="20" align="top" alt=""> **Práctica.** Retos cortos para entrenar el ojo: igualar un color, encontrar su complementario o reconocer la armonía de una paleta. Cada respuesta enseña lo cerca que estaba, por qué y dónde cae todo en la rueda. Las rachas y los resultados se quedan en el navegador.

<img src="docs/icons/export.svg" width="20" align="top" alt=""> **Guardar, compartir y exportar.** Las paletas guardadas se quedan en el navegador. Se comparten con un enlace o con una imagen que lleva la foto y sus colores, y se exportan a CSS, ASE (Adobe), GPL (GIMP, Krita, Inkscape) y SVG.

<img src="docs/icons/install.svg" width="20" align="top" alt=""> **Se puede instalar.** El navegador puede instalar la web como aplicación, en el móvil o en el ordenador, y se abre sin conexión. Las versiones nuevas llegan solas.

<img src="docs/icons/language.svg" width="20" align="top" alt=""> **Español e inglés.** Empieza en el idioma del navegador (en inglés si no es español) y recuerda el que se elija.

## Diseño

La interfaz es gris neutro, clara u oscura, para no teñir la percepción: el único color es el de la paleta. La rueda sigue las de Johannes Itten, con 24 matices y 6 pasos de saturación en colores planos, y usa la luminosidad del color activo, salvo que sea muy oscuro o muy claro. Las ayudas salen al detenerse sobre un control o al llegar a él con el teclado; en pantallas táctiles están en el botón «?». Escape las aparta. Los estilos están en `site/assets/bloodhue.css`.

## Qué rueda usa

Las armonías cambian según la rueda, así que hay dos y siempre se indica cuál está activa:

| Rueda | Enfrente del rojo | Para qué |
|---|---|---|
| Luz (RGB), por defecto | Cian | Pantallas, cámaras y edición |
| Pintura (RYB) | Verde | La rueda tradicional de pigmentos |

La rueda RYB es una aproximación por tramos (`PAINT_KNOTS`, en `core/wheel.blood`); no existe una conversión oficial. La saturación y la luminosidad son las de HSL, que es fácil de entender pero no perceptual: con el mismo valor, un amarillo se ve más claro que un azul. La paleta de la foto sí se agrupa en Oklab, que se parece más a cómo ve el ojo.

## Cómo explica una paleta

1. Mira cómo se relacionan los matices en la rueda que está en uso, y dice cuál es.
2. Busca la primera de tres cosas que podrían funcionar mejor: que todos los colores sean casi igual de claros, que varios matices vivos pidan la misma atención o que dos colores se vean iguales. Si no hay ninguna, dice qué sostiene la paleta. «No hay nada que corregir» es una respuesta válida.
3. «Arréglalo» cambia solo lo que dice el texto. El color principal y todos los matices se quedan, y con ellos la armonía, y el mismo consejo no vuelve a salir justo después. Las paletas guardadas no se tocan nunca.

La luz y la viveza se comparan en Oklab, porque HSL da la misma luminosidad a un amarillo y a un azul que el ojo no ve igual de claros. Los límites están en `core/advice.blood`. Se eligieron a ojo y son guías, no reglas.

Los consejos siguen lo que coinciden en decir los estudios sobre preferencia de color: la diferencia de luz ayuda, y demasiados matices vivos o colores casi repetidos no ([Schloss y Palmer, 2011](https://pmc.ncbi.nlm.nih.gov/articles/PMC3037488/); [O'Donovan, Agarwala y Hertzmann, 2011](https://www.dgp.toronto.edu/~donovan/color/)). Esos estudios no encontraron pruebas de que las armonías clásicas gusten más que otras combinaciones, así que no seguir una nunca es un defecto.

## Cómo lee una foto

1. La reduce a 960 px de lado, promediando en luz lineal, y la endereza según su EXIF.
2. Agrupa los píxeles en Oklab y funde los colores casi iguales.
3. Reparte el color por la rueda, según superficie y viveza, y busca la armonía más simple que lo explique mejor que el azar. "Sin una armonía clara" y "casi sin color" son respuestas válidas.

Los cinco colores de cada ambiente se eligen en Oklab, según viveza, luminosidad, superficie y lo distintos que sean entre sí (`core/themes.blood`). El código que se muestra es siempre el de un píxel de la copia de 960 px, sin redondear. «Colorido» se ajustó para parecerse al modo del mismo nombre de Adobe Color, que redondea el brillo a diez niveles; por eso los códigos no coinciden exactamente.

El daltonismo se simula con las matrices de Machado, Oliveira y Fernandes (2009) sobre luz lineal, y es una aproximación.

## Cómo hace el grading

1. Reparte la foto por tonos en sombras, medios y luces, que se funden entre sí y siempre suman el 100 %.
2. Multiplica cada zona por una luz teñida, en RGB lineal, y después recupera la luminancia, así que teñir no aclara ni oscurece. Cerca de los límites de sRGB el tinte se desvanece: el negro y el blanco no se mueven y ningún canal se recorta.
3. Escribe el resultado en una tabla 3D de 33 puntos por lado. La vista previa dibuja esa misma tabla, así que el archivo exportado se ve como en pantalla.

La LUT espera valores sRGB, con su gamma, y devuelve sRGB. No está pensada para vídeo LOG ni para RAW sin revelar. Los tests leen el archivo exportado con un lector independiente y coincide con la vista previa con un nivel de diferencia, sobre 255, como máximo. Los programas con interpolación tetraédrica, como DaVinci Resolve, pueden variar unos pocos niveles.

Lightroom y Camera Raw no abren archivos `.cube`, así que para ellos la app escribe un perfil de color (`core/profile.blood`). Guarda el mismo ambiente en una tabla de 32 puntos por lado, el máximo que admite un perfil, y recorta a sRGB los colores que queden fuera. Los tests decodifican el archivo y lo comparan con la fórmula exacta. Todavía no se ha probado en Lightroom.

## Límites conocidos

- Abre JPG, PNG, WebP, GIF, BMP y TIFF. No abre HEIC (iPhone) ni RAW.
- No hay CMYK: sin el perfil de la imprenta, los valores engañarían.
- No aplica perfiles de color ICC: una foto en Display P3 o Adobe RGB se lee como si fuera sRGB.
- Los JPG muy grandes se decodifican ya reducidos para gastar menos memoria, y esa primera reducción no se hace en luz lineal.

## Cómo puntúa la práctica

La diferencia entre tu color y el correcto se mide con CIEDE2000 (ΔE), la fórmula con la que se calibran los monitores (`core/difference.blood`, comprobada con las parejas de referencia publicadas). Un ΔE de 1 o menos vale 100 puntos, y cada unidad más quita 2,5. Desde 80 puntos, la respuesta suma a la racha.

Cada reto dice qué rueda usa, porque la respuesta correcta depende de ella. Los colores llevan siempre su nombre y, si eres daltónico, puedes pedir que la diferencia se mida como la verías tú, con la misma simulación que en Legibilidad.

## Cómo se comparte

No hay servidor, así que el enlace lleva la paleta en la parte de la dirección que va detrás de `#`, que los navegadores no envían a la web. Contiene los cinco códigos de color y, detrás, la armonía, la rueda y el color base, para que se pueda seguir jugando con la paleta. Si esa segunda parte falta o no cuadra, mandan los cinco códigos. Abrir un enlace nunca toca las paletas guardadas. El formato está descrito en `core/share.blood`.

La foto no va en el enlace. Solo va en la imagen, un PNG que se crea en el navegador y conserva los píxeles de la copia de 960 px.

Algunos navegadores alteran un poco las imágenes para evitar el rastreo, como Brave, o Firefox en ventanas privadas. En ellos, los colores de una imagen guardada pueden variar un paso.

## Código

| Carpeta | Contenido |
|---|---|
| `core/` | Teoría del color y lectura de fotos. Funciones puras, sin interfaz |
| `ui/` | Estado, vista y textos. Todas las frases, en español y en inglés, están en `ui/text.blood`, `ui/advice_text.blood`, `ui/look_text.blood`, `ui/practice_text.blood` y `ui/share_text.blood`. Lo que comparten las pantallas y las ventanas (títulos, cabeceras de ventana, el botón que lleva a los controles que no caben) está en `ui/parts.blood` |
| `wasm/` | Punto de entrada de WebAssembly |
| `site/` | Generador de la página única, estilos, icono, fuente, fotos de ejemplo y `share.js`, lo poco que blood-web aún no sabe hacer para compartir |

## Compilar y probar

Hace falta Blood **0.0.28** (la versión fijada en `workspace.blood`), clang 16 o posterior y `wasm-ld`.

```sh
blood check
blood lint
blood test --engine native
./build.sh        # en Windows: .\build.ps1
```

El resultado es `dist/Bloodhue.html`, un único archivo que se abre con doble clic, sin servidor ni conexión. En `dist/web/` queda la web tal como se publica: la página, otra para cada idioma (`/es/` y `/en/`, que los buscadores necesitan para mostrar los dos) y los archivos de `site/public/`. `build.ps1` todavía no se ha probado en un Windows real.

Cada cambio en `main` se comprueba, se prueba y se publica en GitHub Pages con [`pages.yml`](.github/workflows/pages.yml).

## Material de terceros

Los textos de estas licencias van también dentro de la página compilada.

- Fuente [Jost](https://github.com/indestructible-type/Jost), licencia OFL 1.1 (`site/assets/jost-OFL.txt`).
- Fotos de ejemplo de Sagar Ladani, Brandon Zhang, Raúl Castro Acuña y Milan Ivanović, del WordPress Photo Directory, licencia CC0 ([enlaces](site/assets/photos/CREDITS.md)).
- Blood y blood-web, licencia MIT (`site/assets/vendor/blood-web-LICENSE.txt`). La página compilada lleva partes de sus bibliotecas y, con ellas, el código que se cita en `blood-THIRD-PARTY-NOTICES.md`.
- `blood-canvas2d.min.js` y `blood-gpu.min.js` son las únicas piezas de blood-web copiadas a mano, porque su paquete `web.runtime` no las incluye. Al actualizar blood-web hay que copiarlas del mismo commit.

## Licencia

[MIT](LICENSE) © 2026 [rwxjon](https://github.com/rwxjon).
