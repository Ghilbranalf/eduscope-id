# Draf Laporan (Bab 2 & Bab 5) + Naskah Pembukaan Presentasi

Disiapkan khusus untuk peran **Lead, Data & Deployment**. Tinggal salin ke dokumen laporan (Word/Google Docs → PDF) dan lengkapi bagian bertanda `[...]` setelah URL Vercel aktif.

---

## BAB 2 — DATASET

### 2.1 Sumber dan Nama Resmi Dataset
Dataset yang digunakan dalam dashboard ini merupakan data nyata (bukan data dummy) yang diperoleh secara publik dan resmi dari **Badan Pusat Statistik (BPS)** Republik Indonesia, yang dihimpun dari Data Pokok Pendidikan (Dapodik) Kementerian Pendidikan Dasar dan Menengah untuk **Tahun Ajaran 2024/2025**. Data digabungkan dari empat tabel statistik resmi menurut provinsi:

1. *Jumlah Sekolah, Guru, dan Murid Sekolah Dasar (SD) di Bawah Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi Menurut Provinsi, 2024/2025*  
   URL: `https://www.bps.go.id/id/statistics-table/3/VWtKTmFFbDZaSFJWWVhOYU16WmhaRzlCYlM5Wlp6MDkjMyMwMDAw/jumlah-satuan-pendidikan--kepala-sekolah-dan-pendidik--serta-peserta-didik-sekolah-dasar--sd--di-bawah-kementerian-pendidikan-dasar-dan-menengah-menurut-provinsi.html?year=2024`
2. *Jumlah Sekolah, Guru, dan Murid Sekolah Menengah Pertama (SMP) di Bawah Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi Menurut Provinsi, 2024/2025*  
   URL: `https://www.bps.go.id/id/statistics-table/3/ZHpkb1ZtcDNZV2RHTlUweVdFZ3JhVkl3Ym1ScVp6MDkjMyMwMDAw/jumlah-satuan-pendidikan--kepala-sekolah-dan-guru--serta-peserta-didik-sekolah-menengah-pertama--smp--di-bawah-kementerian-pendidikan-dasar-dan-menengah-menurut-provinsi.html?year=2024`
3. *Jumlah Sekolah, Guru, dan Murid Sekolah Menengah Atas (SMA) di Bawah Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi Menurut Provinsi, 2024/2025*  
   URL: `https://www.bps.go.id/id/statistics-table/3/YTFsRmNubEhOWE5ZTUZsdWVHOHhMMFpPWm5VMFp6MDkjMyMwMDAw/jumlah-satuan-pendidikan--kepala-sekolah-dan-guru--serta-peserta-didik-sekolah-menengah-atas--sma--di-bawah-kementerian-pendidikan-dasar-dan-menengah-menurut-provinsi.html?year=2024`
4. *Jumlah Sekolah, Guru, dan Murid Sekolah Menengah Kejuruan (SMK) di Bawah Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi Menurut Provinsi, 2024/2025*  
   URL: `https://www.bps.go.id/id/statistics-table/3/TVU5MFYwMVlaMFJ4ZW5obWJGZHNVMjFpVUhoMlp6MDkjMyMwMDAw/jumlah-satuan-pendidikan--kepala-sekolah-dan-guru--serta-peserta-didik-sekolah-menengah-kejuruan--smk--di-bawah-kementerian-pendidikan-dasar-dan-menengah-menurut-provinsi.html?year=2024`

### 2.2 Jumlah Baris dan Proses Pembersihan Data
Dataset akhir terdiri dari **38 baris data** yang mewakili seluruh **38 provinsi di Indonesia** (termasuk provinsi pemekaran di Papua), jauh melampaui batas minimal 10 baris data. Tahapan pengolahan data yang dilakukan:
1. Mengunduh 4 file tabel resmi dalam format Excel (`.xlsx`) dari portal `bps.go.id`.
2. Menghapus baris ringkasan agregat `"Indonesia"` agar tidak mengganggu skala visualisasi perbandingan antarprovinsi.
3. Menggabungkan data keempat jenjang (SD, SMP, SMA, SMK) berdasarkan kesamaan nama provinsi serta memverifikasi bahwa jumlah `Negeri + Swasta = Total` pada setiap provinsi dan total 38 provinsi identik dengan angka total nasional resmi BPS (total **221.132 sekolah**, **3.060.060 guru**, dan **44.568.526 murid**).
4. Menambahkan kolom pengelompokan wilayah kepulauan (`pulau`) dan mengonversi dataset bersih ke dalam struktur array objek JavaScript (`const dataSekolah`) pada file `app.js` agar dapat langsung digunakan oleh seluruh chart tanpa memerlukan server database.

### 2.3 Daftar Variabel yang Digunakan

| Nama Variabel | Deskripsi | Tipe Data | Satuan |
| :--- | :--- | :--- | :--- |
| `wilayah` | Nama provinsi di Indonesia (38 provinsi) | Kategorikal | Provinsi |
| `pulau` | Pengelompokan wilayah kepulauan (Jawa, Sumatera, Kalimantan, Sulawesi, Bali & Nusa Tenggara, Maluku & Papua) | Kategorikal | Wilayah |
| `sd`, `smp`, `sma`, `smk` | Jumlah satuan pendidikan per jenjang (Negeri + Swasta) | Numerik | Unit sekolah |
| `totalSekolah` | Total gabungan sekolah jenjang SD hingga SMK | Numerik | Unit sekolah |
| `negeri`, `swasta` | Total sekolah berdasarkan status kepemilikan (Negeri vs Swasta) | Numerik | Unit sekolah |
| `guru` | Total kepala sekolah dan pendidik/guru (SD–SMK) | Numerik | Orang |
| `murid` | Total peserta didik/murid (SD–SMK) | Numerik | Orang |
| `detail.{sd,smp,sma,smk}` | Rincian `negeri`, `swasta`, `guru`, dan `murid` masing-masing jenjang | Objek Numerik | Unit / Orang |

---

## BAB 5 — DEPLOYMENT

### 5.1 Platform Deployment
Dashboard ini di-deploy secara publik menggunakan **Vercel** (`vercel.com`) dengan arsitektur **Frontend Static** (HTML, CSS, Vanilla JavaScript, dan Chart.js melalui CDN). Vercel dipilih karena terintegrasi langsung dengan GitHub (*continuous deployment*), menyediakan sertifikat HTTPS otomatis, mendukung akses cepat dari perangkat laptop maupun smartphone, dan menyediakan paket gratis (*free tier*).

### 5.2 Langkah-Langkah Deployment
1. **Inisialisasi & Publikasi Repository GitHub:** Seluruh source code (`index.html`, `style.css`, `app.js`, `README.md`, `data_pipeline_bps.ipynb`, serta folder bukti `raw_data/`) dikelola menggunakan Git dan diunggah ke repository **publik** GitHub pada URL `https://github.com/Ghilbranalf/eduscope-id`.
2. **Integrasi ke Vercel:** Login ke dashboard Vercel menggunakan akun GitHub, memilih **Add New Project**, lalu mengimpor repository kelompok.
3. **Konfigurasi Build Static:** Karena proyek menggunakan static HTML/CSS/JS tanpa framework build step, pengaturan *Framework Preset* dibiarkan `Other` (Root Directory `./`) lalu klik **Deploy**.
4. **Verifikasi URL Publik:** Setelah proses build selesai, dashboard dapat diakses secara publik melalui URL:
   - **URL Live Dashboard:** `https://eduscope-id.vercel.app` *(sesuaikan jika domain Vercel berbeda)*
   - Setiap kali anggota tim melakukan `git push` ke branch `main` di GitHub, Vercel secara otomatis memperbarui versi live dashboard.
5. **Pengujian Lintas Perangkat:** URL live diuji langsung melalui browser di laptop dan smartphone untuk memastikan seluruh chart, tooltip interaktif, dan animasi berjalan normal tanpa error (bukan `localhost`).

### 5.3 Bukti Screenshot Deployment
*(Tempelkan 2 gambar di bawah ini pada Laporan PDF setelah deploy selesai:)*
- **Gambar 5.1:** Screenshot tampilan dashboard pada browser desktop yang memperlihatkan **address bar URL `https://....vercel.app`** secara jelas.
- **Gambar 5.2:** Screenshot tampilan responsif dashboard pada browser smartphone (HP).

---

## NASKAH SINGKAT PEMBUKAAN PRESENTASI & DEMO LIVE URL (± 1,5–2 MENIT)

1. **Salam & Perkenalan Kelompok:**
   > "Selamat pagi/siang Bapak/Ibu dosen dan teman-teman. Kami dari kelompok [...] yang beranggotakan Ghilbran, Rendi, Egi, Nata, dan Fadhel. Hari ini kami akan mempresentasikan Proyek Akhir Visualisasi Data berupa **Dashboard Interaktif Persebaran Sekolah di Indonesia Tahun Ajaran 2024/2025**."
2. **Pengantar Topik & Sumber Data (Bagian Anda):**
   > "Dashboard ini dibangun menggunakan data resmi **Badan Pusat Statistik (BPS)** tahun ajaran 2024/2025 yang bersumber dari Dapodik, mencakup **38 provinsi** untuk jenjang SD, SMP, SMA, dan SMK—dengan total lebih dari 221 ribu sekolah, 3 juta guru, dan 44,5 juta murid."
3. **Demo Akses Live URL (Bagian Anda):**
   > "Sesuai ketentuan proyek, dashboard ini sudah kami publikasikan di GitHub (`github.com/Ghilbranalf/eduscope-id`) dan di-deploy secara online melalui Vercel. Seperti terlihat di address bar browser, saat ini kami mengakses langsung alamat live `https://eduscope-id.vercel.app`, bukan localhost, dan juga sudah kami uji responsif di HP. Selanjutnya, penjelasan detail visualisasi, interaktivitas, dan insight data akan dilanjutkan oleh rekan saya..."
