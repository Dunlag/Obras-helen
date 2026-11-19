# Obras Helen

Web de una sola página de Elena Espinosa: maceteros y dibujos.

## Estructura

- `index.html` — la página
- `src/` — CSS y JS
- `images/` — imágenes en WebP (1920 y 1000 px)
- `fonts/` — fuentes autoalojadas
- `favicon.svg`
- `copia-de-p-gina-agentura/` — diseño original de referencia (sin los PNG pesados de `uploads/`)

## Verla en local

```sh
python3 -m http.server 8080
```

Abre http://localhost:8080

## Regenerar imágenes

Con el CLI `conversor-imagen`, sin `--metadatos`, dos pasadas:

```sh
conversor-imagen procesar <originales> --formato webp --caja 1920x1920 --sufijo _1920 --carpeta images
conversor-imagen procesar <originales> --formato webp --caja 1000x1000 --sufijo _1000 --carpeta images
```

Los originales viven fuera del repo, en `../Obras-helen-originales`.
