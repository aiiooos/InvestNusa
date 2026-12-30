# InvestNusa

> InvestNusa menyajikan realisasi investasi dan penyerapan tenaga kerja Indonesia menurut provinsi dan sektor usaha berdasarkan data Kementerian Investasi dan Hilirisasi/BKPM untuk Triwulan IV 2025.

**Demo publik** — [Isi dengan URL produksi Vercel setelah diuji]

Proyek Akhir CAK4XBB3 Visualisasi Data · Telkom University

## Isi Dashboard

Apakah provinsi dengan investasi terbesar juga menyerap tenaga kerja terbanyak? Bandingkan dua peringkat pertama, lalu gunakan filter untuk menelusuri sektor dan asal modal.

Empat kartu menampilkan total investasi, penanaman modal asing (PMA), penanaman modal dalam negeri (PMDN), dan jumlah tenaga kerja Indonesia yang terserap.

| Grafik | Bentuk | Informasi yang ditampilkan |
|---|---|---|
| Investasi per provinsi | Batang horizontal | Peringkat provinsi menurut realisasi investasi |
| Tenaga kerja per provinsi | Batang horizontal | Peringkat provinsi menurut jumlah orang yang terserap |
| Asal modal | Donat | Nilai dan persentase investasi PMA dan PMDN |
| Jawa dan luar Jawa | Lingkaran | Pembagian nilai investasi menurut wilayah |
| Investasi per sektor | Batang horizontal | Peringkat sektor menurut nilai investasi |
| Investasi dan penyerapan tenaga kerja | Diagram pencar | Setiap titik mewakili satu provinsi dengan investasi pada sumbu X dan tenaga kerja pada sumbu Y |

**Interaksi.** Pilih provinsi, sektor usaha, dan asal modal. Klik atau ketuk batang untuk memilih kategori, lalu klik lagi untuk membatalkannya. Arahkan kursor ke titik atau bagian diagram untuk membaca rincian. Top 5 dan Top 10 mengubah batas peringkat. Provinsi atau sektor pilihan tetap terlihat bersama pembandingnya. Tombol **Atur ulang** mengembalikan cakupan nasional dan Top 5.

**Animasi.** Chart.js menganimasikan kemunculan dan pembaruan grafik. Dashboard menonaktifkan animasi saat preferensi pengurangan gerakan aktif.

## Sumber Data

- [Data Realisasi Investasi Triwulan IV Tahun 2025](https://data.bkpm.go.id/dataset-detail/data-realisasi-investasi-triwulan-iv-tahun-2025-szexEQe), Kementerian Investasi dan Hilirisasi/BKPM.
- Periode pelaporan LKPM mencakup Oktober–Desember 2025.
- Pengolahan 30.013 baris sumber menghasilkan 1.402 kombinasi yang mencakup 38 provinsi dan 23 sektor usaha.
- Dashboard membaca `data/processed/investnusa_tw4_2025.json`. Nilai `investasi_rp` dijumlahkan dalam rupiah dan `tki` dalam orang. Pembulatan dilakukan saat menampilkan hasil.

Data satu triwulan mendukung perbandingan antarprovinsi dan sektor. Data ini belum cukup untuk menyimpulkan pertumbuhan atau hubungan sebab-akibat.

## Cara Jalankan di Lokal

Unduh atau klon repositori, lalu buka terminal di folder yang memuat `index.html`. Jalankan dengan Python 3.

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Buka [dashboard lokal](http://127.0.0.1:8000/) di browser. Gunakan server lokal agar browser dapat membaca JSON. Tekan **Control + C** untuk menghentikan server.

## Teknologi

- HTML, CSS, dan JavaScript untuk struktur, tampilan responsif, serta interaksi.
- Chart.js untuk enam grafik. Pustaka dan lisensinya tersimpan di `assets/investnusa/`.
- Python dan pandas untuk validasi dan pengolahan dataset.
- Vercel untuk publikasi website statis.

## Anggota

| Nama lengkap | NIM |
|---|---|
| [Nama anggota 1] | [NIM 1] |
| [Nama anggota 2] | [NIM 2] |
| [Nama anggota 3] | [NIM 3] |
| [Nama anggota 4] | [NIM 4] |
| [Nama anggota 5] | [NIM 5] |
