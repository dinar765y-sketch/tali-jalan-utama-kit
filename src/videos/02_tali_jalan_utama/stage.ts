// STAGING "Tali di Jalan Utama": siapa/apa di mana pada tiap frame. Posisi dari layout.ts (sudah diuji terhadap solids kota).
import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {Who} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {SHOT_START} from './timeline';
import {tracks, fx} from './layout';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

const NAMES = Object.keys(SHOT_START);
const lenOf = (name: string) => { const i = NAMES.indexOf(name), a = SHOT_START[name], b = i + 1 < NAMES.length ? SHOT_START[NAMES[i + 1]] : TOTAL; return Math.max(1, b - a); };

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, len = lenOf(s.name), t = Math.min(1, Math.max(0, lf / len)), A = (fr: number) => Math.round(len * fr);
  const tr = tracks(s.name, t), e = fx(s.name, t), P: PersonP[] = [], Mt: MeterP[] = [];
  const add = (who: Who, o: Partial<PersonP>) => { if (tr[who]) P.push({who, p: tr[who], ...o} as PersonP); };
  switch (s.name) {
    case 'hook':
      add('rancher', {...seq(lf, [[0, 'pull', 'neutral'], [A(0.62), 'proud', 'smug']])});
      add('man', {...seq(lf, [[0, 'idle', 'smug'], [A(0.5), 'lookSide', 'smirk']])});
      add('woman', {act: 'idle', expr: 'smirk'}); break;
    case 'ikat':
      add('rancher', {act: 'walk', expr: 'neutral'});
      add('nurse', {...seq(lf, [[0, 'idle', 'happy'], [A(0.7), 'wave', 'happy']])}); break;
    case 'tawa':
      add('man', {...seq(lf, [[0, 'idle', 'happy'], [A(0.25), 'bounce', 'happy']])});
      add('woman', {act: 'idle', expr: 'happy', talk: true});
      add('shopper2', {...seq(lf, [[0, 'idle', 'smug'], [A(0.4), 'bounce', 'happy']])});
      add('shopper', {act: 'idle', expr: 'smug'});
      add('rancher', {...seq(lf, [[0, 'idle', 'neutral'], [A(0.6), 'idle', 'smirk']]), gaze: t > 0.6 ? 'cam' : undefined}); break;
    case 'denda':
      add('cop', {...seq(lf, [[0, 'idle', 'smug'], [A(0.3), 'present', 'smug']])});
      add('banker', {...seq(lf, [[0, 'idle', 'angry'], [A(0.5), 'point', 'angry']])});
      add('rancher', {...seq(lf, [[0, 'idle', 'neutral'], [A(0.65), 'shrug', 'smirk']])}); break;
    case 'potong':
      add('cop', {...seq(lf, [[0, 'idle', 'smug'], [A(0.03), 'pull', 'smug'], [A(0.14), 'idle', 'smug'], [A(0.36), 'pull', 'smug'], [A(0.47), 'idle', 'smug'], [A(0.69), 'pull', 'smug'], [A(0.80), 'idle', 'smug']])});
      add('rancher', {...seq(lf, [[0, 'shrug', 'tired'], [A(0.14), 'pull', 'angry'], [A(0.30), 'idle', 'tired'], [A(0.47), 'pull', 'angry'], [A(0.63), 'idle', 'tired'], [A(0.80), 'pull', 'angry']])}); break;
    case 'badai':
      add('rancher', {...seq(lf, [[0, 'idle', 'neutral'], [A(0.4), 'lookSide', 'worried']])});
      add('nurse', {act: 'idle', expr: 'worried'}); break;
    case 'trem':
      add('grandma', {act: 'shrug', expr: 'worried'});
      add('youngman', {act: 'lookSide', expr: 'worried'});
      add('teacher', {act: 'idle', expr: 'tired'}); break;
    case 'tali':
      add('paperboy', {...seq(lf, [[0, 'lookSide', 'worried'], [A(0.35), 'pull', 'surprised'], [A(0.7), 'pull', 'proud']]), handProp: {kind: 'rope', hand: 'R'}});   // v2 T1: tangan menggenggam tali
      add('grandma', {act: 'lookSide', expr: 'worried'});
      add('youngman', {act: 'shrug', expr: 'worried'}); break;
    case 'ikuti':
      for (const w of ['paperboy', 'grandma', 'youngman', 'teacher'] as Who[]) add(w, {act: 'tiredWalk', expr: t < 0.6 ? 'worried' : 'happy', handProp: {kind: 'rope', hand: 'R'}});   // v2 T1: barisan pegang tali
      add('nurse', {act: 'wave', expr: 'happy'}); break;
    case 'alasan':
      add('grandma', {act: 'pull', expr: 'closed', handProp: {kind: 'rope', hand: 'R'}});   // v2 T1: genggaman di tali
      add('paperboy', {act: 'pull', expr: 'proud', handProp: {kind: 'rope', hand: 'R'}}); break;
    case 'walikota':
      add('banker', {act: 'pull', expr: 'worried', sweat: true, handProp: {kind: 'rope', hand: 'R'}});   // v2 T1: penindak jadi yang diselamatkan, tetap pegang tali
      add('rancher', {...seq(lf, [[0, 'idle', 'neutral'], [A(0.5), 'present', 'smug']])}); break;
    case 'akhir':
      add('banker', {act: 'pull', expr: 'proud', handProp: {kind: 'rope', hand: 'R'}});   // v2 T1: simpul baru
      add('rancher', {act: 'idle', expr: 'smug'});
      add('paperboy', {act: 'cheer', expr: 'happy'});
      add('grandma', {act: 'idle', expr: 'happy'});
      add('man', {act: 'slump', expr: 'sad'});
      add('nurse', {act: 'wave', expr: 'happy'}); break;
  }
  autoGaze(P, Mt);
  const extra = [`rope:${e.rope.toFixed(4)}`, `cut:${e.cut}`, `snow:${e.snow.toFixed(3)}`, `ground:${e.ground.toFixed(3)}`, `fog:${e.fog.toFixed(3)}`, `tram:${e.tram.toFixed(3)}`];
  return {people: P, carts: [], extra, cars: [], meters: Mt, things: {}, clock: e.hours, nStoryCars: 0};
}
