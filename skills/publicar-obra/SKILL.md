---
name: publicar-obra
description: Publica obras nuevas en la web de Elena Espinosa (repo Obras-helen) a partir de fotos de ~/Projects/Obras-helen/Obras-nuevas, escribiendo título y descripción en español e inglés. Usar cuando pidan publicar, subir o añadir una obra, cuadro, dibujo o macetero a la web.
---

# Publicar una obra

Repo: `~/Projects/Obras-helen`. Las fotos nuevas están en `~/Projects/Obras-helen/Obras-nuevas/`. Publicar es subir a `main`: queda público en el momento.

No edites `index.html` a mano. Mira la foto (y `foto.txt` si existe, con las notas de la autora), escribe un JSON **fuera del repo** siguiendo la guía de abajo y ejecuta:

```sh
python3 ~/Projects/Obras-helen/scripts/publicar.py --texto /tmp/obra.json ~/Projects/Obras-helen/Obras-nuevas/foto.jpg
```

Con `--sin-publicar` delante no sube nada y deja los cambios para revisarlos en local.

```json
{"titulo_es": "", "titulo_en": "", "tecnica_es": "", "tecnica_en": "", "descripcion_es": "", "descripcion_en": "", "alt": ""}
```

## Guía de estilo

- Título: en minúsculas, 1 a 4 palabras, evocador y concreto. Como los actuales: «el rostro», «frente a frente», «verde sobre rojo», «en punta», «después de picasso».
- Técnica: en minúsculas, solo materiales. Como: «lápiz sobre papel», «barro & acrílico», «barro, acrílico & planta».
- Descripción: una o dos frases sobre la obra (menos de 300 caracteres), sobria y en presente. Sin adjetivos de catálogo ni signos de exclamación.
- No describas el fondo, la mesa ni nada que no sea parte de la obra.
- No inventes medidas, fechas, precios, intenciones de la autora ni materiales que no se vean. Las notas de la autora mandan sobre lo que parezca en la foto.
- `alt`: en español, una frase que describa la obra a quien no puede verla.
- El inglés traduce el sentido, no palabra por palabra.
