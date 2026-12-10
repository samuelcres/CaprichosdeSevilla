#!/usr/bin/env python3
"""Integra los paquetes de audioguías de Rocío en la app.

Uso:
  python3 -I scripts/audioguias/build.py RUTA_PAQUETE [RUTA_PAQUETE ...]

Cada RUTA_PAQUETE es la carpeta descomprimida de un ZIP de idioma
(contiene manifest.json, los MP3 y guiones/). Puede llamarse varias veces:
los idiomas ya integrados se conservan.

Qué hace:
  - Comprueba cada MP3 contra manifest.json y contra el inventario
    (scripts/audioguias/inventario.csv): id, idioma, nombre, SHA-256 y duración real (ffprobe).
  - Publica los MP3 en client/public/audio/audioguias/ (una sola biblioteca compartida),
    recodificados a MP3 mono 64 kb/s como el resto de la biblioteca (voz: mismo resultado y la mitad de peso).
    El SHA-256 del catálogo es el del original entregado.
  - Publica cada guion (capítulos + fuentes) como JSON en client/public/audio/audioguias/guiones/.
  - Regenera client/src/lib/audioguias.generated.json con el catálogo que usa la app.
"""
import csv, hashlib, json, os, shutil, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PUBLIC = os.path.join(ROOT, 'client', 'public', 'audio', 'audioguias')
SCRIPTS_OUT = os.path.join(PUBLIC, 'guiones')
CATALOG = os.path.join(ROOT, 'client', 'src', 'lib', 'audioguias.generated.json')
INVENTORY = os.path.join(ROOT, 'scripts', 'audioguias', 'inventario.csv')
LANGS = ['es', 'en', 'fr', 'de', 'it', 'zh', 'pl', 'pt']
IDS = ['%02d' % i for i in range(1, 15)]


def sha256(path):
    h = hashlib.sha256()
    with open(path, 'rb') as f:
        for chunk in iter(lambda: f.read(1 << 20), b''):
            h.update(chunk)
    return h.hexdigest()


def probe_seconds(path):
    out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                          '-of', 'default=nw=1:nk=1', path], capture_output=True, text=True, check=True)
    return float(out.stdout.strip())


def fail(msg):
    print('ERROR:', msg)
    sys.exit(1)


def main(packs):
    inventory = {}
    with open(INVENTORY, newline='', encoding='utf-8-sig') as f:
        for row in csv.DictReader(f):
            inventory[(row['id'], row['language'])] = row
    if len(inventory) != 14 * len(LANGS):
        fail(f'el inventario debería tener {14 * len(LANGS)} filas y tiene {len(inventory)}')

    catalog = {'guides': {}}
    if os.path.exists(CATALOG):
        with open(CATALOG, encoding='utf-8') as f:
            catalog = json.load(f)

    os.makedirs(SCRIPTS_OUT, exist_ok=True)

    for pack in packs:
        with open(os.path.join(pack, 'manifest.json'), encoding='utf-8') as f:
            manifest = json.load(f)
        lang = manifest['language']
        if lang not in LANGS:
            fail(f'{pack}: idioma desconocido {lang}')
        ids_seen = set()
        for g in manifest['guides']:
            gid, slug = g['id'], g['slug']
            expected = f'{lang}-{gid}-{slug}.mp3'
            if g['language'] != lang or g['filename'] != expected:
                fail(f'{pack}: {g["filename"]} no sigue el patrón o el idioma ({expected})')
            inv = inventory.get((gid, lang))
            if not inv or inv['filename'] != expected or inv['sha256'] != g['sha256']:
                fail(f'{expected}: no coincide con el inventario')
            src = os.path.join(pack, expected)
            if sha256(src) != g['sha256']:
                fail(f'{expected}: el SHA-256 del archivo no coincide con el manifest')
            real = probe_seconds(src)
            if abs(real - g['duration_seconds']) > 1.5:
                fail(f'{expected}: duración real {real:.1f}s ≠ manifest {g["duration_seconds"]}s')

            # Audio: MP3 mono 64 kb/s (igual que el resto de la biblioteca). Si ya está publicado, no se toca.
            dst = os.path.join(PUBLIC, expected)
            if not os.path.exists(dst):
                tmp = dst + '.tmp.mp3'
                subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-map_metadata', '-1', '-ac', '1',
                                '-ar', '44100', '-b:a', '64k', tmp], check=True)
                if abs(probe_seconds(tmp) - real) > 1.5:
                    os.remove(tmp)
                    fail(f'{expected}: la versión recodificada no dura lo mismo que el original')
                os.replace(tmp, dst)

            # Guion para «Leer la guía». Si el paquete aún no trae guiones/, el audio se publica igual
            # (se avisa) y basta con volver a ejecutar el script cuando lleguen.
            script_src = os.path.join(pack, 'guiones', expected.replace('.mp3', '.json'))
            script_dst = os.path.join(SCRIPTS_OUT, expected.replace('.mp3', '.json'))
            if os.path.exists(script_src):
                with open(script_src, encoding='utf-8') as f:
                    script = json.load(f)
                if script['id'] != gid or script['language'] != lang:
                    fail(f'{expected}: el guion no corresponde')
                used = {i for ch in script['chapters'] for i in ch.get('source_ids', [])}
                with open(script_dst, 'w', encoding='utf-8') as f:
                    json.dump({
                        'title': script['title'],
                        'chapters': [{'title': c['title'], 'paragraphs': c['paragraphs']} for c in script['chapters']],
                        'sources': [s for s in script['sources'] if s['id'] in used] or script['sources'],
                    }, f, ensure_ascii=False, separators=(',', ':'))
            elif not os.path.exists(script_dst):
                print(f'AVISO: {expected} sin guion; «Leer la guía» no funcionará hasta añadirlo')

            entry = catalog['guides'].setdefault(gid, {'id': gid, 'slug': slug, 'audio': {}})
            if entry['slug'] != slug:
                fail(f'{expected}: slug distinto al de otros idiomas ({entry["slug"]})')
            entry['audio'][lang] = {
                'title': g['title'],
                'file': expected,
                'duration': round(real, 1),
                'chapters': [{'title': c['title'], 'start': round(c['start_seconds'], 2)} for c in g['chapters']],
                'sha256': g['sha256'],
            }
            ids_seen.add(gid)
        if ids_seen != set(IDS):
            fail(f'{pack}: faltan guías {sorted(set(IDS) - ids_seen)}')
        print(f'{lang}: 14 guías verificadas')

    catalog['guides'] = {k: catalog['guides'][k] for k in sorted(catalog['guides'])}
    for gid, g in catalog['guides'].items():
        # Títulos oficiales de todas las versiones (del inventario), aunque falte algún MP3
        g['titles'] = {l: inventory[(gid, l)]['title'] for l in LANGS}
        g['audio'] = {l: g['audio'][l] for l in LANGS if l in g['audio']}
    with open(CATALOG, 'w', encoding='utf-8') as f:
        json.dump(catalog, f, ensure_ascii=False, indent=1)
        f.write('\n')

    total = sum(len(g['audio']) for g in catalog['guides'].values())
    langs = sorted({l for g in catalog['guides'].values() for l in g['audio']}, key=LANGS.index)
    print(f'Catálogo: {len(catalog["guides"])} guías, {total} audios ({", ".join(langs)})')


if __name__ == '__main__':
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(2)
    main(sys.argv[1:])
