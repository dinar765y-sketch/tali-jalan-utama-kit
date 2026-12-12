// Uji tata letak TANPA three: tiap tokoh (radius 0.3 m) tidak menembus benda padat, antar-tokoh >= 0.6 m, tali tidak menembus trem.
// Jalankan: npx tsx src/videos/02_tali_jalan_utama/check_layout.ts
import {tracks, ropeSegments, ROPE, TRAM} from './layout';
import {LOGIC_SOLIDS} from './solids';
const SHOTS = ['hook', 'ikat', 'tawa', 'denda', 'potong', 'badai', 'trem', 'tali', 'ikuti', 'alasan', 'walikota', 'akhir'];
const R = 0.3; let bad = 0;
for (const s of SHOTS) {
  for (let i = 0; i <= 50; i++) {
    const t = i / 50, tr = tracks(s, t), names = Object.keys(tr);
    for (const w of names) {
      const [x, , z] = tr[w];
      for (const b of LOGIC_SOLIDS) {
        if (b[2] < 1.8 && b[3] > 0 && x > b[0] - R && x < b[1] + R && z > b[4] - R && z < b[5] + R) { bad++; if (bad < 25) console.log(`[GAGAL] ${s} t=${t.toFixed(2)} ${w} (${x.toFixed(2)},${z.toFixed(2)}) menembus ${b[6]}`); }
      }
    }
    for (let a = 0; a < names.length; a++) for (let c = a + 1; c < names.length; c++) {
      const A = tr[names[a]], B = tr[names[c]], d = Math.hypot(A[0] - B[0], A[2] - B[2]);
      if (d < 0.6) { bad++; if (bad < 25) console.log(`[GAGAL] ${s} t=${t.toFixed(2)} ${names[a]}-${names[c]} terlalu dekat (${d.toFixed(2)} m)`); }
    }
  }
}
// tali vs trem
for (const [a, b] of ropeSegments(1, -1)) {
  for (let u = 0; u <= 1; u += 0.05) { const x = a[0] + (b[0] - a[0]) * u, z = a[2] + (b[2] - a[2]) * u; if (x > TRAM[0] - 4.5 && x < TRAM[0] + 4.5 && z > TRAM[2] - 1.27 && z < TRAM[2] + 1.27) { bad++; console.log('[GAGAL] tali menembus trem', x.toFixed(2), z.toFixed(2)); } }
}
console.log(`titik tali: ${ROPE.length}; ${bad === 0 ? 'SEMUA LOLOS' : bad + ' pelanggaran'}`);
if (bad) throw new Error('tata letak bermasalah');
