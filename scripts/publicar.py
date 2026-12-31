#!/usr/bin/env python3
"""Publica en la web las fotos nuevas de Obras-nuevas/ (dentro del repo). El agente solo escribe texto."""
import argparse, fcntl, hashlib, html, json, os, shutil, subprocess, sys, tempfile, time
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
FOLDER = Path(os.environ.get("OBRAS_DIR", REPO / "Obras-nuevas"))
SKILL = REPO / "skills/publicar-obra/SKILL.md"
MARKER = "    <!-- fin-obras -->"
LIMITS = {"titulo_es": 40, "titulo_en": 40, "tecnica_es": 50, "tecnica_en": 50,
          "descripcion_es": 320, "descripcion_en": 320, "alt": 160}
SUFFIXES = {".jpg", ".jpeg", ".png", ".webp"}
WIDTHS = ["46%", "62%", "38%", "68%", "50%"]


def run(*cmd, **kw):
    r = subprocess.run(cmd, capture_output=True, text=True, stdin=subprocess.DEVNULL, **kw)
    if r.returncode:
        raise RuntimeError(f"{cmd[0]} {cmd[1]}: {(r.stderr or r.stdout).strip()[-400:]}")
    return r.stdout.strip()


def git(*args):
    return run("git", "-C", str(REPO), *args, timeout=300)


def set_identity():
    """Sin user.email configurado, firma como el último commit del repo (no toca la configuración)."""
    if subprocess.run(["git", "-C", str(REPO), "config", "user.email"], capture_output=True).returncode == 0:
        return
    name, email = git("log", "-1", "--format=%an%n%ae").split("\n")
    for role in ("AUTHOR", "COMMITTER"):
        os.environ.setdefault(f"GIT_{role}_NAME", name)
        os.environ.setdefault(f"GIT_{role}_EMAIL", email)


def notify(title, body):
    print(title, body, sep="\n")
    if shutil.which("notify-send"):
        subprocess.run(["notify-send", "-a", "Obras", title, body], check=False)


def validate(data):
    clean = {}
    for key, limit in LIMITS.items():
        value = data.get(key) if isinstance(data, dict) else None
        if not isinstance(value, str) or not value.strip():
            raise ValueError(f"falta «{key}» en el texto del agente")
        value = " ".join(value.split())
        if len(value) > limit:
            raise ValueError(f"«{key}» supera {limit} caracteres")
        clean[key] = value
    return clean


AGY_FALLO = []  # memoria del proceso: si agy falla una vez, no se vuelve a probar en esta ejecución


def find_claude():
    """CLAUDE_BIN, el PATH (systemd --user tiene otro que la terminal) o la ruta de Omarchy."""
    backup = Path.home() / ".local/state/omarchy/agent-accounts/bin/claude"
    return (os.environ.get("CLAUDE_BIN") or shutil.which("claude")
            or (str(backup) if os.access(backup, os.X_OK) else None))


def run_agy(prompt, schema, folder):
    out = run("agy", "-p", prompt, "--sandbox", "--output-format", "json",
              "--json-schema", json.dumps(schema), cwd=folder, timeout=600)
    result = json.loads(out)
    if result.get("status") != "SUCCESS":
        raise RuntimeError(f"agy: {out[-400:]}")
    return result["structured_output"]


def run_claude(prompt, schema, folder):
    """Reserva. La foto y las notas no son de fiar: solo puede leer (sin terminal, edición, red, MCP ni skills)."""
    claude = find_claude()
    if not claude:
        raise FileNotFoundError("claude no está instalado")
    out = run(claude, "-p", prompt, "--safe-mode", "--tools", "Read", "--allowedTools", "Read",
              "--permission-mode", "dontAsk", "--strict-mcp-config", "--no-session-persistence",
              "--output-format", "json", "--json-schema", json.dumps(schema), cwd=folder, timeout=600)
    result = json.loads(out)
    if result.get("is_error"):
        raise RuntimeError(f"claude: {out[-400:]}")
    return result["structured_output"]


def ask_agent(image, notes):
    """Único punto que depende del agente. Devuelve (ficha, qué agente la escribió). agy primero; claude de reserva."""
    guide = SKILL.read_text().split("## Guía de estilo", 1)[1]
    schema = {"type": "object", "required": list(LIMITS),
              "properties": {k: {"type": "string", "maxLength": n} for k, n in LIMITS.items()}}
    prompt = (f"Mira la imagen ./{image.name}: es una obra de arte que se va a publicar en la web de la artista. "
              f"Escribe su ficha en español e inglés.\n{guide}\n"
              f"Notas de la autora: {notes or '(ninguna)'}")
    for name, runner in (("agy", run_agy), ("claude", run_claude)):
        if name == "agy" and AGY_FALLO:
            continue
        try:
            return validate(runner(prompt, schema, image.parent)), name
        except Exception as e:
            reason = " ".join(f"{type(e).__name__}: {e}".split())[:200]
            if name == "agy":
                AGY_FALLO.append(reason)
    raise RuntimeError(f"fallaron los dos agentes. agy: {AGY_FALLO[0]} | claude: {reason}")


def add_card(page, text, stem, size, small_width):
    """Devuelve la página con la tarjeta nueva antes del marcador."""
    if page.count(MARKER) != 1:
        raise RuntimeError("index.html no tiene un único marcador fin-obras")
    t = {k: html.escape(v) for k, v in text.items()}
    n = page.count('<div class="work" ')
    w, h = size
    ratio = w / h  # proporción real de la foto: la tarjeta la muestra entera, sin recorte
    card = f'''    <div class="work" style="--w:{WIDTHS[n % len(WIDTHS)]}" data-reveal>
      <button type="button" class="work-link" style="--ratio:{ratio:.3f}" data-work="{n}" data-desc-es="{t['descripcion_es']}" data-desc-en="{t['descripcion_en']}" aria-label="Ver {t['titulo_es']}">
        <img class="work-img" src="{stem}_1920.webp" srcset="{stem}_1000.webp {small_width}w, {stem}_1920.webp {w}w" sizes="(max-width: 820px) 100vw, 68vw" width="{w}" height="{h}" loading="lazy" decoding="async" alt="{t['alt']}">
        <span class="work-dot" aria-hidden="true"></span>
        <span class="work-caption">
          <span>
            <span class="num"><span class="es">{n + 1:02d} — {t['tecnica_es']}</span><span class="en">{n + 1:02d} — {t['tecnica_en']}</span></span>
            <span class="title"><span class="es">{t['titulo_es']}</span><span class="en">{t['titulo_en']}</span></span>
          </span>
        </span>
      </button>
    </div>

'''
    return page.replace(MARKER, card + MARKER)


def convert(photo, out, box):
    # [0]: solo el primer fotograma. -strip quita GPS y demás EXIF (el repo es público).
    run("magick", f"{photo}[0]", "-auto-orient", "-strip", "-resize", f"{box}x{box}>",
        "-quality", "82", str(out), timeout=300)
    return tuple(map(int, run("magick", "identify", "-format", "%w %h", str(out)).split()))


def archive(photo, digest):
    done = photo.parent / "publicadas"
    done.mkdir(exist_ok=True)
    for f in (photo, photo.with_suffix(".txt")):
        if f.exists():
            target = done / f.name
            if target.exists():
                target = done / f"{digest}-{time.time_ns()}-{f.name}"
            shutil.move(f, target)


def publish(photo, text_file, dry):
    """Devuelve el título publicado, o None si la foto ya estaba."""
    digest = hashlib.sha256(photo.read_bytes()).hexdigest()[:8]
    stem = f"images/obra-{digest}"
    index = REPO / "index.html"
    page = index.read_text()
    if stem + "_" in page:
        if not dry:
            archive(photo, digest)
        return None

    images = [REPO / f"{stem}_{box}.webp" for box in (1920, 1000)]
    committed = False
    try:
        size = convert(photo, images[0], 1920)
        small_width = convert(photo, images[1], 1000)[0]
        if text_file:
            text = json.loads(Path(text_file).read_text())
            agent = None
        else:
            notes = photo.with_suffix(".txt")
            with tempfile.TemporaryDirectory() as tmp:
                copy = Path(tmp) / "obra.webp"
                shutil.copy(images[1], copy)
                text, agent = ask_agent(copy, notes.read_text().strip() if notes.exists() else "")
        text = validate(text)
        info = ""
        if agent:
            info = f" [ficha de {agent}" + (f"; agy falló: {AGY_FALLO[0]}" if agent == "claude" else "") + "]"
        index.write_text(add_card(page, text, stem, size, small_width))
        if dry:
            print("Sin publicar. Cambiados: index.html", *images)
            return text["titulo_es"] + info
        paths = ["index.html", *(str(i.relative_to(REPO)) for i in images)]
        git("add", "--", *paths)
        git("commit", "-m", f"Nueva obra: {text['titulo_es']}", "--", *paths)
        committed = True
    except BaseException:
        if not committed:
            if not dry:
                subprocess.run(["git", "-C", str(REPO), "reset", "-q", "--", *map(str, images), "index.html"], check=False)
            index.write_text(page)
            for image in images:
                image.unlink(missing_ok=True)
        raise
    # Si el push falla, la foto se queda; la siguiente ejecución sube el commit y la archiva.
    git("push")
    archive(photo, digest)
    return text["titulo_es"] + info


def sync():
    """Deja main limpio y al día antes de tocar nada."""
    if git("branch", "--show-current") != "main":
        raise RuntimeError("el repo no está en la rama main")
    if git("status", "--porcelain", "--untracked-files=no"):
        raise RuntimeError("el repo tiene cambios sin commit")
    for attempt in range(5):  # al encender el PC la red puede tardar
        try:
            git("pull", "--rebase")
            break
        except RuntimeError:
            if (REPO / ".git/rebase-merge").exists():
                git("rebase", "--abort")
                raise
            if attempt == 4:
                raise
            time.sleep(30)
    pending = git("log", "@{u}..", "--format=%s")
    git("push")
    # Obras cuyo push falló la otra vez: se avisa ahora.
    return [line.split(": ", 1)[1] for line in pending.splitlines() if line.startswith("Nueva obra: ")]


def test_fallback():
    """Reserva con agentes falsos: no llama a ningún agente real."""
    global run_agy, run_claude
    real = run_agy, run_claude
    good = {k: "ok" for k in LIMITS}

    def fails(*a):
        raise RuntimeError("sin cuota")
    try:
        for agy, claude, want in ((lambda *a: good, fails, "agy"), (fails, lambda *a: good, "claude"),
                                  (lambda *a: {"titulo_es": "x"}, lambda *a: good, "claude")):  # ficha inválida de agy
            AGY_FALLO.clear()
            run_agy, run_claude = agy, claude
            text, who = ask_agent(Path("/tmp/obra.webp"), "")
            assert who == want and text["alt"] == "ok", who
        assert AGY_FALLO  # tras fallar, agy no se vuelve a probar
        run_agy = lambda *a: 1 / 0
        assert ask_agent(Path("/tmp/obra.webp"), "")[1] == "claude"
        run_claude = fails
        try:
            ask_agent(Path("/tmp/obra.webp"), "")
            raise AssertionError("debía fallar")
        except RuntimeError as e:
            assert "agy:" in str(e) and "claude: RuntimeError: sin cuota" in str(e)
    finally:
        run_agy, run_claude = real
        AGY_FALLO.clear()


def self_test():
    text = validate({k: 'a "<b>' for k in LIMITS})
    page = f'<div class="work" style="">\n{MARKER}\n'
    out = add_card(page, text, "images/obra-abc", (1920, 1080), 1000)
    assert "<b>" not in out and "&quot;&lt;b&gt;" in out
    assert out.count('<div class="work" ') == 2 and ">02 — " in out
    assert "--ratio:1.778" in out and out.endswith(MARKER + "\n")
    for bad in (None, {}, {**text, "titulo_es": " "}, {**text, "alt": "x" * 500}):
        try:
            validate(bad)
        except ValueError:
            continue
        raise AssertionError(f"aceptado: {bad}")
    test_fallback()
    assert (REPO / "index.html").read_text().count(MARKER) == 1
    assert "## Guía de estilo" in SKILL.read_text()
    print("OK")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("foto", nargs="?", help="una sola foto (por defecto, toda la carpeta)")
    parser.add_argument("--texto", help="JSON con la ficha ya escrita (requiere foto)")
    parser.add_argument("--sin-publicar", action="store_true", help="sin commit, push ni mover fotos")
    parser.add_argument("--test", action="store_true")
    args = parser.parse_args()
    if args.test:
        return self_test()
    if args.texto and not args.foto:
        parser.error("--texto necesita la foto")

    FOLDER.mkdir(exist_ok=True)
    lock = open(REPO / ".git/publicar.lock", "w")
    fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)

    errors = []
    if args.foto:
        photos = [Path(args.foto).resolve()]
    else:
        files = sorted(f for f in FOLDER.iterdir() if f.is_file() and not f.name.startswith("."))
        errors = [f"{f.name}: formato no admitido" for f in files if f.suffix.lower() not in SUFFIXES | {".txt"}]
        # Menos de 1 min sin cambios: puede estar copiándose todavía.
        photos = [f for f in files if f.suffix.lower() in SUFFIXES and time.time() - f.stat().st_mtime > 60]

    published = []
    try:
        if not args.sin_publicar:
            set_identity()
            published += sync()
        for photo in photos:
            try:
                title = publish(photo, args.texto, args.sin_publicar)
                if title:
                    published.append(title)
            except Exception as e:
                errors.append(f"{photo.name}: {e}")
    except Exception as e:
        errors.append(str(e))

    if published:
        notify("Obras listas para revisar" if args.sin_publicar else "Obras publicadas: revísalas",
               "\n".join(published) + "\nhttps://dunlag.github.io/Obras-helen/#obras")
    if errors:
        notify("Obras: hay errores", "\n".join(errors))
    if not published and not errors:
        print("Nada nuevo.")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
