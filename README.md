# EduScope ID — Dashboard Persebaran Sekolah Indonesia (2024/2025)

> Dashboard interaktif yang memvisualisasikan sebaran jumlah sekolah (SD, SMP, SMA, SMK), guru, dan murid di 38 provinsi Indonesia menggunakan data resmi Badan Pusat Statistik (BPS) tahun ajaran 2024/2025.

🌐 Demo: https://eduscope-id.vercel.app *(akan aktif setelah deploy Vercel)*
📦 Repository: https://github.com/Ghilbranalf/eduscope-id

## Isi Dashboard
- Chart 1: Bar Chart (Stacked) — Perbandingan jumlah sekolah per provinsi berdasarkan jenjang (SD, SMP, SMA, SMK) atau status (Negeri vs Swasta)
- Chart 2: Doughnut Chart — Proporsi sekolah Negeri vs Swasta serta proporsi berdasarkan jenjang pendidikan
- Chart 3: Scatter Plot — Hubungan jumlah sekolah dengan jumlah murid atau jumlah guru per provinsi (dikelompokkan per kepulauan)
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
- Egi (NIM)
- Nata (NIM)
- Fadhel (NIM)
