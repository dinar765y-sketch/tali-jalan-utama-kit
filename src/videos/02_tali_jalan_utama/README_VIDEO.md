# Video 02 — "Tali di Jalan Utama" (v1, BELUM TERUJI di mesin render)

Cerita fiksi 52 detik (estimasi), 12 shot, narasi Bahasa Indonesia. Profil ritme A (perjalanan) dengan potongan keras.

## Pasang
1. Ekstrak folder `02_tali_jalan_utama` ke `code/src/videos/` (sejajar dengan `01_example`).
2. Jalankan `render.command` (Mac) atau `render.bat` (Windows), pilih video `02_tali_jalan_utama`.
   Mulai dengan **Preview (540x960)**. Skrip itu menjalankan pemeriksa logic + framing lebih dulu dan berhenti bila gagal.
3. Bila muncul "CHECKS FAILED" atau galat kompilasi: salin seluruh teks jendelanya dan kirim ke Claude.

## Perintah gerbang manual
    npx tsx --tsconfig src/videos/02_tali_jalan_utama/tsconfig.json src/engine/check/gates.ts
    npx tsx src/videos/02_tali_jalan_utama/check_layout.ts      # uji tata letak (sudah LOLOS di sandbox Claude)

## Suara (belum ada)
`timeline.ts` sekarang ESTIMASI (3,0 kata/detik). Setelah punya suara:
1. Rekam/hasilkan narasi dari `script.txt`, normalkan loudness (-14 LUFS), simpan `voice.wav`.
2. Jalankan Whisper untuk `words.json`, lalu:
   `python3 src/engine/tools/timeline.py src/videos/02_tali_jalan_utama/script.txt words.json voice.wav src/videos/02_tali_jalan_utama/timeline.ts`
3. Taruh `voice.wav` di `code/public/tali/voice.wav` dan ubah `AUDIO.voice` di `set.tsx` menjadi `'tali/voice.wav'`.
4. Jalankan gerbang lagi (waktu kata berubah).

## Render akhir (HD tanpa blur)
Pilih SIZE 2 (Full HD 1080x1920, komposisi `Video`). Disarankan menambah flag `--image-format=png --crf=16 --pixel-format=yuv420p`
(cek nama flag dengan `npx remotion render --help`). Lalu: `python3 analisis_video.py hasil.mp4 --qc`.

## Isi folder
script.txt, timeline.ts (estimasi), layout.ts (tata letak murni), stage.ts, takes.ts (kamera, dof:0 di semua key), set.tsx (tali, salju, kabut putih, kostum),
look.ts (siang -> malam badai -> pagi), solids.ts, check_layout.ts, tsconfig.json, ENGINE, VERSION.

## Yang belum diverifikasi
Gerbang logic/framing, kompilasi TypeScript penuh, tampilan kabut putih dan keterbacaan tali, hasil override kostum (RESTYLE), antialias. Lihat dokumen pra-produksi.
