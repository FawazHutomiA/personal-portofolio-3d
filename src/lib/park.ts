// Isometric theme-park scene builder.
// Everything is drawn in a 1400×900 SVG frame using a simple isometric projection.

export type Shape =
  | { kind: 'poly'; pts: string; fill: string; cls?: string; d?: string }
  | { kind: 'circ'; cx: number; cy: number; r: number; fill: string; cls?: string; d?: string };

export type Scene = {
  L0: Shape[];
  L2: Shape[];
  L3: Shape[];
  track: string;
  spokes: { x: number; y: number }[];
  gondolas: { x: number; y: number; c: string }[];
  bulbs: { x: number; y: number; d: string }[];
  dots: { x: number; y: number }[];
  hub: { x: number; y: number };
  signTransform: string;
};

type Pt = [number, number];
type Pal = [string, string, string];

const P = (x: number, y: number, z: number): Pt => [640 + (x - y) * 20, 200 + (x + y) * 10 - z * 12];
const fmt = (a: Pt[]) => a.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
const r1 = (n: number) => Math.round(n * 10) / 10;

export function buildPark(night: boolean, acc: string): Scene {
  const K = {
    grass: (night ? ['#4F8F78', '#3F7A64', '#326553'] : ['#A8E6B8', '#8FD3A3', '#76BD8C']) as Pal,
    cliff: (night ? ['#4F8F78', '#7A4F7E', '#5B3A61'] : ['#A8E6B8', '#F2B8A2', '#D9927C']) as Pal,
    path: night ? '#C9B8E8' : '#FFF4DC',
    wall: ['#FFFFFF', '#F3ECF8', '#D9CDE6'] as Pal,
    yel: ['#FFD866', '#FFC93C', '#E0A91F'] as Pal,
    teal: ['#7FE0D6', '#2EC4B6', '#1E9C90'] as Pal,
    vio: ['#A995FF', '#7B5CFF', '#5C40D6'] as Pal,
    dark: ['#3A2B4E', '#2A1B3D', '#1E1230'] as Pal,
    trunk: '#9A6B4B',
    support: night ? '#B9A9D9' : '#FFFFFF',
    lamp: '#FFE48A',
    win: night ? '#FFE48A' : '#BDE8F5',
  };

  const poly = (pts: Pt[], fill: string, cls?: string, d?: string): Shape => ({ kind: 'poly', pts: fmt(pts), fill, cls, d });
  const circ = (c: Pt, r: number, fill: string, cls?: string, d?: string): Shape => ({ kind: 'circ', cx: r1(c[0]), cy: r1(c[1]), r, fill, cls, d });
  const box = (S: Shape[], x: number, y: number, z: number, w: number, d: number, h: number, c: Pal, cls?: string) => {
    const t = z + h;
    S.push(poly([P(x, y, t), P(x + w, y, t), P(x + w, y + d, t), P(x, y + d, t)], c[0], cls));
    S.push(poly([P(x + w, y, t), P(x + w, y + d, t), P(x + w, y + d, z), P(x + w, y, z)], c[2], cls));
    S.push(poly([P(x, y + d, t), P(x + w, y + d, t), P(x + w, y + d, z), P(x, y + d, z)], c[1], cls));
  };
  const roof = (S: Shape[], x: number, y: number, z: number, w: number, d: number, r: number, c: Pal) => {
    const a = P(x + w / 2, y + d / 2, z + r);
    S.push(poly([P(x, y, z), P(x + w, y, z), a], c[0]));
    S.push(poly([P(x, y, z), P(x, y + d, z), a], c[0]));
    S.push(poly([P(x + w, y, z), P(x + w, y + d, z), a], c[2]));
    S.push(poly([P(x, y + d, z), P(x + w, y + d, z), a], c[1]));
  };
  const wL = (S: Shape[], x0: number, x1: number, y: number, z0: number, z1: number, fill: string, cls?: string, d?: string) =>
    S.push(poly([P(x0, y, z1), P(x1, y, z1), P(x1, y, z0), P(x0, y, z0)], fill, cls, d));
  const wR = (S: Shape[], x: number, y0: number, y1: number, z0: number, z1: number, fill: string, cls?: string, d?: string) =>
    S.push(poly([P(x, y0, z1), P(x, y1, z1), P(x, y1, z0), P(x, y0, z0)], fill, cls, d));
  const pole = (S: Shape[], a: Pt, b: Pt, w: number, fill: string) =>
    S.push(poly([[a[0] - w, a[1]], [a[0] + w, a[1]], [b[0] + w, b[1]], [b[0] - w, b[1]]], fill));
  const tree = (S: Shape[], x: number, y: number, col: string, s = 1) => {
    box(S, x - 0.12, y - 0.12, 0, 0.24, 0.24, 1 * s, [K.trunk, K.trunk, '#7A5136']);
    const c = P(x, y, 1.9 * s);
    S.push(circ(c, 14 * s, col));
    S.push(circ([c[0] - 4 * s, c[1] - 5 * s], 5 * s, '#FFFFFF66'));
  };
  let ti = 0;
  const td = () => '-' + ((ti++ * 0.37) % 1.8).toFixed(2) + 's';
  const lamp = (S: Shape[], x: number, y: number) => {
    box(S, x - 0.08, y - 0.08, 0, 0.16, 0.16, 2.6, K.dark);
    const c = P(x, y, 2.9);
    if (night) S.push(circ(c, 14, '#FFE48A33'));
    S.push(circ(c, 5, K.lamp, 'tw', td()));
  };

  // Layer 0: ground, paths, back trees, ferris wheel legs
  const L0: Shape[] = [];
  box(L0, 0, 0, -3, 30, 24, 3, K.cliff);
  box(L0, 0.4, 0.4, 0, 29.2, 23.2, 0.01, K.grass);
  const flat = (x0: number, y0: number, x1: number, y1: number) =>
    L0.push(poly([P(x0, y0, 0.02), P(x1, y0, 0.02), P(x1, y1, 0.02), P(x0, y1, 0.02)], K.path));
  flat(2, 10.2, 28, 11.8); flat(2, 19.8, 28, 21.4); flat(10.2, 2, 11.8, 23.6); flat(23.2, 11.8, 24.8, 19.8); flat(5.2, 7.5, 6.8, 10.2);
  ([[2, 2, '#FFB3C7'], [3.8, 1.6, '#A8E6B8'], [9, 2.4, '#C9B8FF'], [12.8, 1.8, '#FFB3C7'], [1.8, 6, '#C9B8FF']] as [number, number, string][])
    .forEach((t) => tree(L0, t[0], t[1], t[2], 0.9));
  const hub = P(6, 6, 8);
  box(L0, 4.6, 5.4, 0, 2.8, 1.2, 0.5, K.wall);
  pole(L0, P(4.9, 6, 0.5), hub, 3, K.dark[1]);
  pole(L0, P(7.1, 6, 0.5), hub, 3, K.dark[1]);

  // Layer 2: roller coaster supports, station, trees
  const L2: Shape[] = [];
  const knots = [[15, 2.2], [16.5, 6], [18, 9], [19.5, 5], [21, 3.2], [22.5, 7.2], [24, 4], [25.5, 6.4], [27, 2.4]];
  const pts: [number, number, number][] = [];
  for (let i = 0; i < knots.length - 1; i++)
    for (let k = 0; k < 8; k++) {
      const t = k / 8, e = (1 - Math.cos(t * Math.PI)) / 2;
      pts.push([knots[i][0] + (knots[i + 1][0] - knots[i][0]) * t, 3, knots[i][1] + (knots[i + 1][1] - knots[i][1]) * e]);
    }
  for (let k = 0; k <= 12; k++) { const a = (k / 12) * Math.PI; pts.push([27 + 2.5 * Math.sin(a), 5.5 - 2.5 * Math.cos(a), 2.4 - 0.9 * (k / 12)]); }
  for (let k = 1; k <= 24; k++) { const x = 27 - (12 * k) / 24; pts.push([x, 8, 1.5 + 0.5 * Math.sin((k / 24) * Math.PI * 2)]); }
  for (let k = 1; k < 12; k++) { const a = (k / 12) * Math.PI; pts.push([15 - 2.5 * Math.sin(a), 5.5 + 2.5 * Math.cos(a), 1.5 + 0.7 * (k / 12)]); }
  pts.forEach((p, i) => { if (i % 3 === 0 && p[2] > 0.6) pole(L2, P(p[0], p[1], 0), P(p[0], p[1], p[2]), 1.3, K.support); });
  const track = 'M' + pts.map((p) => { const s = P(p[0], p[1], p[2]); return s[0].toFixed(1) + ' ' + s[1].toFixed(1); }).join(' L') + ' Z';
  box(L2, 13.2, 6.6, 0, 2.4, 2, 1.6, K.wall);
  roof(L2, 13, 6.4, 1.6, 2.8, 2.4, 1, K.yel);
  ([[28, 13, '#FFB3C7'], [27.6, 10, '#C9B8FF'], [21, 9.8, '#A8E6B8']] as [number, number, string][]).forEach((t) => tree(L2, t[0], t[1], t[2]));

  // Layer 3: depth-sorted foreground items
  const L3: Shape[] = [];
  const items: [number, (S: Shape[]) => void][] = [];
  // Circus tent (projects)
  items.push([30, (S) => {
    box(S, 12, 12, 0, 6, 6, 2.2, K.wall);
    for (let i = 0; i < 6; i++) {
      wL(S, 12 + i, 13 + i, 18, 0, 2.2, i % 2 ? '#FFFFFF' : acc);
      wR(S, 18, 12 + i, 13 + i, 0, 2.2, i % 2 ? '#F3ECF8' : '#C93A6C');
    }
    S.push(poly([P(14.3, 18, 0), P(15.7, 18, 0), P(15, 18, 1.9)], '#2A1B3D'));
    const A = P(15, 15, 7.4);
    S.push(poly([P(12, 12, 2.2), P(18, 12, 2.2), A], '#FFD1DF'));
    S.push(poly([P(12, 12, 2.2), P(12, 18, 2.2), A], '#FFD1DF'));
    for (let i = 0; i < 6; i++) {
      S.push(poly([P(12 + i, 18, 2.2), P(13 + i, 18, 2.2), A], i % 2 ? '#FFFFFF' : acc));
      S.push(poly([P(18, 12 + i, 2.2), P(18, 13 + i, 2.2), A], i % 2 ? '#E9DDF3' : '#C93A6C'));
    }
    for (let i = 0; i <= 12; i++) {
      S.push(circ(P(12 + i * 0.5, 18, 2.2), 5.5, i % 2 ? '#FFC93C' : '#FFFFFF'));
      S.push(circ(P(18, 12 + i * 0.5, 2.2), 5.5, i % 2 ? '#FFC93C' : '#FFFFFF'));
    }
    [[12, 18], [18, 18], [18, 12]].forEach((c) => {
      for (let k = 1; k < 7; k++) {
        const t = k / 7, p0 = P(c[0], c[1], 2.2);
        S.push(circ([p0[0] + (A[0] - p0[0]) * t, p0[1] + (A[1] - p0[1]) * t], 2.4, K.lamp, 'tw', td()));
      }
    });
    box(S, 14.95, 14.95, 7.2, 0.1, 0.1, 1.6, K.dark);
    const fp = P(15, 15, 8.8);
    S.push(poly([fp, [fp[0] + 24, fp[1] + 5], [fp[0], fp[1] + 11]], '#FFC93C', 'flag'));
  }]);
  // Ticket booth (contact)
  items.push([22, (S) => {
    box(S, 3, 17.6, 0, 2.4, 2, 2.2, K.wall);
    wL(S, 3.4, 4.9, 19.6, 0.9, 1.9, K.win);
    wL(S, 3.3, 5.1, 19.6, 0.8, 0.9, K.dark[1]);
    box(S, 2.8, 17.4, 2.2, 2.8, 2.4, 0.35, K.teal);
    roof(S, 2.8, 17.4, 2.55, 2.8, 2.4, 0.9, K.teal);
    box(S, 3.6, 19.5, 2.2, 1.2, 0.12, 0.7, K.yel);
  }]);
  // Entrance gate
  items.push([29, (S) => {
    box(S, 5, 22.6, 0, 0.8, 0.8, 4.2, K.vio);
    box(S, 10.1, 22.6, 0, 0.8, 0.8, 4.2, K.vio);
    box(S, 4.8, 22.5, 4.2, 6.3, 1.1, 1, [acc, acc, '#C93A6C']);
    S.push(circ(P(5.4, 23, 5.6), 5, K.lamp, 'tw', td()));
    S.push(circ(P(10.5, 23, 5.6), 5, K.lamp, 'tw', td()));
  }]);
  // Drop tower (social)
  items.push([42, (S) => {
    box(S, 24.2, 16.2, 0, 1.6, 1.6, 0.5, K.dark);
    box(S, 24.6, 16.6, 0.5, 0.8, 0.8, 14.5, K.wall);
    for (let z = 1.5; z < 14; z += 1.6) {
      wL(S, 24.6, 25.4, 17.4, z, z + 0.4, acc, 'tw', td());
      wR(S, 25.4, 16.6, 17.4, z, z + 0.4, '#C93A6C', 'tw', td());
    }
    box(S, 24, 16, 9.5, 2, 2, 0.7, K.yel, 'ff');
    box(S, 24.4, 16.4, 15, 1.2, 1.2, 0.6, K.vio);
    S.push(circ(P(25, 17, 16), 6, '#FF3B3B', 'tw'));
  }]);
  ([[2.5, 13, '#C9B8FF'], [1.6, 16, '#FFB3C7'], [8.4, 14, '#A8E6B8'], [13.4, 22.6, '#FFB3C7'], [20, 23, '#C9B8FF'], [27.8, 22.2, '#A8E6B8'], [27.4, 16.2, '#FFB3C7'], [20.6, 13, '#A8E6B8'], [7.6, 3.4, '#FFB3C7']] as [number, number, string][])
    .forEach((t) => items.push([t[0] + t[1], (S) => tree(S, t[0], t[1], t[2])]));
  [[9.4, 9.4], [12.6, 22.2], [22.4, 12.6], [19.5, 22.2], [3, 12.6]].forEach((t) => items.push([t[0] + t[1], (S) => lamp(S, t[0], t[1])]));
  items.sort((a, b) => a[0] - b[0]).forEach((it) => it[1](L3));

  // Ferris wheel parts (drawn around the hub)
  const cols = ['#FFC93C', '#2EC4B6', acc, '#7B5CFF'];
  const spokes = Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return { x: r1(84 * Math.cos(a)), y: r1(84 * Math.sin(a)) }; });
  const gondolas = Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return { x: r1(84 * Math.cos(a) - 9), y: r1(84 * Math.sin(a) - 7), c: cols[i % 4] }; });
  const bulbs = Array.from({ length: 24 }, (_, i) => { const a = ((i + 0.5) / 24) * Math.PI * 2; return { x: r1(74 * Math.cos(a)), y: r1(74 * Math.sin(a)), d: (-(i % 6) * 0.3).toFixed(1) + 's' }; });
  const dots = Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return { x: r1(34 * Math.cos(a)), y: r1(34 * Math.sin(a)) }; });
  const sp = P(7.85, 23.6, 4.55);

  return {
    L0, L2, L3, track, spokes, gondolas, bulbs, dots,
    hub: { x: r1(hub[0]), y: r1(hub[1]) },
    signTransform: `matrix(1 0.5 0 1 ${sp[0].toFixed(1)} ${sp[1].toFixed(1)})`,
  };
}
