// KAMERA "Tali di Jalan Utama" v2-restage: satu take kontinu per beat; tiap key menyebut subjek + ukuran + sudut, engine yang menghitung framing.
// Aturan proyek: TANPA blur kedalaman (dof: 0 di semua key), tanpa whip, tanpa motion blur.
// v2 (CATATAN-REBUILD): arc 12-25 + crane + fov swing di semua shot; K2 selalu di subjek yang SAMA dengan K1;
// kamera shot trem/tali dari SELATAN trem (az ~155-175, z kamera < 11) — as-is blank karena kamera masuk volume trem (x 33,5-42,5 / z 11,78-14,32).
// Tali TIDAK BOLEH melintasi wajah (ROPE_Y 0,80 + karakter >= 0,6 m di depan garis tali, lihat layout.ts).
import {K, type Take, type Kick, type Whip, type Flash, type Props, type Setup, type Size} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
const KK = (at: number, sub: string | string[], size: Size, az: number, el: number, fov: number, o: Partial<Setup> = {}): Setup => K(at, sub, size, az, el, fov, {dof: 0, ...o});
export const PROPS: Props = {
  // papan APOTEK di pintu toko obat (DRUG STORE, fasad x 14,4-19,4, pintu x 16,9): papan 1,3 x 0,65 m di kaca pintu, pusat y 2,0
  apotek: [[16.9, 2.0, 4.24], [0.65, 0.33, 0.05]],
  // titik tengah segmen tali terdekat (jalan utama, x 15,75-33,75, z 7,75)
  rope: [[24.75, 0.8, 7.75], [4.5, 0.15, 0.15]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'HOOK: MS rancher di depan apotek, tali di belakang bahu; arc ke MCU saat "kota"', keys: [
    KK(R.hook, 'rancher', 'MS', -25, 6, 42, {push: 1.06, arc: 12}),
    KK(T('hook', 'kota'), 'rancher', 'MCU', 10, 5, 36, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.05, arc: 22, crane: -4, sy: -0.1})]},
  {name: 'ikat', why: 'lebar: dia berjalan mengikat dari lampu ke lampu; berakhir di apotek saat "pintu"', keys: [
    KK(R.ikat, 'rancher', 'FS', -10, 10, 44, {push: 1.04}),
    KK(T('ikat', 'lampu'), 'rancher', 'WS', 10, 12, 46, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.05, arc: 0}),
    KK(T('ikat', 'pintu'), 'nurse', 'MS', 10, 6, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05})]},
  {name: 'tawa', why: 'pemilik toko menertawakan; berpindah ke wajah datar si pria saat "sapi"', keys: [
    KK(R.tawa, 'man', 'MCU', -18, 4, 40, {push: 1.05, arc: 12, sy: -0.05}),
    KK(T('tawa', 'kandang'), ['woman', 'man'], 'MS', 22, 6, 42, {move: 'dolly', lead: 0.25, dur: 0.8}),
    KK(T('tawa', 'sapi'), 'rancher', 'MCU', -10, 2, 38, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.06, arc: 18})]},
  {name: 'denda', why: 'polisi dan wali kota menekan; push ke wali kota saat "wali" — K1 dari barat (az -15) supaya garis pandang ke banker tidak menabrak tiang lampu x 24,75', keys: [
    KK(R.denda, ['cop', 'banker'], 'MS', -15, 6, 42, {push: 1.05, arc: 12}),
    KK(T('denda', 'wali'), 'banker', 'MCU', -12, 3, 38, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.06, arc: 18})]},
  {name: 'potong', why: 'tiga kali potong dan ikat; kamera mendekat tiap hitungan', keys: [
    KK(R.potong, ['cop', 'rancher'], 'MS', 10, 6, 42, {push: 1.04, arc: 12}),
    KK(T('potong', 'dua'), ['cop', 'rancher'], 'MS', -15, 6, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04, arc: 15}),
    KK(T('potong', 'tiga'), 'rancher', 'MCU', 5, 3, 38, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.08})]},
  {name: 'badai', why: 'malam badai putih: lebar (rancher + nurse masuk penuh) lalu mendekat ke tangan yang tak terlihat', keys: [
    KK(R.badai, ['rancher', 'nurse'], 'WS', 20, 8, 46, {push: 1.05, arc: 15}),
    KK(T('badai', 'tangan'), 'arms:rancher', 'MCU', -10, 4, 40, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.1})]},
  {name: 'trem', why: 'penumpang tersesat di samping trem mogok; K1 dari TIMUR (az 90) menyusuri jalan — kamera dari utara/selatan menembus gedung (potret FS butuh ~13 m) atau terhalang trem', keys: [
    KK(R.trem, ['grandma', 'youngman', 'teacher'], 'FS', 90, 8, 44, {push: 1.05, arc: 15}),
    KK(T('trem', 'tiga'), ['grandma', 'youngman'], 'MS', 115, 6, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.04, arc: 18})]},
  {name: 'tali', why: 'SHOT KUNCI: anak meraba, menyentuh, menggenggam tali (handProp rope); kamera SELATAN trem, fog CU <=0,35', keys: [
    KK(R.tali, 'paperboy', 'MS', 160, 4, 40, {push: 1.05, arc: 12}),
    KK(T('tali', 'menyentuh'), 'arms:paperboy', 'CU', 170, 2, 36, {move: 'dolly', lead: 0.25, dur: 0.7, push: 1.1}),
    KK(T('tali', 'menggenggamnya'), 'paperboy', 'CU', 175, 2, 36, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.06, arc: 20})]},
  {name: 'ikuti', why: 'barisan penumpang berjalan memegang tali menuju apotek yang terang (papan APOTEK di K3); K1 membingkai KEEMPAT pejalan (FS satu orang = close-up 1,5 m, kamera di dalam barisan); K2 dari BARAT-DAYA (az -110, arc 0) — dari utara garis pandang menabrak tiang lampu, dari timur youngman (paling timur) 2,19 m dari kamera sehingga kepalanya menelan paperboy, dari barat kamera berdiri di jalur barisan; dari barat-daya paperboy yang terdekat, youngman terjauh (kepala kecil), guru di belakang barisan, garis pandang tidak pernah menyentuh garis tiang lampu', keys: [
    KK(R.ikuti, ['paperboy', 'grandma', 'youngman', 'teacher'], 'FS', -35, 6, 42, {push: 1.04, arc: 12}),
    KK(T('ikuti', 'tangan'), ['paperboy', 'grandma', 'youngman'], 'FS', -110, 8, 44, {move: 'arc', lead: 0.3, dur: 1.2, arc: 0}),
    KK(T('ikuti', 'pintu'), ['nurse', 'prop:apotek'], 'MS', 10, 5, 40, {move: 'dolly', lead: 0.3, dur: 0.9, push: 1.05})]},
  {name: 'alasan', why: 'penjelasan: genggaman tangan di tali, seperti pegangan tangga di gelap', keys: [
    KK(R.alasan, 'arms:grandma', 'CU', 10, 2, 36, {push: 1.06}),
    KK(T('alasan', 'tangga'), 'grandma', 'MCU', -10, 3, 38, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.05, arc: 18}),
    KK(T('alasan', 'jangan'), 'arms:paperboy', 'CU', 5, 2, 36, {move: 'dolly', lead: 0.25, dur: 0.7, push: 1.1})]},
  {name: 'walikota', why: 'karma: wali kota ditemukan memegang tali', keys: [
    KK(R.walikota, ['banker', 'rancher'], 'MS', -15, 6, 42, {push: 1.05, arc: 12}),
    KK(T('walikota', 'wali'), 'banker', 'MCU', 12, 3, 38, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.06, arc: 20})]},
  {name: 'akhir', why: 'callback pagi hari: wali kota mengikat simpul baru; pull-back ke lebar', keys: [
    KK(R.akhir, 'banker', 'MS', -20, 5, 40, {push: 1.05, arc: 12}),
    KK(T('akhir', 'simpul'), 'arms:banker', 'CU', 10, 2, 36, {move: 'dolly', lead: 0.25, dur: 0.8, push: 1.08}),
    KK(T('akhir', 'dilepas'), ['banker', 'rancher'], 'WS', 45, 14, 46, {move: 'arc', lead: 0.4, dur: 1.6, arc: 25})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
