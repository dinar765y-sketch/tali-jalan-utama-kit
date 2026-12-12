// CAHAYA "Tali di Jalan Utama": siang dingin -> malam badai biru -> pagi keemasan.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL} from './timeline';
export const TOD: [number, Tod][] = [[0, 'day'], [SHOT_REAL.akhir, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
const sm = (t: number) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
/** suasana malam 0..1: naik di awal "badai", turun lagi di awal "akhir" */
export const MOOD = (f: number) => { const t = f / 30; return Math.min(sm((t - SHOT_REAL.badai) / 0.9), 1 - sm((t - SHOT_REAL.akhir) / 1.4)); };
