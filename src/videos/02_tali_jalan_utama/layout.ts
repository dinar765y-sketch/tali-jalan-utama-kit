// Tata letak cerita "Tali di Jalan Utama": DATA MURNI (tanpa three/React) supaya bisa diuji dengan tsx
// terhadap solids kota (check_layout.ts) dan dipakai stage.ts / set.tsx.
// Penampang jalan (z): fasad dekat 4.12 | trotoar 4.25-8.3 | parkir 8.3-10.6 | lajur 11.7 / 14.4 | trotoar jauh 18.3-22
export type V3 = [number, number, number];
export const ROPE_Y = 0.8;   // v2-restage (T0): setinggi dada/tangan saat pull, tidak pernah melintasi wajah
/** jalur tali dari pintu apotek (R0) ke tiang lampu, lalu ke halte trem (R5) */
export const ROPE: V3[] = [[16.9, ROPE_Y, 4.9], [15.75, ROPE_Y, 7.75], [24.75, ROPE_Y, 7.75], [33.75, ROPE_Y, 7.75], [36.8, ROPE_Y, 7.75], [36.8, ROPE_Y, 11.7]];
export const TRAM: V3 = [38.0, 0, 13.05];        // trem mogok di rel tengah jalan (panjang 9 m: x 33.5..42.5)
export const RAIL_Z = 13.05;
export const HITCH: V3 = [36.8, 0, 7.75];        // tiang pengait tali di tepi parkir
const SEG = ROPE.slice(1).map((p, i) => Math.hypot(p[0] - ROPE[i][0], p[2] - ROPE[i][2]));
export const ROPE_LEN = SEG.reduce((a, b) => a + b, 0);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const ease = (t: number) => { t = cl(t); return t * t * (3 - 2 * t); };

/** segmen tali yang tampak: len = 0..1 dari panjang total (dari pintu apotek), cut = indeks segmen yang diputus (-1 = tak ada) */
export function ropeSegments(len: number, cut: number): [V3, V3][] {
  const out: [V3, V3][] = []; let rest = cl(len) * ROPE_LEN;
  for (let i = 0; i < SEG.length && rest > 0.001; i++) {
    const a = ROPE[i], b = ROPE[i + 1], u = Math.min(1, rest / SEG[i]);
    const e: V3 = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
    if (i !== cut) out.push([a, e]);
    rest -= SEG[i];
  }
  return out;
}

/** titik pada tali pada jarak m (meter) dari ujung TRAM menuju pintu apotek, plus arah gerak (dx,dz) */
export function fromTram(m: number): {p: V3; d: [number, number]} {
  let rest = Math.max(0, m);
  for (let i = SEG.length - 1; i >= 0; i--) {
    const a = ROPE[i + 1], b = ROPE[i], L = SEG[i];
    if (rest <= L || i === 0) { const u = Math.min(1, rest / L); return {p: [a[0] + (b[0] - a[0]) * u, 0, a[2] + (b[2] - a[2]) * u], d: [(b[0] - a[0]) / L, (b[2] - a[2]) / L]}; }
    rest -= L;
  }
  return {p: [ROPE[0][0], 0, ROPE[0][2]], d: [0, -1]};
}
/** posisi pejalan di samping tali (off m di sisi kanan arah jalan — per pejalan, supaya barisan tidak menumpuk dari kamera sepanjang jalan), arah dihaluskan di tikungan */
export function walkerAt(m: number, off = 0.8): V3 {
  const a = fromTram(m - 0.8).d, b = fromTram(m + 0.8).d, p = fromTram(m).p;
  let dx = a[0] + b[0], dz = a[1] + b[1]; const n = Math.hypot(dx, dz) || 1; dx /= n; dz /= n;
  return [p[0] + -dz * off, 0, p[2] + dx * off];
}

const WALKERS = ['paperboy', 'grandma', 'youngman', 'teacher'];
/** posisi semua tokoh pada shot `shot`, kemajuan t = 0..1 */
export function tracks(shot: string, t: number): Record<string, V3> {
  t = cl(t);
  switch (shot) {
    case 'hook': return {rancher: [16.8, 0, 7.1], man: [20.0, 0, 5.6], woman: [21.3, 0, 5.7]};   // v2: rancher 0,65 m di depan garis tali (z 7,75) + 0,73 m dari segmen diagonal pintu
    case 'ikat': return {rancher: [16.8 + 10.0 * ease(t), 0, 6.9], nurse: [17.9, 0, 5.4]};   // v2: jalan 10 m saja — lebih jauh rancher masuk bidang samping kamera K3 (FGBLOCK)
    case 'tawa': return {rancher: [24.4, 0, 6.9], man: [21.5, 0, 6.1], woman: [22.7, 0, 6.2], shopper2: [20.3, 0, 5.5], shopper: [23.6, 0, 5.4]};
    case 'denda': return {cop: [22.6, 0, 6.4], banker: [24.2, 0, 6.3], rancher: [26.0, 0, 6.9]};
    case 'potong': return {cop: [21.8, 0, 7.05], rancher: [23.3, 0, 7.1]};   // v2: rapat 1,5 m — kamera MS tidak lagi nyangkut mobil jauh (gates CAMIN/OCCL)
    case 'badai': return {rancher: [17.4, 0, 5.4], nurse: [16.7, 0, 5.4]};   // v2: nurse geser +0,4 m (masuk penuh, tidak kepotong tepi)
    case 'trem': return {grandma: [36.2, 0, 10.2], youngman: [37.4, 0, 10.8], teacher: [38.6, 0, 11.4]};   // v2: rapat + zig-zag z 0,6 m (kamera FS dari timur, az 90 — wajah tidak saling menutup)
    case 'tali': return {paperboy: [36.5, 0, 11.05], grandma: [35.0, 0, 11.1], youngman: [38.4, 0, 11.0]};   // v2: paperboy 0,65 m di depan ujung tali (z 11,7)
    case 'ikuti': { const lead = 11.0 + (20.0 - 11.0) * ease(t), o: Record<string, V3> = {nurse: [17.9, 0, 5.4]};   // v2: mulai 11 m dari trem (garis pandang K1 tidak menabrak tiang lampu x 33,75) + berhenti 4 m dari pintu (tidak menutup K3); offset lateral per pejalan (barisan tidak menumpuk dari barat)
      const OFFS = [0.8, 1.4, 0.45, 1.0];   // youngman 0,45 (bukan 0,1 — 0,1 menembus tiang lampu x 24,75); guru 1,0 (dari barat, z-nya harus beda ≥0,5 m dari youngman)
      WALKERS.forEach((w, i) => { o[w] = walkerAt(Math.max(0.9, lead - 1.1 * i), OFFS[i]); }); return o; }
    case 'alasan': return {grandma: [30.5, 0, 7.1], paperboy: [29.5, 0, 7.1]};
    case 'walikota': return {banker: [28.6, 0, 7.1], rancher: [27.1, 0, 7.1]};
    case 'akhir': return {banker: [25.6, 0, 7.1], rancher: [27.2, 0, 7.1], paperboy: [23.9, 0, 6.4], grandma: [22.7, 0, 6.3], man: [21.4, 0, 5.8], nurse: [17.9, 0, 5.4]};
  }
  return {};
}

/** efek per shot: salju, salju di tanah, kabut putih, panjang tali, segmen putus, jam jalan, salju di atap trem (-1 = tram tak tampak) */
export function fx(shot: string, t: number) {
  t = cl(t);
  let snow = 0, ground = 0.3, fog = 0, rope = 1, cut = -1, hours = 14.4, tram = -1;
  switch (shot) {
    case 'hook': rope = 0.14 + 0.04 * t; break;
    case 'ikat': { const x = 16.8 + 10.0 * ease(t) + 0.6; rope = cl((3.07 + (x - 15.75)) / ROPE_LEN); break; }
    case 'potong': { snow = 0.1; const ph = (t * 3) % 1; cut = ph > 0.10 && ph < 0.40 ? 1 : -1; break; }
    case 'badai': snow = ease(t); ground = 0.3 + 0.55 * ease(t); fog = ease(t); hours = 19.2; tram = t > 0.35 ? 0.4 : -1; break;
    case 'trem': case 'tali': case 'ikuti': case 'alasan': case 'walikota': snow = 1; ground = 0.85; fog = 1; hours = 19.2; tram = 0.85; break;
    case 'akhir': snow = 0.25 * (1 - ease(t * 1.5)) + 0.0; ground = 0.85; fog = 1 - ease(t * 1.6); hours = 7.3; tram = 0.9; break;
  }
  return {snow, ground, fog, rope, cut, hours, tram};
}
