# InvestNusa · Panduan perancangan UI/UX

**Tahap 7 · Triwulan IV 2025 · Telkom University**

Pertanyaan utama bagi pengguna ialah apakah provinsi dengan investasi terbesar juga menyerap tenaga kerja paling banyak. Desain ini membantu pembaca memeriksa angka nasional, membandingkan provinsi, lalu menelusuri sektor dan asal modal. Angka berlaku untuk Oktober–Desember 2025. Data satu triwulan belum mendukung klaim pertumbuhan atau sebab-akibat.

Gunakan panduan ini untuk membuat sketsa di Figma atau langsung menyusun komponen di VS Code. Ukuran, warna, dan aturan interaksi di bawah merupakan usulan desain tim. Simpan berkas ini di folder `docs/`.

## 1. Buat dua ukuran layar

- **Laptop** — Buat frame selebar 1.440 px. Batasi area konten hingga 1.200 px dan letakkan di tengah. Gunakan 12 kolom dengan jarak 16 px. Satu kartu KPI memakai 3 kolom dan setiap grafik memakai 6 kolom.
- **HP** — Buat frame selebar 390 px. Sisakan tepi 12–16 px. Susun filter dan kartu KPI masing-masing dalam dua kolom. Gunakan satu kolom untuk grafik. Uji ulang pada lebar 320 px.
- **Peralihan** — Pada lebar konten hingga 810 px, susun KPI menjadi dua kolom. Hingga 680 px, susun grafik menjadi satu kolom. Biarkan halaman bergulir vertikal. Hindari gulir horizontal.
- **Jarak** — Gunakan sela 8 px untuk label dan angka, 12–16 px antarkomponen, serta 20–24 px antarbagian. Gunakan radius 12–14 px pada kartu dan 8–10 px pada filter.

## 2. Tetapkan gaya visual

| Fungsi | Warna | Penggunaan |
|---|---|---|
| Identitas | `#102743` | Header dan kartu total investasi |
| Latar dan kartu | `#F5F8FC` dan `#FFFFFF` | Batas tipis `#DEE6EF` |
| Teks | `#0F172A` dan `#52647B` | Angka, judul, label sekunder |
| Investasi | `#2563EB` | Batang investasi, PMA pada diagram asal modal |
| Tenaga kerja | `#008576` | Batang tenaga kerja, PMDN pada diagram asal modal |
| Wilayah | `#6150AF` dan `#DD9136` | Jawa dan luar Jawa, dengan legenda tertulis |

Gunakan **Inter** dengan cadangan **system-ui** dan **sans-serif**. Gunakan angka berlebar tetap melalui `font-variant-numeric: tabular-nums` agar nilai mudah dibandingkan.

| Elemen | Laptop | HP | Ketebalan |
|---|---:|---:|---:|
| Judul halaman | 28 px | 21–24 px | 700 |
| Angka KPI | 28–30 px | 18–22 px | 700 |
| Judul grafik | 16–18 px | 16 px | 600 |
| Kontrol dan isi | 14–16 px | 14–16 px | 400–500 |
| Label dan satuan | 12–13 px | 12–13 px | 400–500 |

## 3. Susun halaman dari atas ke bawah

1. **Header** — Tampilkan InvestNusa di kiri dan Triwulan IV 2025 di kanan. Gunakan judul pendek “Realisasi investasi dan tenaga kerja” dengan teks “Indonesia · Oktober–Desember 2025”.
2. **Filter** — Provinsi, sektor usaha, asal modal dan tombol Atur ulang. Tinggi kontrol sentuh minimal 44 px. Tampilkan pilihan aktif secara lengkap di bawah kartu jika nama sektor terlalu panjang.
3. **KPI** — Total investasi, PMA, PMDN dan tenaga kerja. Bedakan kartu total dengan latar biru tua. Tampilkan satuan pada setiap nilai. Berikan arti singkatan T (triliun), M (miliar) dan jt (juta).
4. **Peringkat** — Sediakan pilihan Top 5 dan Top 10. Mulai dengan 5 untuk memudahkan perbandingan. Pengaturan ini hanya memengaruhi tiga grafik batang.
5. **Enam grafik** — Ikuti urutan di bawah. Di HP, baca setiap baris dari kiri ke kanan sebelum turun ke baris selanjutnya.
6. **Sumber** — Tautkan [Kementerian Investasi dan Hilirisasi/BKPM](https://data.bkpm.go.id/dataset-detail/data-realisasi-investasi-triwulan-iv-tahun-2025-szexEQe). Cantumkan LKPM dan periode pelaporan.

| Baris | Kiri | Kanan | Tujuan |
|---|---|---|---|
| 1 | Batang horizontal investasi per provinsi | Batang horizontal tenaga kerja per provinsi | Bandingkan dua peringkat yang diurutkan terpisah |
| 2 | Donat PMA dan PMDN | Lingkaran Jawa dan luar Jawa | Bandingkan persentase investasi dan nominalnya |
| 3 | Batang horizontal investasi per sektor | Diagram pencar investasi dan tenaga kerja | Baca nama sektor panjang dan selidiki posisi tiap provinsi |

Gunakan satu titik per provinsi pada diagram pencar. Sumbu X menunjukkan investasi dalam triliun rupiah. Sumbu Y menunjukkan tenaga kerja dalam orang. Gunakan titik awal nol untuk batang. Hindari menafsirkan batang dari dua grafik berbeda sebagai satu skala.

## 4. Tentukan perilaku filter

Baca properti `data` dari `data/processed/investnusa_tw4_2025.json`. Gunakan semua 1.402 kombinasi untuk menghitung hasil. Jangan membulatkan sebelum agregasi atau membuang baris investasi nol.

| Komponen | Filter yang menghitung ulang nilai | Cara menjaga konteks |
|---|---|---|
| Kartu KPI dan kedua grafik komposisi | Provinsi, sektor, asal modal | Tampilkan hanya cakupan terpilih |
| Kedua peringkat provinsi dan diagram pencar | Sektor dan asal modal | Sorot provinsi pilihan. Jika di luar Top 5/10, tambahkan dengan peringkat aslinya |
| Peringkat sektor | Provinsi dan asal modal | Sorot sektor pilihan tanpa menyembunyikan pembanding |

- **Satuan** — `investasi_rp` sudah dalam rupiah. Bagi jumlahnya dengan 1.000.000.000.000 untuk menampilkan triliun. Jumlahkan `tki` langsung. Gunakan format angka Indonesia.
- **Nilai yang dikecualikan** — Saat hanya PMA dipilih, kartu PMDN menampilkan tanda “—”, dan sebaliknya. Saat semua modal dipilih, total investasi harus sama dengan PMA ditambah PMDN sebelum pembulatan.
- **Data kosong** — Jika tidak ada baris, gunakan tanda “—” dan pesan “Data tidak tersedia. Ubah filter atau pilih Atur ulang.” Jika ada baris dengan nilai nol, tampilkan nol. Jangan hitung persentase dengan penyebut nol.
- **Interaksi** — Klik atau ketuk batang untuk menerapkan pilihan. Klik kembali untuk membatalkan. Tampilkan detail angka saat ditunjuk atau disentuh dan sediakan navigasi keyboard. Atur ulang mengembalikan semua pilihan ke cakupan nasional dan Top 5.
- **Animasi** — Pada implementasi Chart.js, gunakan transisi sekitar 300 ms. Nonaktifkan animasi bagi pengguna yang memilih pengurangan gerakan.

## 5. Uji sebelum masuk ke tahap implementasi

- [ ] Kondisi awal menampilkan Rp496,88 triliun, PMA Rp256,27 triliun, PMDN Rp240,61 triliun, dan 754.186 orang.
- [ ] Pilih Jawa Tengah. Total menjadi Rp22,37 triliun dan 91.676 orang. Peringkat investasi 7 dan tenaga kerja 3 tetap terlihat.
- [ ] Tambahkan sektor Perdagangan dan Reparasi serta status PMDN. Nilainya Rp468,39 miliar dan 5.460 orang.
- [ ] Pilih Atur ulang. Periksa keempat angka awal dan jumlah 38 titik provinsi pada diagram pencar. Beberapa titik rendah berdekatan.
- [ ] Coba Top 10. Jumlah KPI dan titik tidak berubah.
- [ ] Coba pilihan tanpa data. Pastikan pesan jelas dan tombol Atur ulang mudah dijangkau.
- [ ] Uji di HP. Baca nama sektor terpanjang, sentuh grafik, dan periksa satuan tanpa memperbesar layar.
- [ ] Tinjau bersama kelompok. Minta satu anggota menemukan provinsi dengan investasi tertinggi dan satu contoh provinsi yang peringkatnya berbeda.

**Keluaran tahap ini** — sketsa desktop dan HP, aturan filter, serta hasil uji. Pada tahap 8, bangun halaman dengan HTML, CSS, JavaScript dan Chart.js. Gunakan data JSON proyek sebagai sumber tunggal.
