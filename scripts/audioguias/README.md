# Audioguías «Descubre Sevilla con Rocío»

Sección adicional de la app (ruta `/audioguias`, botón en el menú y en «Comer y visitar → Visitas»).
No sustituye los audios cortos de bienvenida de `client/public/audio/rocio/`.

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| MP3 (biblioteca única compartida por los dos apartamentos, mono 64 kb/s) | `client/public/audio/audioguias/IDIOMA-ID-SLUG.mp3` |
| Guiones para «Leer la guía» (capítulos y fuentes) | `client/public/audio/audioguias/guiones/*.json` |
| Catálogo generado (títulos, duraciones reales, capítulos, SHA-256) | `client/src/lib/audioguias.generated.json` |
| Descripciones, textos alternativos, créditos y textos de la interfaz (8 idiomas) | `client/src/lib/audioguiasContent.ts` |
| Fotos optimizadas y créditos | `attached_assets/audioguias/` (`CREDITOS.md`) |
| Inventario de las 112 versiones (8 idiomas) | `scripts/audioguias/inventario.csv` |

Guía destacada: **13 → Capricho de Quevedo** (calle Quevedo) y **14 → Capricho de Ibarra** (calle Conde de Ibarra),
definido en `NEIGHBOURHOOD_GUIDE`.

## Añadir un idioma (p. ej. alemán e italiano)

1. Descomprime el ZIP del idioma en una carpeta.
2. `python3 -I scripts/audioguias/build.py /ruta/al/paquete_de /ruta/al/paquete_it`
   El script comprueba cada MP3 contra `manifest.json` y el inventario (nombre, idioma, SHA-256 y duración real con ffprobe),
   publica los MP3 en mono 64 kb/s, publica los guiones y regenera el catálogo. Si algo no cuadra, se detiene sin publicar.
3. Haz commit y push: los botones de ese idioma dejan de mostrarse como «Próximamente».

## Almacenamiento

Los MP3 se sirven desde Cloudflare Pages junto con la web (cada archivo pesa < 25 MiB, el límite de Pages).
Si en el futuro se trasladan a otro almacenamiento (p. ej. Cloudflare R2), basta con definir
`VITE_AUDIOGUIAS_BASE_URL` con la URL pública de la carpeta.
