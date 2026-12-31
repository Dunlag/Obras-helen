# Obras Helen

Web de una sola página de Elena Espinosa: maceteros y dibujos.

## Estructura

- `index.html` — la página
- `src/` — CSS y JS
- `images/` — imágenes en WebP (1920 y 1000 px)
- `fonts/` — fuentes autoalojadas
- `favicon.svg`
- `scripts/` — publicación automática
- `skills/` — instrucciones para agentes
- `copia-de-p-gina-agentura/` — diseño original de referencia (sin los PNG pesados de `uploads/`)

## Verla en local

```sh
python3 -m http.server 8080
```

Abre http://localhost:8080

## Publicar obras

Deja la foto en `~/Projects/Obras-helen/Obras-nuevas/`: se publica sola cada lunes. Todo el detalle está en [INSTRUCCIONES.md](INSTRUCCIONES.md).

Las imágenes de las cinco primeras obras tienen sus originales fuera del repo; el script genera las nuevas con `magick`.
