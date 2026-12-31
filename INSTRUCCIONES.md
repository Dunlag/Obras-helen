# Instrucciones: publicar obras en la web

Web: https://dunlag.github.io/Obras-helen/

## Publicar una obra

1. Copia la foto (JPG, PNG o WebP) en `~/Projects/Obras-helen/Obras-nuevas/`.
2. Si quieres, crea al lado un `.txt` con el mismo nombre (`jarron.jpg` → `jarron.txt`) y escribe lo que sepas: título que prefieres, materiales, idea de la obra.
3. Nada más. Los lunes a las 10:00 (o al encender el PC, si estaba apagado) se publica sola y sale una notificación.
4. Abre la web y revisa. Puede tardar un par de minutos en actualizarse.

**Todo lo que dejes en esa carpeta acaba público, sin revisión previa.**

Para no esperar al lunes (espera al menos un minuto después de copiar la foto):

```sh
systemctl --user start publicar-obras
```

## Ver antes de publicar

```sh
cd ~/Projects/Obras-helen
python3 scripts/publicar.py --sin-publicar
python3 -m http.server 8080      # abre http://localhost:8080
```

Para descartar la prueba (las fotos siguen en la carpeta): `git checkout index.html` y borra las imágenes nuevas que el script haya nombrado.

## Corregir o retirar

Antes de tocar nada: `cd ~/Projects/Obras-helen && git pull`.

- **Cambiar un texto:** busca el título en `index.html`. El título, la técnica y la descripción (`data-desc-es`, `data-desc-en`) están en la misma tarjeta, en los dos idiomas. Luego `git commit -am "Corrige texto" && git push`. O pídeselo a un agente.
- **Retirar la última obra:** `git log --oneline` para ver su commit, después `git revert <commit>` y `git push`. Con una obra que no sea la última puede haber conflicto: es más fácil borrar su bloque `<div class="work">` en `index.html` y renumerar.

Si git dice que no sabe quién eres, configura tu identidad:

```sh
git config --global user.name "Tu Nombre"
git config --global user.email "tu@correo"
```

## Si algo falla

| Aviso | Qué hacer |
|---|---|
| «el repo tiene cambios sin commit» | Haz commit o descarta los cambios (`git status`). |
| «el repo no está en la rama main» | `git switch main` |
| «formato no admitido» | Las fotos HEIC de iPhone no valen: expórtalas a JPG. |
| «fallaron los dos agentes» | El script prueba `agy` (Antigravity) y, si falla o no tiene cuota, usa `claude` de reserva. Hace falta que al menos uno funcione: `agy login` o `claude` con la sesión iniciada. El aviso da el motivo de cada uno. |
| Error al subir | Revisa la conexión y `gh auth status`. Se reintenta en la siguiente ejecución. |

La foto no se pierde: se queda en la carpeta hasta que la obra está subida, y después pasa a `~/Projects/Obras-helen/Obras-nuevas/publicadas/`.

Registro de lo ocurrido: `journalctl --user -u publicar-obras`

## Usar otro agente (Claude, Codex, Grok, OpenCode)

Pídele: «usa la skill publicar-obra». La guía de tono y el procedimiento están en `skills/publicar-obra/SKILL.md`; si cambias la guía, también cambia cómo escribe la tarea semanal.

## La tarea semanal

```sh
systemctl --user list-timers publicar-obras.timer      # próxima ejecución
systemctl --user disable --now publicar-obras.timer    # pausar
systemctl --user enable --now publicar-obras.timer     # reanudar
```

Para cambiar día u hora, edita `OnCalendar` en `~/.config/systemd/user/publicar-obras.timer` y ejecuta `systemctl --user daemon-reload`.

En otro PC: clona el repo en `~/Projects/Obras-helen`, instala ImageMagick, Antigravity y Claude Code (reserva; si `claude` no está en el PATH de systemd, define `CLAUDE_BIN`), y:

```sh
mkdir -p ~/.config/systemd/user
cp scripts/systemd/publicar-obras.* ~/.config/systemd/user/
systemctl --user daemon-reload
systemctl --user enable --now publicar-obras.timer
```
