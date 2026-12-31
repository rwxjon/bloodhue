<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/logo-dark.svg">
    <img src="docs/logo-light.svg" width="260" alt="Bloodhue">
  </picture>
</h1>

[English](README.md)

Un proyecto para probar WebAssembly con Blood. Aprende teoría del color con una rueda y con tus propias fotos. Está escrito en [Blood](https://github.com/anomalyco/blood) con [blood-web](https://github.com/anomalyco/blood-web).

**[Abrir Bloodhue](https://rwxjon.github.io/bloodhue/)**. No hay que instalar nada y tus fotos no salen del navegador.

![Pantalla de la rueda: controles del color activo, rueda con cinco puntos enlazados, explicación de la armonía y la paleta abajo](docs/wheel.png)

## Qué hace

Hay seis pantallas. Rueda, Foto, Grading y Legibilidad trabajan con la misma paleta, que está siempre abajo: lo que se cambia en una se ve en todas. Aprende y Práctica usan sus propios colores.

<img src="docs/icons/wheel.svg" width="20" align="top" alt=""> **Rueda de color.** Paletas de cinco colores con once reglas: análoga, monocromática, tonos, complementaria, complementaria dividida, doble dividida, tríada, cuadrada, tétrada, compuesta y personalizada. Cada color se arrastra por la rueda (el ángulo es el matiz y la distancia al centro, la saturación) y los demás se mueven con él. Cada regla explica por qué funciona y cómo usarla en una foto.

<img src="docs/icons/sliders.svg" width="20" align="top" alt=""> **Ajuste y códigos.** Controles HSL, HSB y RGB, y copia en HEX, RGB, HSL, HSB y OKLCH.

<img src="docs/icons/photo.svg" width="20" align="top" alt=""> **Colores de una foto.** Saca cinco colores por ambiente y marca de qué punto sale cada uno. Los puntos se pueden mover y la paleta cambia con ellos. Abre JPG, HEIC (iPhone), PNG, WebP, GIF, BMP y TIFF, y la vista previa que llevan dentro los RAW. También dice qué armonía sigue la foto y saca un degradado de las sombras a las luces. Si no hay una foto a mano, trae cinco de ejemplo, una por cada armonía que reconoce; van dentro de la página y funcionan sin conexión. La foto se procesa en el navegador y no se envía a ningún sitio.

<img src="docs/icons/grading.svg" width="20" align="top" alt=""> **Color grading.** Tiñe las sombras, los medios y las luces de una foto desde una sola rueda, y explica qué hace cada cambio. Se empieza por una armonía o por el estilo de otra foto: eliges una que te guste, o una de las cinco de ejemplo, y su luz y su color pasan a la tuya, para ajustarlos desde ahí. Un divisor compara el antes y el después, y el ambiente se descarga como una LUT `.cube` para Photoshop, Premiere, DaVinci Resolve o Affinity Photo, y como un perfil `.xmp` para Lightroom y Camera Raw.

<img src="docs/icons/legibility.svg" width="20" align="top" alt=""> **Legibilidad.** Contraste WCAG entre dos colores, con un arreglo automático, y simulación de daltonismo que avisa de los colores que se confunden.

<img src="docs/icons/in-use.svg" width="20" align="top" alt=""> **En uso.** La paleta en un salón de verdad y en un cartel impreso, con su luz y sus sombras. Al final de la paleta hay un salón pequeño, siempre pintado con ella, que los abre. Eliges un color y tocas lo que quieras pintar, o dejas que mande otro, y ves cuál ocupa más o si el título se lee.

<img src="docs/icons/learn.svg" width="20" align="top" alt=""> **Aprende.** Para qué sirve cada una de las diez armonías, y seis fundamentos: luz, contraste, saturación, temperatura, proporción y cultura. Cada página tiene tres imágenes reales, entre fotos, carteles, cuadros y tejidos, y la app lee sus colores delante de ti: toca uno para verlo solo, mueve un divisor para ver qué cambia y lleva la armonía a la rueda.

<img src="docs/icons/practice.svg" width="20" align="top" alt=""> **Práctica.** Retos cortos para entrenar el ojo: igualar un color, encontrar su complementario o reconocer la armonía de una paleta. Cada respuesta enseña lo cerca que estaba, por qué y dónde cae todo en la rueda. El reto del día tiene cinco rondas, las mismas para todos, y su resultado se puede enviar sin desvelar los colores. Las rachas y los resultados se quedan en el navegador.

<img src="docs/icons/undo.svg" width="20" align="top" alt=""> **Deshacer y rehacer.** Dos flechas recorren todos los cambios de la paleta, de Grading, de En uso y de las paletas guardadas, también con Ctrl+Z y Ctrl+Y en Windows y Linux, y con Cmd+Z y Cmd+Mayús+Z en Mac. Arrastrar un control cuenta como un solo cambio.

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

## Cómo lee una foto

1. La reduce a 960 px de lado, promediando en luz lineal, la convierte a sRGB si viene en otro espacio de color y la endereza según su EXIF.
2. Agrupa los píxeles en Oklab y funde los colores casi iguales.
3. Reparte el color por la rueda, según superficie y viveza, y busca la armonía más simple que lo explique mejor que el azar. "Sin una armonía clara" y "casi sin color" son respuestas válidas.

Los cinco colores de cada ambiente se eligen en Oklab, según viveza, luminosidad, superficie y lo distintos que sean entre sí (`core/themes.blood`). El código que se muestra es siempre el de un píxel de la copia de 960 px, sin redondear. «Colorido» se ajustó para parecerse al modo del mismo nombre de Adobe Color, que redondea el brillo a diez niveles; por eso los códigos no coinciden exactamente.

El daltonismo se simula con las matrices de Machado, Oliveira y Fernandes (2009) sobre luz lineal, y es una aproximación.

### Espacios de color, HEIC y RAW

Las fotos de un iPhone están en Display P3 y, leídas como sRGB, se verían más apagadas de lo que son. Las JPG y HEIC se convierten con el perfil ICC que llevan, o desde Adobe RGB cuando la cámara solo lo dice en el EXIF (`core/space.blood`). Lo que no cabe en sRGB se recorta a su borde.

Blood no tiene descodificador de HEIC y, entre los navegadores, solo Safari lo abre. Lo hace un pequeño programa de WebAssembly escrito en Rust (`heic/`), de unos 95 KB comprimido, igual en todos. La página nunca lo espera: solo lo pide cuando alguien abre una foto HEIC, y la web guarda una copia en segundo plano para funcionar sin conexión; el archivo único lo lleva al final del todo. blood-web no puede llamar a otro programa de WebAssembly, así que `site/assets/heic.js` lleva la foto al descodificador y devuelve los píxeles a la app.

Los RAW no se revelan. La app abre la vista previa JPG más grande que la cámara dejó dentro y lo dice debajo de la foto, porque los colores son los de la cámara y no los de tu revelado (`core/raw.blood`).

## Cómo hace el grading

1. Reparte la foto por tonos en sombras, medios y luces, que se funden entre sí y siempre suman el 100 %.
2. Multiplica cada zona por una luz teñida, en RGB lineal, y después recupera la luminancia, así que teñir no aclara ni oscurece. Cerca de los límites de sRGB el tinte se desvanece: el negro y el blanco no se mueven y ningún canal se recorta.
3. Escribe el resultado en una tabla 3D de 33 puntos por lado. La vista previa dibuja esa misma tabla, así que el archivo exportado se ve como en pantalla.

La LUT espera valores sRGB, con su gamma, y devuelve sRGB. No está pensada para vídeo LOG ni para RAW sin revelar. Los tests leen el archivo exportado con un lector independiente y coincide con la vista previa con un nivel de diferencia, sobre 255, como máximo. Los programas con interpolación tetraédrica, como DaVinci Resolve, pueden variar unos pocos niveles.

Lightroom y Camera Raw no abren archivos `.cube`, así que para ellos la app escribe un perfil de color (`core/profile.blood`). Guarda el mismo ambiente en una tabla de 32 puntos por lado, el máximo que admite un perfil, y recorta a sRGB los colores que queden fuera. Los tests decodifican el archivo y lo comparan con la fórmula exacta. Todavía no se ha probado en Lightroom.

### Copiar el estilo de una foto

El estilo de una foto se convierte en un grading: tres tintes, su luz y la saturación, lo mismo que cambian la rueda y los controles (`core/style.blood`).

1. En cada zona busca el matiz que manda, por superficie y viveza, en Oklab. Nunca es una media, porque la de un cielo azul y un sol naranja es un morado que no está en la foto.
2. Compara las dos fotos y añade solo lo que a la tuya le falta. Un atardecer no se vuelve el doble de naranja, y copiar una foto sobre sí misma no cambia nada.
3. Compara lo claras que son partes iguales de las dos fotos (la décima parte más oscura de una con la de la otra, y así hasta la más clara) y lleva una parte de la diferencia.
4. Acerca la saturación, con límites. Si la otra foto está en blanco y negro, la tuya también queda así, con su tono si lo tiene.

Los métodos habituales, que igualan medias o histogramas enteros, se probaron antes con fotos reales y cubren la piel y los blancos con un solo tono. Un grading no puede hacer eso, pero tiene sus propios límites: depende de lo claro que es un color, no de dónde está ni de qué es. No vuelve naranja un cielo azul ni convierte el día en noche, y entre fotos con poco en común el parecido es de ambiente. Una foto con un solo color muy vivo se lo da a todo.

## Cómo pinta un sitio de verdad

Un sitio es una foto en la que todo lo que se puede pintar se ha dejado en blanco, así que solo le queda su luz, y una máscara por cada parte, que dice cuánto de cada píxel le pertenece (`core/scene.blood`).

1. Multiplica la luz de cada píxel por el color de su parte, en RGB lineal. Las sombras, los pliegues y los reflejos se quedan donde estaban, y los bordes entre dos partes mezclan los dos colores como lo hace la luz.
2. Las luces se acercan al blanco poco a poco, en vez de cortarse. Con una luz media, cada parte enseña el código exacto de su color. Los muy claros se quedan un poco por debajo, para dejar sitio a las luces.
3. Los colores se reparten en el orden de la paleta. En el salón, la lámpara lleva el que menos se parece a la pared. En el cartel, el título lleva el que mejor se lee sobre el fondo. Es un punto de partida: cualquier parte puede llevar cualquier color.

Es una aproximación. Los objetos no se tiñen unos a otros, como haría una pared roja con un sofá blanco al lado, y cada material brilla como en la foto.

La web pide cada sitio, de entre 140 y 240 KB, cuando alguien lo abre, y guarda una copia en segundo plano para funcionar sin conexión. El archivo único lleva los dos. Cómo están hechos los archivos se cuenta en [`site/assets/scenes/CREDITS.md`](site/assets/scenes/CREDITS.md).

## Cómo deshace

Hay una sola fila de pasos para toda la aplicación (`ui/history.blood`). La aplicación compara el trabajo antes y después de cada mensaje, así que un control nuevo se puede deshacer sin tener que avisar. El trabajo es la paleta, los puntos sobre la foto, el grading y cómo está pintado cada sitio. Borrar una paleta guardada también es un paso.

- Un paso empieza al pulsar, así que un arrastre entero es uno solo. Con el teclado, los cambios seguidos son un paso hasta que hay una pausa de un segundo o se salta a otro control. Un arrastre que acaba donde empezó no deja ninguno.
- Al deshacer se va a la pantalla en la que se ve el cambio.
- La pantalla, el idioma, el fondo y las pestañas no son pasos. La foto abierta tampoco: al deshacer vuelve la paleta y la foto se queda. Las respuestas de Práctica puntúan, así que nunca se deshacen.
- En la casilla del código de un color, los atajos son los del navegador y deshacen lo que se está escribiendo.
- Guarda 100 pasos, y las copias pequeñas de hasta 8 fotos de estilo. Viven en memoria, como la paleta, y al cerrar o recargar la página se olvidan.

## Límites conocidos

- Los RAW solo se abren si llevan una vista previa de al menos 320 px. La búsqueda no depende de la marca, pero solo se ha probado con una vista previa real, de una Canon R6. Con las demás marcas se han usado cabeceras de archivos reales con una vista previa añadida.
- Las fotos HDR en PQ o HLG, que algunas cámaras Canon y Sony guardan como HEIC, se rechazan con un mensaje. Las HDR de un iPhone se abren en su versión normal. No abre AVIF.
- No hay CMYK: sin el perfil de la imprenta, los valores engañarían.
- No aplica el perfil de color de las fotos PNG, WebP y TIFF: se leen como si fueran sRGB.
- Los JPG muy grandes se decodifican ya reducidos para gastar menos memoria, y esa primera reducción no se hace en luz lineal.

## En qué se basa Aprende

Las imágenes son libres de derechos, y la app las lee igual que lee tus fotos. Los nombres y los porcentajes que van debajo de cada una se miden, no están escritos a mano:

- **Armonías.** Un test abre las 30 imágenes y comprueba que cada una sigue su armonía: al menos el 75 % de su color está a menos de 30 grados de los ángulos, y ninguno queda vacío. La página dice qué rueda usa, la de luz (RGB) o la de pintura (RYB), porque una misma imagen puede seguir una armonía en una y no en la otra. Se presentan como algo que hace el color en una imagen, no como reglas que la hacen buena.
- **Luz.** El lado gris conserva la luminancia de cada color, calculada en RGB lineal (`core/develop.blood`).
- **Contraste.** El objeto es el mismo sobre los dos fondos. Cuánto parece cambiar depende de cada persona, y el texto lo dice.
- **Temperatura.** La luz pasa del color de un cuerpo caliente a otro, con la aproximación de Kim y otros, en RGB lineal (`core/kelvin.blood`).
- **Proporción.** El 60/30/10 es una regla práctica de decoradores y diseñadores. No hemos encontrado estudios que la respalden, así que se presenta como punto de partida.
- **Cultura.** Cada uso dice su lugar y su época, según cuenta el museo que guarda la prenda.

## Cómo puntúa la práctica

La diferencia entre tu color y el correcto se mide con CIEDE2000 (ΔE), la fórmula con la que se calibran los monitores (`core/difference.blood`, comprobada con las parejas de referencia publicadas). Un ΔE de 1 o menos vale 100 puntos, y cada unidad más quita 2,5. Desde 80 puntos, la respuesta suma a la racha.

Cada reto dice qué rueda usa, porque la respuesta correcta depende de ella. Los colores llevan siempre su nombre y, si eres daltónico, puedes pedir que la diferencia se mida como la verías tú, con la misma simulación que en Legibilidad.

## Cómo funciona el reto del día

No hay un servidor que lo reparta. Las cinco preguntas se calculan con la fecha del calendario de cada jugador (`core/daily.blood`), así que cada fecha tiene el mismo reto en todo el mundo, empieza a la medianoche de cada uno y funciona sin conexión. Quien sepa cómo puede mirar el de mañana, como en cualquier juego sin servidor.

Lo que pregunta una fecha no debe cambiar nunca una vez que ha llegado: la gente compara sus resultados, y una versión nueva puede llegar a mitad de un reto. Un test congela las preguntas de los tres primeros años. Para cambiarlas, hay que conservar la función actual para las fechas anteriores a una que aún no haya llegado.

Todas las preguntas se distinguen con visión normal y con los tres tipos de daltonismo que simula la app. El navegador guarda los puntos de cada fecha y la racha se cuenta a partir de ellos, así que un día con el reloj mal puesto no la rompe. El mensaje para enviar lleva una luna por ronda, más llena cuantos más puntos, la racha y un enlace que abre el reto (`#daily`).

## Cómo se comparte

No hay servidor, así que el enlace lleva la paleta en la parte de la dirección que va detrás de `#`, que los navegadores no envían a la web. Contiene los cinco códigos de color y, detrás, la armonía, la rueda y el color base, para que se pueda seguir jugando con la paleta. Si esa segunda parte falta o no cuadra, mandan los cinco códigos. Abrir un enlace nunca toca las paletas guardadas. El formato está descrito en `core/share.blood`.

La foto no va en el enlace. Solo va en la imagen, un PNG que se crea en el navegador y conserva los píxeles de la copia de 960 px.

Algunos navegadores alteran un poco las imágenes para evitar el rastreo, como Brave, o Firefox en ventanas privadas. En ellos, los colores de una imagen guardada pueden variar un paso.

## Código

| Carpeta | Contenido |
|---|---|
| `core/` | Teoría del color y lectura de fotos. Funciones puras, sin interfaz |
| `ui/` | Estado, vista y textos. Todas las frases, en español y en inglés, están en `ui/text.blood`, `ui/look_text.blood`, `ui/in_use_text.blood`, `ui/learn_text.blood`, `ui/plates_text.blood`, `ui/practice_text.blood`, `ui/daily_text.blood`, `ui/history_text.blood` y `ui/share_text.blood`. Lo que comparten las pantallas y las ventanas (títulos, cabeceras de ventana, el botón que lleva a los controles que no caben) está en `ui/parts.blood` |
| `wasm/` | Punto de entrada de WebAssembly |
| `site/` | Generador de la página única, estilos, icono, fuente, fotos de ejemplo, sitios que pintar, imágenes de Aprende, y `share.js` y `heic.js`, lo poco que blood-web aún no sabe hacer para compartir y para las fotos HEIC |
| `heic/` | Descodificador de HEIC, en Rust. El resultado está en el repositorio (`site/assets/vendor/heic.wasm`), así que Rust solo hace falta para cambiarlo: `heic/build.sh` |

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
- Fotos de ejemplo de Sagar Ladani, Brandon Zhang, Raúl Castro Acuña, Milan Ivanović, Umesh Balayar, shirishpoudel07, Samuel Brooke y annezazu, del WordPress Photo Directory, licencia CC0 ([enlaces](site/assets/photos/CREDITS.md)).
- Imágenes de Aprende, libres de derechos, de la Biblioteca del Congreso de EE. UU., el Art Institute of Chicago, el Museo Metropolitano de Nueva York y el Cleveland Museum of Art ([autor y ficha de cada una](site/assets/learn/CREDITS.md)).
- Sitios para ver la paleta en uso, a partir de imágenes de Sergej Majboroda y Greg Zaal (Poly Haven) y de Estelle Henrion (WordPress Photo Directory), licencia CC0 ([enlaces](site/assets/scenes/CREDITS.md)). El cartel está compuesto en Archivo, licencia OFL 1.1.
- Blood y blood-web, licencia MIT (`site/assets/vendor/blood-web-LICENSE.txt`). La página compilada lleva partes de sus bibliotecas y, con ellas, el código que se cita en `blood-THIRD-PARTY-NOTICES.md`.
- [heic-rs](https://crates.io/crates/heic-rs), licencia MIT, y la biblioteca estándar de Rust, dentro de `heic.wasm` (`site/assets/vendor/heic-LICENSES.txt`). HEIC usa HEVC, un estándar con patentes, y estas licencias no las cubren.
- `blood-canvas2d.min.js` y `blood-gpu.min.js` son las únicas piezas de blood-web copiadas a mano, porque su paquete `web.runtime` no las incluye. Al actualizar blood-web hay que copiarlas del mismo commit.

## Licencia

[MIT](LICENSE) © 2026 [rwxjon](https://github.com/rwxjon).
