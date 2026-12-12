// SET "Tali di Jalan Utama": blok kota 1930-an + rel/trem mogok + salju + tali merah + kabut putih.
// Gaya tokoh BERBEDA dari kit: palet dan topi musim dingin diterapkan lewat RESTYLE (hanya untuk video ini).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {LOOK_FOG, type Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Streetcar, Rails, SnowGround, Weather} from '../../engine/kits/streetcar/streetcar';
import {LOOKS} from '../../engine/chars/charparts';
import {LOOKS as LOOKS_FULL} from '../../engine/chars_full/charparts';
import type {Stage} from './stage';
import {TRAM, HITCH, RAIL_Z, ropeSegments, type V3} from './layout';
import {MOOD} from './look';
import {shotAt} from '../../engine/core/clock';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'audio/narasi.mp3', bed: null};  // wiring audio (satu-satunya perubahan isi): vo_final.mp3 TTS D -> public/audio/narasi.mp3
export const useSetData = () => useMats();

// ---------- tokoh khusus cerita ini (peran -> id kit): palet musim dingin, bukan bawaan kit ----------
const RESTYLE: Record<string, Record<string, unknown>> = {
  rancher: {skin: '#d9a982', hair: '#5b4636', hairStyle: 'part', hat: 'cap', hatCol: '#3b3f4a', hatBand: '#8a2f24', outfit: 'vest', main: '#8b5e3c', second: '#e9dfcb', accent: '#c0392b', pants: '#3d4660', mustache: true, wide: 1.14, shoe: '#2d2018'},   // si pembuat tali
  banker: {skin: '#f0d2b8', hair: '#8a8a92', hairStyle: 'slick', hat: 'fedora', hatCol: '#1f2430', hatBand: '#b8892b', outfit: 'suit', main: '#2b3a55', second: '#dfe3ea', accent: '#b8892b', pants: '#222a3d', glasses: true, mustache: true, scale: 1.04, wide: 1.1, shoe: '#14161c'},   // wali kota
  cop: {skin: '#e8c4a0', hair: '#3a2a22', hairStyle: 'part', hat: 'cap', hatCol: '#1f2a44', outfit: 'suit', main: '#27365a', second: '#d9dde8', accent: '#e1c24a', pants: '#1f2a44', mustache: true, wide: 1.08, shoe: '#101018'},
  grandma: {skin: '#f6e4d4', hair: '#d8d6de', hairStyle: 'bun', outfit: 'dress', main: '#2f6f73', second: '#efe6d4', accent: '#e0a03a', lace: true, glasses: true, scale: 0.95, shoe: '#2a1d1a'},
  paperboy: {skin: '#f3d9c4', hair: '#4a3020', hairStyle: 'kid', hat: 'cap', hatCol: '#3a6fb5', outfit: 'kid', main: '#e6b84a', second: '#6e7280', accent: '#b8412f', scale: 0.64, headK: 1.12, shoe: '#3a2620'},   // anak yang menemukan tali
  man: {skin: '#e0b48e', hair: '#2a1f1a', hairStyle: 'part', hat: 'fedora', hatCol: '#6a4a32', hatBand: '#2f6f73', outfit: 'overalls', main: '#ece0c6', second: '#5b7fa0', accent: '#f2b234', bigArms: true, mustache: true, wide: 1.18, shoe: '#3a2620'},
  woman: {skin: '#f8e6d6', hair: '#7a3b22', hairStyle: 'bob', hat: 'cloche', hatCol: '#8f3f5a', hatBand: '#f2e3c0', outfit: 'dress', main: '#4a7fa0', second: '#f4ead6', accent: '#7a2f1c', dots: '#f2e3c0', shoe: '#4a2418'},
  youngman: {skin: '#f0d2b6', hair: '#2a1f1a', hairStyle: 'slick', hat: 'cap', hatCol: '#7a3b22', outfit: 'vest', main: '#4b6a8a', second: '#f4ead6', accent: '#d0532f', pants: '#384a6b', shoe: '#3a2620'},
  teacher: {skin: '#f7e4d2', hair: '#5a3a28', hairStyle: 'bun', outfit: 'dress', main: '#a24a3a', second: '#f4ead6', accent: '#7a3b22', glasses: true, shoe: '#3a2620'},
  shopper: {skin: '#f7e4d2', hair: '#4a2a1e', hairStyle: 'bob', hat: 'cloche', hatCol: '#3f6f5a', hatBand: '#f2b234', outfit: 'dress', main: '#8f5a7a', second: '#f4ead6', accent: '#2c3449', dots: '#e9dcc0', shoe: '#2a1d1a'},
  shopper2: {skin: '#dcae8c', hair: '#1e1612', hairStyle: 'part', hat: 'fedora', hatCol: '#5a4a38', hatBand: '#d0532f', outfit: 'suit', main: '#5a6a4a', second: '#f4ead6', accent: '#2f6f73', pants: '#3a3a48', mustache: true, shoe: '#2a1d1a'},
};
for (const tbl of [LOOKS, LOOKS_FULL] as unknown as Record<string, Record<string, unknown>>[]) for (const k of Object.keys(RESTYLE)) Object.assign(tbl[k], RESTYLE[k]);

// ---------- tali merah (tebal supaya terbaca di shot lebar) ----------
const RopeLine: React.FC<{len: number; cut: number}> = ({len, cut}) => {
  const geo = useMemo(() => new THREE.CylinderGeometry(1, 1, 1, 8), []);
  const mat = useMemo(() => new THREE.MeshBasicMaterial({color: '#e0452f'}), []);
  const up = new THREE.Vector3(0, 1, 0);
  return (<>
    {ropeSegments(len, cut).map(([a, b], i) => {
      const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), M = A.clone().lerp(B, 0.5).add(new THREE.Vector3(0, -0.07, 0));
      return [[A, M], [M, B]].map(([p, q], j) => {
        const d = q.clone().sub(p), L = d.length();
        return <mesh key={i + '-' + j} geometry={geo} material={mat} position={p.clone().lerp(q, 0.5)} quaternion={new THREE.Quaternion().setFromUnitVectors(up, d.normalize())} scale={[0.03, L, 0.03]} />;
      });
    })}
  </>);
};
const HitchPost: React.FC<{p: V3}> = ({p}) => (
  <mesh position={[p[0], 0.62, p[2]]}><cylinderGeometry args={[0.07, 0.08, 1.24, 10]} /><meshBasicMaterial color="#5a4636" /></mesh>);

// ---------- papan APOTEK (v2 T4/T5): di kaca pintu toko obat (DRUG STORE, pintu x 16,9), 1,3 x 0,65 m, pusat y 2,0 ----------
// Posisi dipilih di bawah valance awning (y 2,22-2,5) supaya terbaca dari kamera rendah; canvas 1024 px (huruf tajam, poin 19).
const apotekTex = () => {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f6c945'; g.fillRect(0, 0, 1024, 256);                       // kuning hangat (glow malam)
  g.strokeStyle = '#6e2318'; g.lineWidth = 16; g.strokeRect(10, 10, 1004, 236);
  g.fillStyle = '#2f7a3a'; g.fillRect(82, 68, 60, 120); g.fillRect(52, 98, 120, 60);   // salib hijau apotek (plus)
  g.fillStyle = '#6e2318'; g.font = '900 148px "Archivo Black", Impact, sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('APOTEK', 610, 136);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
};
const apotekGlowTex = () => {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256;
  const g = c.getContext('2d')!, gr = g.createRadialGradient(256, 128, 10, 256, 128, 250);
  gr.addColorStop(0, 'rgba(255, 205, 90, 0.6)'); gr.addColorStop(1, 'rgba(255, 205, 90, 0)');
  g.fillStyle = gr; g.fillRect(0, 0, 512, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
};
const ApotekBoard: React.FC<{f: number}> = ({f}) => {
  const tex = useMemo(apotekTex, []), glow = useMemo(apotekGlowTex, []);
  const op = 0.12 + 0.5 * MOOD(f);   // pintu apotek = cahaya penuntun di malam badai
  return (<group position={[16.9, 2.0, 4.24]}>
    <mesh position={[0, 0, -0.04]}><planeGeometry args={[2.6, 1.3]} /><meshBasicMaterial map={glow} transparent opacity={op} depthWrite={false} /></mesh>
    <mesh position={[0, 0, -0.015]}><boxGeometry args={[1.36, 0.71, 0.03]} /><meshBasicMaterial color="#5a1f14" /></mesh>
    <mesh><planeGeometry args={[1.3, 0.65]} /><meshBasicMaterial map={tex} /></mesh>
  </group>);
};

// ---------- kabut putih badai: nilai MUTLAK tiap frame (bukan akumulasi) supaya render deterministik ----------
const WhiteOut: React.FC<{k: number; f: number; tod: Tod}> = ({k, f, tod}) => {
  const scene = useThree((s) => s.scene);
  React.useLayoutEffect(() => {
    const fg = scene.fog as THREE.Fog | null;
    if (!fg || k < 0.01) return;
    const FG = LOOK_FOG[tod], base = new THREE.Color(FG.color).lerp(new THREE.Color('#1a2350'), MOOD(f));   // sama dengan Video.tsx
    fg.near = THREE.MathUtils.lerp(FG.near, 2.5, k);
    fg.far = THREE.MathUtils.lerp(FG.far, 26, k);
    fg.color.copy(base).lerp(new THREE.Color('#a9b8dc'), 0.85 * k);
  });
  return null;
};

const num = (st: Stage, key: string, d = 0) => { const e = st.extra.find((x) => x.startsWith(key + ':')); return e ? parseFloat(e.slice(key.length + 1)) : d; };
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f, st, tod}) => {
  const tram = num(st, 'tram', -1);
  return (<>
    <Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />
    <Rails z={RAIL_Z} />
    <SnowGround k={num(st, 'ground', 0)} />
    {tram >= 0 && <Streetcar t={{p: TRAM, ry: 0, snowL: tram, snowR: tram}} />}
    <HitchPost p={HITCH} />
    <RopeLine len={num(st, 'rope', 1)} cut={num(st, 'cut', -1)} />
    <ApotekBoard f={f} />
  </>);
};
export const SetAfter: React.FC<P> = ({f, st, cam, tod}) => {
  const snow = num(st, 'snow', 0);
  const fogRaw = num(st, 'fog', 0);
  const fogK = Math.min(fogRaw, shotAt(f).name === 'tali' || shotAt(f).name === 'alasan' ? 0.35 : 0.6);   // v2 T2: kabut putih maks 0,6; CU (tali, alasan) maks 0,35 — tidak boleh memblank-kan
  return (<>
    <Weather w={snow > 0.01 ? {kind: 'snow', amt: snow, c: [cam.x, 0, cam.z - 5], skip: [[33.5, 42.5, 11.78, 14.32, 2.7]]} : null} f={f} cam={cam} />
    <Weather w={snow > 0.01 ? {kind: 'snow', amt: snow, c: [cam.x, 0, cam.z - 1.5], skip: [[33.5, 42.5, 11.78, 14.32, 2.7]]} : null} f={f} cam={cam} />
    <WhiteOut k={fogK} f={f} tod={tod} />
  </>);
};
