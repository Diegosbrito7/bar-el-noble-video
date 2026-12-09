# Video Bar El Noble (30 s)

## Renderizar en la nube (GitHub)
1. Subí esta carpeta a un repositorio nuevo en GitHub (rama `main`).
2. Entrá a la pestaña **Actions** > **Renderizar video** > **Run workflow**.
3. Cuando termine (unos minutos), abrí la ejecución y descargá el archivo en **Artifacts** > `bar-el-noble`.

## Programar sin instalar nada
En el repositorio: **Code** > **Codespaces** > **Create codespace**. Después:
`npm install` y `npm run studio` para ver y editar el video con vista previa.

## Qué editar
Todo está al principio de `src/ElNoble.tsx`: textos de las mejoras (`CAPTIONS`), duración de portada y cierre, colores y frase.
Para cambiar el video o el logo, reemplazá `public/local.mp4` o `public/caballito.png`.
