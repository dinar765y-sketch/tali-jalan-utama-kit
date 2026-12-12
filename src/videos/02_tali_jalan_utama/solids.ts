// Benda padat untuk pengecek logic/framing: kota (townData) + trem mogok + tiang pengait tali.
import {townSolids} from '../../engine/kits/downtown/townData';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  ...(townSolids() as Box[]),
  [33.5, 42.5, 0, 2.6, 11.78, 14.32, 'tram'],
  [36.72, 36.88, 0, 1.2, 7.67, 7.83, 'hitch post'],
];
/** subset untuk pengecek logic: benda yang menyentuh tanah dan bukan mobil jauh */
export const LOGIC_SOLIDS = SOLIDS.filter((b) => b[2] < 1.0 && !String(b[6]).startsWith('far car'));
/** gates: tidak ada pelanggaran yang di-waive di video ini (export ini WAJIB ada — gates.ts mengimpornya; tanpa ini gates crash) */
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
