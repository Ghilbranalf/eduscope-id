# EduScope ID — Dashboard Persebaran Sekolah Indonesia (2024/2025)

> Dashboard interaktif yang memvisualisasikan sebaran jumlah sekolah (SD, SMP, SMA, SMK), guru, dan murid di 38 provinsi Indonesia menggunakan data resmi Badan Pusat Statistik (BPS) tahun ajaran 2024/2025.

🌐 Demo: https://eduscope-id.vercel.app *(akan aktif setelah deploy Vercel)*
📦 Repository: https://github.com/Ghilbranalf/eduscope-id

## Isi Dashboard
- Chart 1: Bar Chart (Stacked) — Perbandingan jumlah sekolah per provinsi berdasarkan jenjang (SD, SMP, SMA, SMK) atau status (Negeri vs Swasta)
- Chart 2: Doughnut Chart — Proporsi sekolah Negeri vs Swasta serta proporsi berdasarkan jenjang pendidikan
- Chart 3: Scatter Plot — Hubungan jumlah sekolah dengan jumlah murid atau guru per provinsi, serta perbandingan rasio murid per sekolah dan murid per guru.
- Fitur interaktif: Tooltip detail saat hover, Filter Wilayah/Kepulauan, Filter Jenjang (SD/SMP/SMA/SMK), Mode Top 10 / Semua Provinsi, Toggle sumbu Scatter Plot & Doughnut Chart, Toggle dataset lewat klik legend, serta pencarian tabel provinsi
- Animasi: Animasi entrance Chart.js, Count-up number pada kartu KPI, dan CSS fade-in bertahap (`@keyframes fadeInUp`)

## Sumber Data
- Nama dataset: Jumlah Sekolah, Guru, dan Murid (SD, SMP, SMA, SMK) di Bawah Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi Menurut Provinsi, 2024/2025 (Badan Pusat Statistik / Dapodik — 38 Provinsi)
- URL sumber:
  - SD: https://www.bps.go.id/id/statistics-table/3/VWtKTmFFbDZaSFJWWVhOYU16WmhaRzlCYlM5Wlp6MDkjMyMwMDAw/jumlah-satuan-pendidikan--kepala-sekolah-dan-pendidik--serta-peserta-didik-sekolah-dasar--sd--di-bawah-kementerian-pendidikan-dasar-dan-menengah-menurut-provinsi.html?year=2024
  - SMP: https://www.bps.go.id/id/statistics-table/3/ZHpkb1ZtcDNZV2RHTlUweVdFZ3JhVkl3Ym1ScVp6MDkjMyMwMDAw/jumlah-satuan-pendidikan--kepala-sekolah-dan-guru--serta-peserta-didik-sekolah-menengah-pertama--smp--di-bawah-kementerian-pendidikan-dasar-dan-menengah-menurut-provinsi.html?year=2024
  - SMA: https://www.bps.go.id/id/statistics-table/3/YTFsRmNubEhOWE5ZTUZsdWVHOHhMMFpPWm5VMFp6MDkjMyMwMDAw/jumlah-satuan-pendidikan--kepala-sekolah-dan-guru--serta-peserta-didik-sekolah-menengah-atas--sma--di-bawah-kementerian-pendidikan-dasar-dan-menengah-menurut-provinsi.html?year=2024
  - SMK: https://www.bps.go.id/id/statistics-table/3/TVU5MFYwMVlaMFJ4ZW5obWJGZHNVMjFpVUhoMlp6MDkjMyMwMDAw/jumlah-satuan-pendidikan--kepala-sekolah-dan-guru--serta-peserta-didik-sekolah-menengah-kejuruan--smk--di-bawah-kementerian-pendidikan-dasar-dan-menengah-menurut-provinsi.html?year=2024

## Cara Jalankan di Lokal
# Jalur A (static):
Buka `index.html` langsung di browser (atau pakai Live Server di VS Code)

## Teknologi
- Chart.js 4.4.4 (visualisasi via CDN)
- HTML5 + CSS3 + JavaScript (Vanilla)
- Vercel (deployment)

## Anggota
- Ghilbran Alfaries Pryma (2311102267)
- Rendi Widya Anggita (2311102278)
- Egi Umar Ferdhika (2311102277)
- Natasya Intan Sukma Jiwanti (2311102279)
- Fadhel Yussie Ramadhan (2311102322)

## Filter dan interaksi

Filter wilayah dan jenjang memperbarui ringkasan, ketiga grafik dan tabel. Grafik batang awalnya menampilkan 10 provinsi teratas. Pilih **Semua provinsi** untuk melihat seluruh hasil. Pada diagram donat, kategori yang disembunyikan berwarna abu-abu. Persentase tetap dihitung dari total sekolah sesuai filter. Perbandingan antarjenjang tersedia saat **Semua jenjang** dipilih.

Pada diagram pencar, pilih **Murid**, **Guru**, atau **Rasio**, lalu arahkan kursor atau ketuk titik untuk memeriksa provinsi. Mode **Rasio** menampilkan murid per sekolah pada sumbu X dan murid per guru pada sumbu Y. Provinsi tanpa sekolah atau guru tidak disertakan dalam mode ini. Rasio gabungan dihitung dari total murid dibagi total guru pada provinsi yang terlihat.

Gunakan tombol legenda untuk mengatur seri yang terlihat pada setiap grafik. Saat metrik diagram pencar berubah, pilihan legenda tetap berlaku dan ringkasan di bawah grafik mengikuti titik yang terlihat. Pencarian hanya berlaku pada tabel. **Atur ulang** mengembalikan semua pengaturan awal.

## Pengujian

Uji data dengan `python qa/data.py` menggunakan Python 3.10 atau lebih baru. Untuk uji browser, gunakan Chrome dan Node.js dengan `npm install --no-save --package-lock=false playwright-core@1.55.0`, lalu jalankan `node qa/dashboard.cjs`. Dashboard memakai Chart.js dan font dari CDN sehingga memerlukan koneksi internet untuk tampilan lengkap.
