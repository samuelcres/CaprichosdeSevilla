"""Calcula las rutas a pie de «Moverse por Sevilla» por calles reales.

Lee client/src/lib/walkRoutes.json (paradas y orden) y escribe
client/src/lib/walkRoutes.generated.json: metros de cada tramo y trazado.
Calles: Overture Maps (datos de OpenStreetMap, ODbL), descargadas de su bucket público.

  pip install pyarrow shapely networkx
  python scripts/rutas/build.py [calles.parquet]
"""
import json, math, os, sys
from pathlib import Path
import networkx as nx
import pyarrow.compute as pc
import pyarrow.parquet as pq
import shapely

RELEASE = '2026-12-16.0'
LIB = Path(__file__).resolve().parents[2] / 'client/src/lib'
CACHE = Path(sys.argv[1] if len(sys.argv) > 1 else '/tmp/calles-sevilla.parquet')
KX, KY = 111320 * math.cos(math.radians(37.39)), 110990  # grados → metros


def download():
    import pyarrow.dataset as ds, pyarrow.fs as fs
    s3 = fs.S3FileSystem(anonymous=True, region='us-west-2', proxy_options=os.environ.get('HTTPS_PROXY'),
                         tls_ca_file_path=os.environ.get('SSL_CERT_FILE'))
    d = ds.dataset(f'overturemaps-us-west-2/release/{RELEASE}/theme=transportation/type=segment', filesystem=s3, format='parquet')
    b = lambda k: pc.field('bbox', k)
    t = d.to_table(filter=(b('xmin') < -5.978) & (b('xmax') > -6.012) & (b('ymin') < 37.408) & (b('ymax') > 37.370),
                   columns=['id', 'geometry', 'subtype', 'class', 'names', 'connectors', 'access_restrictions'])
    pq.write_table(t, CACHE)


def walkable(r):
    if r['subtype'] != 'road' or r['class'] in ('motorway', 'trunk'):
        return False
    foot = None
    for a in r['access_restrictions'] or []:
        w = a['when'] or {}
        mode, who = w.get('mode') or [], (w.get('recognized') or []) + (w.get('using') or [])
        if w.get('heading') or w.get('during') or w.get('vehicle'):
            continue
        if 'as_private' in who or 'as_customer' in who:
            return False
        if 'foot' in mode:
            foot = a['access_type'] != 'denied'
        elif not mode and a['access_type'] == 'denied' and foot is None:
            foot = False
    return foot is not False


# Se prefieren calles tranquilas a carriles bici y avenidas.
COST = {'cycleway': 1.5, 'primary': 1.3, 'secondary': 1.2, 'service': 1.2, 'steps': 1.2, 'unknown': 1.3}


def graph(rows):
    g = nx.Graph()
    for r in rows:
        if not walkable(r):
            continue
        line = shapely.from_wkb(r['geometry'])
        pts = [(x * KX, y * KY) for x, y in line.coords]
        at = [0.0]
        for a, b in zip(pts, pts[1:]):
            at.append(at[-1] + math.dist(a, b))
        total = at[-1]
        k = COST.get(r['class'], 1.0)
        cs = sorted(r['connectors'], key=lambda c: c['at'])
        nodes = [(c['at'] * total, c['connector_id']) for c in cs]
        nodes += [(d, f"{r['id']}:{i}") for i, d in enumerate(at) if all(abs(d - n[0]) > 0.5 for n in nodes)]
        nodes.sort()
        m = shapely.LineString(pts)
        for d, n in nodes:
            p = m.interpolate(d)
            g.add_node(n, xy=(p.x, p.y))
        for (d1, n1), (d2, n2) in zip(nodes, nodes[1:]):
            if n1 != n2 and (not g.has_edge(n1, n2) or g[n1][n2]['m'] > d2 - d1):
                g.add_edge(n1, n2, m=d2 - d1, c=(d2 - d1) * k)
    return g.subgraph(max(nx.connected_components(g), key=len))


def encode(points):
    """Formato «encoded polyline» de Google, precisión 5."""
    out, prev = [], [0, 0]
    for p in points:
        for i in (0, 1):
            v = round(p[i] * 1e5)
            d, prev[i] = v - prev[i], v
            d = ~(d << 1) if d < 0 else d << 1
            while d >= 0x20:
                out.append(chr((0x20 | (d & 0x1F)) + 63)); d >>= 5
            out.append(chr(d + 63))
    return ''.join(out)


def main():
    if not CACHE.exists():
        download()
    g = graph(pq.read_table(CACHE).to_pylist())
    src = json.loads((LIB / 'walkRoutes.json').read_text())

    def snap(ll):
        x, y = ll[1] * KX, ll[0] * KY
        n = min(g.nodes, key=lambda k: math.dist(g.nodes[k]['xy'], (x, y)))
        return n, math.dist(g.nodes[n]['xy'], (x, y))

    node = {}
    for k, ll in {**src['places'], **src['homes']}.items():
        node[k], off = snap(ll)
        if off > 40:
            print(f'AVISO: {k} queda a {off:.0f} m de la calle más cercana')
    out = {}
    for r in src['routes']:
        out[r['id']] = {}
        for apt, stops in r['stops'].items():
            seq = [apt] + [s[0] for s in stops] + [apt]
            legs, path = [], []
            for a, b in zip(seq, seq[1:]):
                p = nx.shortest_path(g, node[a], node[b], weight='c')
                legs.append(round(sum(g[u][v]['m'] for u, v in zip(p, p[1:]))))
                path += p if not path else p[1:]
            line = shapely.LineString([g.nodes[n]['xy'] for n in path]).simplify(3)
            out[r['id']][apt] = {'legs': legs, 'line': encode([(y / KY, x / KX) for x, y in line.coords])}
            print(f"{r['id']:16}{apt:8} {sum(legs):5} m  {round(sum(legs) / 75):3} min a pie + {sum(s[1] for s in stops)} min  {legs}")
    (LIB / 'walkRoutes.generated.json').write_text(json.dumps(out, indent=1) + '\n')


if __name__ == '__main__':
    main()
