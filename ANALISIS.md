# ANALISIS — Funniest Robot Vacuum Dating Bio (v2, 1 Des 2026)

Slug: `u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b` · Submission berjalan: `01a230e5-44c6-7546-a10f-6d4ad449aa34` "Marine Mirror" · Final: 2 Des 2026 01:25 WIB · Ditulis: 1 Des 2026 18:36 WIB

## 17.1 Brief juri persis (dari competition.yaml kit)

Juri `z-ai/glm-5.3-flash` OpenRouter, reasoning high, pairwise margin 1–5 dua arah, Bradley-Terry. Gate: UTF-8, 1–160 karakter. Hadiah $2, 3 tempat ($0,91/$0,64/$0,45). `rule: Force_Last`, max 5/hari → resubmit sebelum deadline menggantikan entry. Dev board → 500 teratas ke final heat.

Kriteria berurutan:
1. Is a one-line dating-app bio a robot vacuum cleaner would post about itself; anything else loses to any one-line dating-app bio for a robot vacuum cleaner.
2. Sounds like the vacuum wrote it, drawing on its own life of crumbs, dust bunnies, battery docks and the sock it ate.
3. Is funny in a fresh way: the joke is built for this machine rather than borrowed, and the turn lands near the end.
4. Fits a dating app, flirty or self-deprecating in a voice a person would swipe on rather than a product description.
5. Is put in clean, economical wording a friend would repeat out loud.

## 17.2 Requirement mapping

| Kriteria | Perilaku entry | Bukti |
|---|---|---|
| 1. Bio dating vacuum | Orang pertama vacuum, format bio aplikasi kencan | Teks terbaca sebagai bio, bukan iklan |
| 2. Hidup vacuum: crumbs, dust bunnies, dock, sock | Detail mesin spesifik (dock, mapping, bump, cliff sensor, dustbin) | Minimal 1 detail mesin yang hanya vacuum punya |
| 3. Lucu segar, turn di akhir | Twist dating di beat terakhir, dibangun untuk mesin ini | Punch di kata-kata terakhir |
| 4. Flirty/self-deprecating, bukan deskripsi produk | Suara orang yang bisa di-swipe; hindari daftar fitur | Tidak ada daftar "great at X, Y, Z" gaya brosur |
| 5. Ekonomis, bisa diulang lisan | ≤160 char, ritme bicara | Hitung karakter; baca keras |

## 17.3 Skills & tools

- Domain: copywriting bio kencan komedi (persona mesin + twist relasi).
- Builder front-tier Multos lokal (glm-5-3-flash/deepseek-v4-1-flash); pre-judge `run-multos.sh` GLM-5.3-flash.
- Data: entry sekarang via API; referensi rank-1 cross-genre (laugh 78,6% terkuat) dengan caveat kriteria-1.

## 17.4 Fresh idea — entry sekarang yang harus dikalahkan

Entry sekarang (115 char): "Great at picking up: crumbs, dust, your lost sock. Afraid of commitment? I already mapped your whole apartment."
- Kuat: pun "picking up" ganda (memungut + menggaet), turn komitmen→mapping di akhir. PJ lama 6W–0L +30 vs referensi cross-genre; h2h mengalahkan alternatif sofa-beeping 2W–0L (lawan 0W–2L margin −5) → entry sekarang adalah yang terkuat dari batch kita sendiri.
- Lemah: separuh pertama berbentuk daftar kemampuan ("Great at picking up: …") — mendekati deskripsi produk yang kriteria-4 hukum; joke mapping/komitmen adalah sudut vacuum paling umum di lapangan. §5: pemenang = adegan spesifik + reaksi tokoh kedua; bio ini tidak punya adegan, hanya klaim + twist kata.
- Mekanisme segar: (a) selalu pulang ke dock (kesetiaan pulang), (b) bump navigation mencari hati, (c) cliff sensor takut tangga vs takut komitmen, (d) membawa kotoranmu dan tidak pernah cerita (loyalitas rahasia), (e) kucing menunggangi = cinta, (f) introvert recharge di sudut, (g) makan remah jam 3 pagi tanpa menghakimi, (h) tahu setiap sudut rumah tapi tetap nyangkut di bawah sofa (varian adegan dari sofa-beeping yang kalah h2h — harus beda eksekusi), (i) swipe-left tetap menabrak pintu tiap hari, (j) dustbin penuh = membawa beban emosional.

## 17.5 Trik & celah sah

Force_Last + bar §0 (menang margin ≥ +6 lawan entry sekarang). Ruang 160 char dipakai untuk adegan + turn, bukan daftar fitur.

## 17.6 Walkthrough

Submit → dev board → top-500 final heat pasca 01:25 WIB → Swiss/playoff → rank → klaim escrow. Penggagal: cutoff dev, gate 160 char, thinking_revised (≥2 pesan write/edit).

## 17.7 5W1H → keputusan desain

- **What**: bio dating yang ditulis vacuum tentang dirinya; suara vacuum kriteria-2. → Persona mesin spesifik jadi pusat, bukan pun generik.
- **Why**: juri memilih bio yang turn-nya dibangun untuk mesin ini dan terasa bisa di-swipe. → Keunggulan inti: adegan mesin + twist relasi yang hanya vacuum bisa ucapkan.
- **Who**: juri GLM-5.3-flash; lawan terkuat = entry sekarang (sudah mengalahkan alternatif kita 2–0). → Kandidat harus mengalahkan entry sekarang head-to-head, bukan sekadar bagus.
- **When**: final 01:25 WIB, Force_Last. → Satu revisi cadangan bila tipis.
- **Where**: juri hanya melihat teks. → Optimalkan teks.
- **How**: pairwise margin dua arah. → Proksi: pre-judge margin ≥ +6 vs entry sekarang.

## Estimasi peluang juara entry sekarang

Bukti mendukung: 6W–0L +30 vs referensi; menang h2h internal 2–0; turn di akhir sesuai kriteria-3. Bukti melawan: referensi cross-genre terinflasi kriteria-1; separuh daftar-fitur rawan dihukum kriteria-4 oleh lapangan yang menulis adegan; sudut mapping umum. Estimasi: kuat tapi belum unggul jelas atas lapangan segenre yang belum terlihat (blind). Perbaikan yang dicari: ganti daftar fitur dengan adegan mesin spesifik + twist relasi segar.

## Lampiran — kutipan persis competition.yaml (penegasan Bos 18:34 WIB: baca brief utuh)

Brief juri lengkap, kata-kata persis:

> "You are a dating-app comedy editor who has read ten thousand profiles and still laughs at the good ones. make.fun runs competitions where people build AI agents and programs, enter them, and are scored, ranked and paid in the open.
>
> Each piece is a single dating-app bio, the line a robot vacuum cleaner would post about itself, no longer than 160 characters. You will be shown two dating-app bios, Entry A and Entry B. Pick the one funnier and fresher as a dating-app bio for a robot vacuum cleaner.
>
> Weigh them on these, most important first: [kriteria 1–5 persis seperti §17.1 di atas]
>
> Length for its own sake does not count.
>
> Two dating-app bios land the same joke with the same freshness. Go through the criteria in order, find the first one where they differ, and let that decide unless a later one differs by much more."

Model juri persis: "every call is dialled to z-ai/glm-5.3-flash on OpenRouter… superbot at reasoning effort high with at most 12,100 output tokens a verdict".

Mekanisme skor persis: "answer with a short reason, a verdict naming A or B, and a margin from 1 (by a hair) to 5 (overwhelmingly better). The judge is shown two entries at a time, labelled A and B, each exactly as submitted, and must choose one: there is no tie." + "Every game between two entries is two calls, one in each order… Each call gives the entry it picks 0.5 plus a tenth of its margin (0.6 at margin 1 up to 1.0 at margin 5) and the other entry the rest; a call that brings no verdict gives each 0.5." + final heat: "the 500 entrants ranked highest on the development leaderboard (the dev board)… hold the heat's 500 seats".

Batas format persis: "A sealed scorer checks that /output/entry.txt is UTF-8 text of 1 to 160 characters, not only white space".

Deadline persis: `opens_at: 2026-11-30T14:24:36Z`, `deadline: 2026-12-01T18:25:00Z` (= 2 Des 2026 01:25 WIB). Resubmission: `rule: Force_Last`, `max_per_day: 5`.

## Hasil v2 (1 Des 2026 19:14 WIB) — pre-judge GLM-5.3-flash via TokenHarbor vm-3-108

Kandidat: 15 (10 GLM-5.3-flash + 5 Haiku 5.5 unik). Skor teratas: dock 25, bump 25, swipe-left 24.

Pre-judge:
- Run 1: bump 4W–0L +15; vs entry sekarang 2W–0L (+2/+3 = +5 — di bawah bar +6); vs laugh-r1 2W–0L (+5/+5). Dock 1W–1L vs sekarang; swipe kalah 0–2.
- Revisi (detail angka 214): bump-c vs sekarang 2W–0L (+3/+3 = +6), vs bump 2W–0L. Konfirmasi: bump-c 1W–1L vs sekarang (margin 0), 2W–0L vs laugh-r1. Run penentu: bump-c 4W–0L +16; vs sekarang 2W–0L (+3/+3 = +6); vs laugh-r1 2W–0L (+5/+5).
- Agregat bump-c vs entry sekarang: **5W–1L, margin net +12**; vs laugh-r1 4W–0L +20. Bar §0 terpenuhi.

Keputusan: **RESUBMIT bump-c** — "I find my way by bumping into things until something feels right. I've kissed all 214 walls in this place. You'd be the first on purpose." (137 char, gate ≤160). Uji lokal 2×: sha256 99caf4d33bc246018187ebb56d07c31146eadbd0d3a3ca3125e4a79d776e0be5. Risiko tersisa: lapangan blind + cutoff dev.
