# Catatan Dataset untuk Bab 2 Laporan & Footer Web

Dokumen ini merangkum seluruh informasi dataset nyata yang digunakan pada Proyek Akhir **Dashboard Persebaran Sekolah Indonesia (2024/2025)**.

## 1. Nama Resmi Dataset
Data digabungkan dari 4 tabel statistik resmi **Badan Pusat Statistik (BPS)** (bersumber dari Data Pokok Pendidikan / Dapodik Kemendikdasmen) untuk **Tahun Ajaran 2024/2025**:

1. **SD:** *Jumlah Sekolah, Guru, dan Murid Sekolah Dasar (SD) di Bawah Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi Menurut Provinsi, 2024/2025*
2. **SMP:** *Jumlah Sekolah, Guru, dan Murid Sekolah Menengah Pertama (SMP) di Bawah Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi Menurut Provinsi, 2024/2025*
3. **SMA:** *Jumlah Sekolah, Guru, dan Murid Sekolah Menengah Atas (SMA) di Bawah Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi Menurut Provinsi, 2024/2025*
4. **SMK:** *Jumlah Sekolah, Guru, dan Murid Sekolah Menengah Kejuruan (SMK) di Bawah Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi Menurut Provinsi, 2024/2025*

## 2. URL Lengkap Sumber Resmi
- **SD:** `https://www.bps.go.id/id/statistics-table/3/VWtKTmFFbDZaSFJWWVhOYU16WmhaRzlCYlM5Wlp6MDkjMyMwMDAw/jumlah-satuan-pendidikan--kepala-sekolah-dan-pendidik--serta-peserta-didik-sekolah-dasar--sd--di-bawah-kementerian-pendidikan-dasar-dan-menengah-menurut-provinsi.html?year=2024`
- **SMP:** `https://www.bps.go.id/id/statistics-table/3/ZHpkb1ZtcDNZV2RHTlUweVdFZ3JhVkl3Ym1ScVp6MDkjMyMwMDAw/jumlah-satuan-pendidikan--kepala-sekolah-dan-guru--serta-peserta-didik-sekolah-menengah-pertama--smp--di-bawah-kementerian-pendidikan-dasar-dan-menengah-menurut-provinsi.html?year=2024`
- **SMA:** `https://www.bps.go.id/id/statistics-table/3/YTFsRmNubEhOWE5ZTUZsdWVHOHhMMFpPWm5VMFp6MDkjMyMwMDAw/jumlah-satuan-pendidikan--kepala-sekolah-dan-guru--serta-peserta-didik-sekolah-menengah-atas--sma--di-bawah-kementerian-pendidikan-dasar-dan-menengah-menurut-provinsi.html?year=2024`
- **SMK:** `https://www.bps.go.id/id/statistics-table/3/TVU5MFYwMVlaMFJ4ZW5obWJGZHNVMjFpVUhoMlp6MDkjMyMwMDAw/jumlah-satuan-pendidikan--kepala-sekolah-dan-guru--serta-peserta-didik-sekolah-menengah-kejuruan--smk--di-bawah-kementerian-pendidikan-dasar-dan-menengah-menurut-provinsi.html?year=2024`

## 3. Jumlah Baris & Proses Pembersihan Data
- **Jumlah baris data utama:** **38 baris** (mewakili seluruh 38 provinsi di Indonesia, termasuk provinsi pemekaran Papua Barat Daya, Papua Selatan, Papua Tengah, dan Papua Pegunungan).
- **Proses pembersihan:**
  1. Mengunduh 4 file Excel mentah (`.xlsx`) resmi dari BPS (tersimpan di folder `raw_data/`).
  2. Menghapus baris agregat `"Indonesia"` dari array chart agar tidak mendistorsi skala perbandingan antarprovinsi.
  3. Menggabungkan 4 jenjang (SD, SMP, SMA, SMK) berdasarkan nama provinsi yang identik, lalu memverifikasi secara matematis bahwa `Negeri + Swasta = Total` di tiap provinsi dan `Jumlah 38 Provinsi = Total Nasional BPS` pada seluruh kolom.
  4. Menambahkan atribut pengelompokan wilayah/kepulauan (`pulau`) untuk mendukung fitur filter interaktif.

## 4. Daftar Variabel / Kolom & Satuan

| Variabel | Deskripsi | Tipe Data | Satuan |
| :--- | :--- | :--- | :--- |
| `wilayah` | Nama provinsi di Indonesia (38 provinsi) | Kategorikal (String) | Provinsi |
| `pulau` | Pengelompokan wilayah/kepulauan (Jawa, Sumatera, Kalimantan, Sulawesi, Bali & Nusa Tenggara, Maluku & Papua) | Kategorikal (String) | Wilayah |
| `sd` | Jumlah sekolah jenjang Sekolah Dasar (Negeri + Swasta) | Numerik (Integer) | Unit sekolah |
| `smp` | Jumlah sekolah jenjang Sekolah Menengah Pertama (Negeri + Swasta) | Numerik (Integer) | Unit sekolah |
| `sma` | Jumlah sekolah jenjang Sekolah Menengah Atas (Negeri + Swasta) | Numerik (Integer) | Unit sekolah |
| `smk` | Jumlah sekolah jenjang Sekolah Menengah Kejuruan (Negeri + Swasta) | Numerik (Integer) | Unit sekolah |
| `totalSekolah` | Total gabungan sekolah SD + SMP + SMA + SMK | Numerik (Integer) | Unit sekolah |
| `negeri` | Total sekolah berstatus Negeri (SD–SMK) | Numerik (Integer) | Unit sekolah |
| `swasta` | Total sekolah berstatus Swasta (SD–SMK) | Numerik (Integer) | Unit sekolah |
| `guru` | Total kepala sekolah dan pendidik/guru (SD–SMK, Negeri + Swasta) | Numerik (Integer) | Orang |
| `murid` | Total peserta didik/murid (SD–SMK, Negeri + Swasta) | Numerik (Integer) | Orang |
| `detail.{sd,smp,sma,smk}` | Rincian `negeri`, `swasta`, `guru`, dan `murid` per masing-masing jenjang | Objek (Integer) | Unit sekolah / Orang |

## 5. Ringkasan Angka Nasional Terverifikasi (2024/2025)
- **Total Sekolah (SD–SMK):** 221.132 unit (Negeri: 164.248 / 74,3% · Swasta: 56.884 / 25,7%)
  - SD: 149.034 | SMP: 43.098 | SMA: 14.675 | SMK: 14.325
- **Total Guru:** 3.060.060 orang
- **Total Murid:** 44.568.526 orang
- **3 Provinsi dengan Jumlah Sekolah Terbanyak:**
  1. Jawa Barat: 30.331 sekolah (8.275.103 murid)
  2. Jawa Timur: 27.699 sekolah (5.089.304 murid)
  3. Jawa Tengah: 24.468 sekolah (5.084.125 murid)
