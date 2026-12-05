# Un capítulo contigo — Pedro · versión 3

Una página romántica de una sola página, pensada como recuerdo para compartir después de una declaración en persona.

## Abrir localmente

1. Extrae el ZIP.
2. Abre la carpeta `Un_Capitulo_Contigo_Pedro_v3` en Visual Studio Code.
3. Abre `index.html` con Live Server; o ejecuta en la terminal:

   ```powershell
   py -m http.server 5501
   ```

4. Abre `http://localhost:5501/`.

## Fotografías

Copia las imágenes en `imagenes/` con estos nombres:

- `portada.jpg`
- `recuerdo-01.jpg` a `recuerdo-06.jpg`

La galería tiene seis espacios y muestra las seis fotos a la vez: tres columnas en escritorio y dos en pantallas pequeñas. No hay flechas ni carrusel horizontal.

## Playlist de 15 canciones

La sección musical ya incluye las quince canciones y sus enlaces. Para cambiar alguna, abre `index.html`, busca `PLAYLIST PERSONAL` y edita el título, artista o enlace de esa pista.

## Añadir el videoblog cuando esté listo

**Opción sencilla (archivo MP4):** copia el video exportado en `videos/` y llámalo exactamente `nuestro-dia.mp4`. El reproductor aparecerá automáticamente; no necesitas editar código.

**Opción para un video pesado:** súbelo a YouTube como **No listado**. Luego abre `script.js`, busca `VLOG_YOUTUBE_URL` y pega allí el enlace completo entre las comillas. La página lo insertará dentro del marco del videoblog.

Para subir el MP4 desde la página web de GitHub, el archivo debe pesar como máximo 25 MiB. Si lo subes mediante Git desde la terminal, GitHub recomienda evitar archivos mayores de 50 MiB y bloquea archivos individuales superiores a 100 MB. Para un video largo, suele ser más práctico usar YouTube como No listado.

## Personalizar la carta

En `index.html`, busca `<!-- CARTA PERSONAL` o `UNA CARTA PERSONAL`. Dentro de `.letter-text` hay tres párrafos entre corchetes. Sustitúyelos por tu carta; puedes agregar o quitar párrafos. La firma ya dice Pedro.

## Otros textos

En `index.html` busca textos entre paréntesis o corchetes que comiencen con `AQUÍ`, `ESCRIBE` o `AÑADE`. Cámbialos por tus propias frases. Cambia `TI` por el nombre de ella cuando decidas cómo quieres que aparezca.

## Detalles decorativos

Las rosas y el shawarma aparecen como pequeños emojis decorativos repartidos por distintas secciones. No son tarjetas ni una sección aparte. Los planes interactivos se mantienen.

## Publicar con GitHub Pages

1. Crea un repositorio nuevo en GitHub.
2. Sube el contenido de esta carpeta (no el ZIP).
3. En Settings > Pages, elige `Deploy from a branch`, rama `main`, carpeta `/(root)`.
4. Espera a que aparezca `Visit site`.
5. Prueba el enlace desde un teléfono que no esté conectado a tu Wi-Fi.

## Tarjeta QR

Abre `TARJETA_QR.html` después de publicar, pega la URL definitiva de GitHub Pages y pulsa Generar QR. Necesita internet para cargar la librería de QR desde CDN.

## Nota

La página no pregunta si quiere ser tu novia: la declaración queda para el momento en persona. El sitio queda como recuerdo posterior.
