// ============================================================================
// DATA RESMI BPS 2024/2025 (38 PROVINSI) — BUKAN DATA DUMMY
// Sumber: Badan Pusat Statistik (bps.go.id) / Dapodik Kemendikdasmen
// ============================================================================

const metadataSumber = {
  nama: "Jumlah Sekolah, Guru, dan Murid (SD, SMP, SMA, SMK) di Bawah Kemendikbudristek Menurut Provinsi, 2024/2025",
  instansi: "Badan Pusat Statistik (BPS)",
  tahunAjaran: "2024/2025",
  jumlahBaris: 38,
  urls: {
    sd: "https://www.bps.go.id/id/statistics-table/3/VWtKTmFFbDZaSFJWWVhOYU16WmhaRzlCYlM5Wlp6MDkjMyMwMDAw/jumlah-satuan-pendidikan--kepala-sekolah-dan-pendidik--serta-peserta-didik-sekolah-dasar--sd--di-bawah-kementerian-pendidikan-dasar-dan-menengah-menurut-provinsi.html?year=2024",
    smp: "https://www.bps.go.id/id/statistics-table/3/ZHpkb1ZtcDNZV2RHTlUweVdFZ3JhVkl3Ym1ScVp6MDkjMyMwMDAw/jumlah-satuan-pendidikan--kepala-sekolah-dan-guru--serta-peserta-didik-sekolah-menengah-pertama--smp--di-bawah-kementerian-pendidikan-dasar-dan-menengah-menurut-provinsi.html?year=2024",
    sma: "https://www.bps.go.id/id/statistics-table/3/YTFsRmNubEhOWE5ZTUZsdWVHOHhMMFpPWm5VMFp6MDkjMyMwMDAw/jumlah-satuan-pendidikan--kepala-sekolah-dan-guru--serta-peserta-didik-sekolah-menengah-atas--sma--di-bawah-kementerian-pendidikan-dasar-dan-menengah-menurut-provinsi.html?year=2024",
    smk: "https://www.bps.go.id/id/statistics-table/3/TVU5MFYwMVlaMFJ4ZW5obWJGZHNVMjFpVUhoMlp6MDkjMyMwMDAw/jumlah-satuan-pendidikan--kepala-sekolah-dan-guru--serta-peserta-didik-sekolah-menengah-kejuruan--smk--di-bawah-kementerian-pendidikan-dasar-dan-menengah-menurut-provinsi.html?year=2024"
  }
};

const dataSekolah = [
  { wilayah: "Aceh", pulau: "Sumatera", sd: 3543, smp: 1328, sma: 543, smk: 224, totalSekolah: 5638, negeri: 4791, swasta: 847, guru: 95922, murid: 898459, detail: { sd: { negeri: 3336, swasta: 207, guru: 49993, murid: 494082 }, smp: { negeri: 906, swasta: 422, guru: 24328, murid: 207964 }, sma: { negeri: 395, swasta: 148, guru: 14302, murid: 141690 }, smk: { negeri: 154, swasta: 70, guru: 7299, murid: 54723 } } },
  { wilayah: "Sumatera Utara", pulau: "Sumatera", sd: 9747, smp: 2709, sma: 1075, smk: 953, totalSekolah: 14484, negeri: 10173, swasta: 4311, guru: 204789, murid: 2810117, detail: { sd: { negeri: 8116, swasta: 1631, guru: 113295, murid: 1496473 }, smp: { negeri: 1340, swasta: 1369, guru: 45871, murid: 625135 }, sma: { negeri: 438, swasta: 637, guru: 24662, murid: 394193 }, smk: { negeri: 279, swasta: 674, guru: 20961, murid: 294316 } } },
  { wilayah: "Sumatera Barat", pulau: "Sumatera", sd: 4219, smp: 865, sma: 345, smk: 216, totalSekolah: 5645, negeri: 4922, swasta: 723, guru: 85493, murid: 1032703, detail: { sd: { negeri: 3892, swasta: 327, guru: 49301, murid: 585597 }, smp: { negeri: 676, swasta: 189, guru: 18146, murid: 204214 }, sma: { negeri: 238, swasta: 107, guru: 10893, murid: 157273 }, smk: { negeri: 116, swasta: 100, guru: 7153, murid: 85619 } } },
  { wilayah: "Riau", pulau: "Sumatera", sd: 3837, smp: 1309, sma: 481, smk: 310, totalSekolah: 5937, negeri: 4581, swasta: 1356, guru: 97500, murid: 1328381, detail: { sd: { negeri: 3232, swasta: 605, guru: 54359, murid: 772873 }, smp: { negeri: 889, swasta: 420, guru: 21916, murid: 269138 }, sma: { negeri: 321, swasta: 160, guru: 12671, murid: 179701 }, smk: { negeri: 139, swasta: 171, guru: 8554, murid: 106669 } } },
  { wilayah: "Jambi", pulau: "Sumatera", sd: 2474, smp: 720, sma: 252, smk: 183, totalSekolah: 3629, negeri: 3132, swasta: 497, guru: 51167, murid: 621888, detail: { sd: { negeri: 2302, swasta: 172, guru: 29088, murid: 367826 }, smp: { negeri: 559, swasta: 161, guru: 11664, murid: 121809 }, sma: { negeri: 163, swasta: 89, guru: 5991, murid: 83894 }, smk: { negeri: 108, swasta: 75, guru: 4424, murid: 48359 } } },
  { wilayah: "Sumatera Selatan", pulau: "Sumatera", sd: 4739, smp: 1463, sma: 620, smk: 315, totalSekolah: 7137, negeri: 5606, swasta: 1531, guru: 112076, murid: 1594923, detail: { sd: { negeri: 4250, swasta: 489, guru: 61446, murid: 883181 }, smp: { negeri: 905, swasta: 558, guru: 26314, murid: 359282 }, sma: { negeri: 330, swasta: 290, guru: 15475, murid: 224907 }, smk: { negeri: 121, swasta: 194, guru: 8841, murid: 127553 } } },
  { wilayah: "Bengkulu", pulau: "Sumatera", sd: 1408, smp: 460, sma: 153, smk: 103, totalSekolah: 2124, negeri: 1844, swasta: 280, guru: 33938, murid: 364334, detail: { sd: { negeri: 1289, swasta: 119, guru: 17697, murid: 194713 }, smp: { negeri: 380, swasta: 80, guru: 8794, murid: 85551 }, sma: { negeri: 110, swasta: 43, guru: 4406, murid: 56495 }, smk: { negeri: 65, swasta: 38, guru: 3041, murid: 27575 } } },
  { wilayah: "Lampung", pulau: "Sumatera", sd: 4742, smp: 1483, sma: 538, smk: 492, totalSekolah: 7255, negeri: 5357, swasta: 1898, guru: 105183, murid: 1476655, detail: { sd: { negeri: 4295, swasta: 447, guru: 57654, murid: 797968 }, smp: { negeri: 710, swasta: 773, guru: 24336, murid: 342821 }, sma: { negeri: 240, swasta: 298, guru: 12524, murid: 181714 }, smk: { negeri: 112, swasta: 380, guru: 10669, murid: 154152 } } },
  { wilayah: "Kepulauan Bangka Belitung", pulau: "Sumatera", sd: 832, smp: 238, sma: 77, smk: 59, totalSekolah: 1206, negeri: 1008, swasta: 198, guru: 17348, murid: 282472, detail: { sd: { negeri: 761, swasta: 71, guru: 9824, murid: 159654 }, smp: { negeri: 164, swasta: 74, guru: 3903, murid: 64771 }, sma: { negeri: 47, swasta: 30, guru: 1905, murid: 33268 }, smk: { negeri: 36, swasta: 23, guru: 1716, murid: 24779 } } },
  { wilayah: "Kepulauan Riau", pulau: "Sumatera", sd: 988, smp: 424, sma: 178, smk: 106, totalSekolah: 1696, negeri: 1053, swasta: 643, guru: 27447, murid: 429903, detail: { sd: { negeri: 683, swasta: 305, guru: 14383, murid: 227824 }, smp: { negeri: 236, swasta: 188, guru: 6558, murid: 102428 }, sma: { negeri: 96, swasta: 82, guru: 3926, murid: 59762 }, smk: { negeri: 38, swasta: 68, guru: 2580, murid: 39889 } } },
  { wilayah: "DKI Jakarta", pulau: "Jawa", sd: 2223, smp: 1068, sma: 504, smk: 556, totalSekolah: 4351, negeri: 1788, swasta: 2563, guru: 82193, murid: 1487375, detail: { sd: { negeri: 1305, swasta: 918, guru: 38987, murid: 746219 }, smp: { negeri: 293, swasta: 775, guru: 19472, murid: 354754 }, sma: { negeri: 117, swasta: 387, guru: 12114, murid: 190143 }, smk: { negeri: 73, swasta: 483, guru: 11620, murid: 196259 } } },
  { wilayah: "Jawa Barat", pulau: "Jawa", sd: 19538, smp: 6051, sma: 1820, smk: 2922, totalSekolah: 30331, negeri: 19775, swasta: 10556, guru: 413539, murid: 8275103, detail: { sd: { negeri: 16980, swasta: 2558, guru: 214568, murid: 4512957 }, smp: { negeri: 1993, swasta: 4058, guru: 97139, murid: 1860764 }, sma: { negeri: 514, swasta: 1306, guru: 44558, murid: 842760 }, smk: { negeri: 288, swasta: 2634, guru: 57274, murid: 1058622 } } },
  { wilayah: "Jawa Tengah", pulau: "Jawa", sd: 18597, smp: 3456, sma: 868, smk: 1547, totalSekolah: 24468, negeri: 19626, swasta: 4842, guru: 308548, murid: 5084125, detail: { sd: { negeri: 17254, swasta: 1343, guru: 167119, murid: 2578683 }, smp: { negeri: 1771, swasta: 1685, guru: 69629, murid: 1218864 }, sma: { negeri: 362, swasta: 506, guru: 26094, murid: 463548 }, smk: { negeri: 239, swasta: 1308, guru: 45706, murid: 823030 } } },
  { wilayah: "DI Yogyakarta", pulau: "Jawa", sd: 1841, smp: 453, sma: 175, smk: 207, totalSekolah: 2676, negeri: 1751, swasta: 925, guru: 39201, murid: 550664, detail: { sd: { negeri: 1418, swasta: 423, guru: 20181, murid: 266274 }, smp: { negeri: 214, swasta: 239, guru: 8734, murid: 131191 }, sma: { negeri: 69, swasta: 106, guru: 4124, murid: 62739 }, smk: { negeri: 50, swasta: 157, guru: 6162, murid: 90460 } } },
  { wilayah: "Jawa Timur", pulau: "Jawa", sd: 18975, smp: 5048, sma: 1516, smk: 2160, totalSekolah: 27699, negeri: 19321, swasta: 8378, guru: 345454, murid: 5089304, detail: { sd: { negeri: 16864, swasta: 2111, guru: 181940, murid: 2501792 }, smp: { negeri: 1737, swasta: 3311, guru: 79888, murid: 1242211 }, sma: { negeri: 421, swasta: 1095, guru: 34987, murid: 559314 }, smk: { negeri: 299, swasta: 1861, guru: 48639, murid: 785987 } } },
  { wilayah: "Banten", pulau: "Jawa", sd: 4652, smp: 1622, sma: 610, smk: 737, totalSekolah: 7621, negeri: 4688, swasta: 2933, guru: 109446, murid: 2161816, detail: { sd: { negeri: 3853, swasta: 799, guru: 58652, murid: 1222771 }, smp: { negeri: 576, swasta: 1046, guru: 23979, murid: 454206 }, sma: { negeri: 161, swasta: 449, guru: 12734, murid: 228932 }, smk: { negeri: 98, swasta: 639, guru: 14081, murid: 255907 } } },
  { wilayah: "Bali", pulau: "Bali & Nusa Tenggara", sd: 2407, smp: 402, sma: 161, smk: 169, totalSekolah: 3139, negeri: 2676, swasta: 463, guru: 48460, murid: 758331, detail: { sd: { negeri: 2251, swasta: 156, guru: 25803, murid: 382494 }, smp: { negeri: 277, swasta: 125, guru: 11110, murid: 188999 }, sma: { negeri: 90, swasta: 71, guru: 5893, murid: 92205 }, smk: { negeri: 58, swasta: 111, guru: 5654, murid: 94633 } } },
  { wilayah: "Nusa Tenggara Barat", pulau: "Bali & Nusa Tenggara", sd: 3352, smp: 1093, sma: 378, smk: 341, totalSekolah: 5164, negeri: 3864, swasta: 1300, guru: 87436, murid: 898221, detail: { sd: { negeri: 3008, swasta: 344, guru: 46093, murid: 517585 }, smp: { negeri: 606, swasta: 487, guru: 22959, murid: 180567 }, sma: { negeri: 150, swasta: 228, guru: 10149, murid: 121665 }, smk: { negeri: 100, swasta: 241, guru: 8235, murid: 78404 } } },
  { wilayah: "Nusa Tenggara Timur", pulau: "Bali & Nusa Tenggara", sd: 5247, smp: 1858, sma: 618, smk: 355, totalSekolah: 8078, negeri: 5386, swasta: 2692, guru: 115715, murid: 1259365, detail: { sd: { negeri: 3415, swasta: 1832, guru: 56753, murid: 653369 }, smp: { negeri: 1396, swasta: 462, guru: 32379, murid: 307979 }, sma: { negeri: 397, swasta: 221, guru: 17083, murid: 200800 }, smk: { negeri: 178, swasta: 177, guru: 9500, murid: 97217 } } },
  { wilayah: "Kalimantan Barat", pulau: "Kalimantan", sd: 4455, smp: 1388, sma: 483, smk: 235, totalSekolah: 6561, negeri: 5588, swasta: 973, guru: 72385, murid: 1003734, detail: { sd: { negeri: 4139, swasta: 316, guru: 41287, murid: 558189 }, smp: { negeri: 1037, swasta: 351, guru: 17147, murid: 235434 }, sma: { negeri: 292, swasta: 191, guru: 8996, murid: 134647 }, smk: { negeri: 120, swasta: 115, guru: 4955, murid: 75464 } } },
  { wilayah: "Kalimantan Tengah", pulau: "Kalimantan", sd: 2653, smp: 877, sma: 248, smk: 139, totalSekolah: 3917, negeri: 3407, swasta: 510, guru: 46387, murid: 480362, detail: { sd: { negeri: 2412, swasta: 241, guru: 27080, murid: 276425 }, smp: { negeri: 719, swasta: 158, guru: 10831, murid: 107163 }, sma: { negeri: 182, swasta: 66, guru: 5278, murid: 63946 }, smk: { negeri: 94, swasta: 45, guru: 3198, murid: 32828 } } },
  { wilayah: "Kalimantan Selatan", pulau: "Kalimantan", sd: 2923, smp: 633, sma: 210, smk: 126, totalSekolah: 3892, negeri: 3466, swasta: 426, guru: 49274, murid: 593109, detail: { sd: { negeri: 2737, swasta: 186, guru: 30414, murid: 351065 }, smp: { negeri: 522, swasta: 111, guru: 9659, murid: 114931 }, sma: { negeri: 143, swasta: 67, guru: 5052, murid: 70031 }, smk: { negeri: 64, swasta: 62, guru: 4149, murid: 57082 } } },
  { wilayah: "Kalimantan Timur", pulau: "Kalimantan", sd: 1944, smp: 717, sma: 241, smk: 216, totalSekolah: 3118, negeri: 2357, swasta: 761, guru: 49391, murid: 757789, detail: { sd: { negeri: 1664, swasta: 280, guru: 27106, murid: 423089 }, smp: { negeri: 459, swasta: 258, guru: 11291, murid: 165482 }, sma: { negeri: 146, swasta: 95, guru: 5582, murid: 84600 }, smk: { negeri: 88, swasta: 128, guru: 5412, murid: 84618 } } },
  { wilayah: "Kalimantan Utara", pulau: "Kalimantan", sd: 486, smp: 198, sma: 71, smk: 34, totalSekolah: 789, negeri: 665, swasta: 124, guru: 11574, murid: 144639, detail: { sd: { negeri: 437, swasta: 49, guru: 6203, murid: 80728 }, smp: { negeri: 157, swasta: 41, guru: 2967, murid: 33477 }, sma: { negeri: 49, swasta: 22, guru: 1496, murid: 19873 }, smk: { negeri: 22, swasta: 12, guru: 908, murid: 10561 } } },
  { wilayah: "Sulawesi Utara", pulau: "Sulawesi", sd: 2210, smp: 734, sma: 229, smk: 192, totalSekolah: 3365, negeri: 2042, swasta: 1323, guru: 39344, murid: 421417, detail: { sd: { negeri: 1349, swasta: 861, guru: 20426, murid: 219779 }, smp: { negeri: 478, swasta: 256, guru: 10322, murid: 96640 }, sma: { negeri: 121, swasta: 108, guru: 4583, murid: 62663 }, smk: { negeri: 94, swasta: 98, guru: 4013, murid: 42335 } } },
  { wilayah: "Sulawesi Tengah", pulau: "Sulawesi", sd: 2949, smp: 883, sma: 238, smk: 183, totalSekolah: 4253, negeri: 3695, swasta: 558, guru: 52472, murid: 549125, detail: { sd: { negeri: 2676, swasta: 273, guru: 30039, murid: 316120 }, smp: { negeri: 735, swasta: 148, guru: 12548, murid: 112565 }, sma: { negeri: 177, swasta: 61, guru: 5895, murid: 79583 }, smk: { negeri: 107, swasta: 76, guru: 3990, murid: 40857 } } },
  { wilayah: "Sulawesi Selatan", pulau: "Sulawesi", sd: 6452, smp: 1731, sma: 611, smk: 406, totalSekolah: 9200, negeri: 7845, swasta: 1355, guru: 127258, murid: 1560461, detail: { sd: { negeri: 6071, swasta: 381, guru: 71024, murid: 879256 }, smp: { negeri: 1269, swasta: 462, guru: 30050, murid: 336598 }, sma: { negeri: 337, swasta: 274, guru: 15995, murid: 228582 }, smk: { negeri: 168, swasta: 238, guru: 10189, murid: 116025 } } },
  { wilayah: "Sulawesi Tenggara", pulau: "Sulawesi", sd: 2352, smp: 795, sma: 318, smk: 170, totalSekolah: 3635, negeri: 3321, swasta: 314, guru: 58470, murid: 537403, detail: { sd: { negeri: 2265, swasta: 87, guru: 29517, murid: 296736 }, smp: { negeri: 699, swasta: 96, guru: 15087, murid: 114968 }, sma: { negeri: 254, swasta: 64, guru: 9333, murid: 92959 }, smk: { negeri: 103, swasta: 67, guru: 4533, murid: 32740 } } },
  { wilayah: "Gorontalo", pulau: "Sulawesi", sd: 933, smp: 344, sma: 71, smk: 59, totalSekolah: 1407, negeri: 1312, swasta: 95, guru: 16897, murid: 195684, detail: { sd: { negeri: 897, swasta: 36, guru: 8732, murid: 108371 }, smp: { negeri: 313, swasta: 31, guru: 4412, murid: 40840 }, sma: { negeri: 62, swasta: 9, guru: 2020, murid: 31284 }, smk: { negeri: 40, swasta: 19, guru: 1733, murid: 15189 } } },
  { wilayah: "Sulawesi Barat", pulau: "Sulawesi", sd: 1328, smp: 382, sma: 93, smk: 128, totalSekolah: 1931, negeri: 1752, swasta: 179, guru: 26079, murid: 248885, detail: { sd: { negeri: 1296, swasta: 32, guru: 15160, murid: 143447 }, smp: { negeri: 319, swasta: 63, guru: 5890, murid: 51538 }, sma: { negeri: 77, swasta: 16, guru: 2480, murid: 30354 }, smk: { negeri: 60, swasta: 68, guru: 2549, murid: 23546 } } },
  { wilayah: "Maluku", pulau: "Maluku & Papua", sd: 1836, smp: 705, sma: 292, smk: 121, totalSekolah: 2954, negeri: 2160, swasta: 794, guru: 40040, murid: 383581, detail: { sd: { negeri: 1299, swasta: 537, guru: 19210, murid: 204195 }, smp: { negeri: 561, swasta: 144, guru: 11434, murid: 89840 }, sma: { negeri: 216, swasta: 76, guru: 6643, murid: 68779 }, smk: { negeri: 84, swasta: 37, guru: 2753, murid: 20767 } } },
  { wilayah: "Maluku Utara", pulau: "Maluku & Papua", sd: 1318, smp: 523, sma: 225, smk: 151, totalSekolah: 2217, negeri: 1698, swasta: 519, guru: 27122, murid: 263618, detail: { sd: { negeri: 1116, swasta: 202, guru: 13696, murid: 140691 }, smp: { negeri: 380, swasta: 143, guru: 7324, murid: 58940 }, sma: { negeri: 139, swasta: 86, guru: 4037, murid: 45583 }, smk: { negeri: 63, swasta: 88, guru: 2065, murid: 18404 } } },
  { wilayah: "Papua Barat", pulau: "Maluku & Papua", sd: 574, smp: 165, sma: 66, smk: 21, totalSekolah: 826, negeri: 599, swasta: 227, guru: 10225, murid: 123796, detail: { sd: { negeri: 412, swasta: 162, guru: 5714, murid: 71311 }, smp: { negeri: 126, swasta: 39, guru: 2476, murid: 28625 }, sma: { negeri: 45, swasta: 21, guru: 1378, murid: 17241 }, smk: { negeri: 16, swasta: 5, guru: 657, murid: 6619 } } },
  { wilayah: "Papua Barat Daya", pulau: "Maluku & Papua", sd: 554, smp: 186, sma: 81, smk: 39, totalSekolah: 860, negeri: 496, swasta: 364, guru: 10357, murid: 109301, detail: { sd: { negeri: 305, swasta: 249, guru: 5450, murid: 60608 }, smp: { negeri: 125, swasta: 61, guru: 2636, murid: 25115 }, sma: { negeri: 50, swasta: 31, guru: 1453, murid: 14647 }, smk: { negeri: 16, swasta: 23, guru: 818, murid: 8931 } } },
  { wilayah: "Papua", pulau: "Maluku & Papua", sd: 850, smp: 276, sma: 118, smk: 49, totalSekolah: 1293, negeri: 808, swasta: 485, guru: 15593, murid: 216954, detail: { sd: { negeri: 515, swasta: 335, guru: 7889, murid: 117912 }, smp: { negeri: 196, swasta: 80, guru: 4016, murid: 51648 }, sma: { negeri: 62, swasta: 56, guru: 2396, murid: 34054 }, smk: { negeri: 35, swasta: 14, guru: 1292, murid: 13340 } } },
  { wilayah: "Papua Selatan", pulau: "Maluku & Papua", sd: 618, smp: 132, sma: 40, smk: 25, totalSekolah: 815, negeri: 517, swasta: 298, guru: 8377, murid: 146735, detail: { sd: { negeri: 377, swasta: 241, guru: 4666, murid: 96839 }, smp: { negeri: 95, swasta: 37, guru: 2091, murid: 29093 }, sma: { negeri: 24, swasta: 16, guru: 926, murid: 13821 }, smk: { negeri: 21, swasta: 4, guru: 694, murid: 6982 } } },
  { wilayah: "Papua Tengah", pulau: "Maluku & Papua", sd: 560, smp: 171, sma: 60, smk: 54, totalSekolah: 845, negeri: 444, swasta: 401, guru: 10129, murid: 216195, detail: { sd: { negeri: 295, swasta: 265, guru: 5539, murid: 144567 }, smp: { negeri: 101, swasta: 70, guru: 2487, murid: 42782 }, sma: { negeri: 31, swasta: 29, guru: 1089, murid: 17624 }, smk: { negeri: 17, swasta: 37, guru: 1014, murid: 11222 } } },
  { wilayah: "Papua Pegunungan", pulau: "Maluku & Papua", sd: 678, smp: 208, sma: 68, smk: 22, totalSekolah: 976, negeri: 734, swasta: 242, guru: 7831, murid: 211599, detail: { sd: { negeri: 518, swasta: 160, guru: 4576, murid: 146769 }, smp: { negeri: 157, swasta: 51, guru: 2093, murid: 45176 }, sma: { negeri: 47, swasta: 21, guru: 887, murid: 14893 }, smk: { negeri: 12, swasta: 10, guru: 275, murid: 4761 } } }
];

// ============================================================================
// KONFIGURASI WARNA & FORMATTER
// ============================================================================

const COLORS = {
  sd: "#1d4ed8",
  smp: "#0d9488",
  sma: "#d97706",
  smk: "#4f46e5",
  negeri: "#1d4ed8",
  swasta: "#f59e0b",
  pulau: {
    "Jawa": "#1d4ed8",
    "Sumatera": "#0d9488",
    "Kalimantan": "#d97706",
    "Sulawesi": "#7c3aed",
    "Bali & Nusa Tenggara": "#db2777",
    "Maluku & Papua": "#059669"
  }
};

const fmtNumber = new Intl.NumberFormat("id-ID");
const fmtDecimal = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 1 });

function formatAngka(n) {
  return fmtNumber.format(Math.round(n));
}

// State UI
const state = {
  pulau: "ALL",
  jenjang: "ALL",
  limit: "10",
  doughnutMode: "status",
  scatterY: "murid",
  search: ""
};

let barChartInstance = null;
let doughnutChartInstance = null;
let scatterChartInstance = null;

// ============================================================================
// HELPER METRIK BERDASARKAN FILTER JENJANG
// ============================================================================

function getMetrics(row, jenjang) {
  if (jenjang === "ALL") {
    return {
      sekolah: row.totalSekolah,
      negeri: row.negeri,
      swasta: row.swasta,
      guru: row.guru,
      murid: row.murid
    };
  }
  const d = row.detail[jenjang];
  return {
    sekolah: row[jenjang],
    negeri: d.negeri,
    swasta: d.swasta,
    guru: d.guru,
    murid: d.murid
  };
}

function getFilteredRows() {
  return dataSekolah.filter((row) => state.pulau === "ALL" || row.pulau === state.pulau);
}

// ============================================================================
// ANIMASI COUNT-UP KPI (MINGGU 13)
// ============================================================================

function animateCount(element, targetValue, isPercent = false) {
  const duration = 650;
  const startTime = performance.now();

  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = targetValue * eased;

    if (isPercent) {
      element.textContent = `${fmtDecimal.format(current)}%`;
    } else {
      element.textContent = formatAngka(current);
    }

    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  }

  requestAnimationFrame(tick);
}

function updateKPIs(rows) {
  let totalSekolah = 0;
  let totalNegeri = 0;
  let totalSwasta = 0;
  let totalGuru = 0;
  let totalMurid = 0;

  rows.forEach((row) => {
    const m = getMetrics(row, state.jenjang);
    totalSekolah += m.sekolah;
    totalNegeri += m.negeri;
    totalSwasta += m.swasta;
    totalGuru += m.guru;
    totalMurid += m.murid;
  });

  const persenNegeri = totalSekolah > 0 ? (totalNegeri / totalSekolah) * 100 : 0;
  const rasioMuridGuru = totalGuru > 0 ? totalMurid / totalGuru : 0;

  animateCount(document.getElementById("kpiSekolah"), totalSekolah);
  animateCount(document.getElementById("kpiGuru"), totalGuru);
  animateCount(document.getElementById("kpiMurid"), totalMurid);
  animateCount(document.getElementById("kpiNegeri"), persenNegeri, true);

  const labelJenjang = state.jenjang === "ALL" ? "SD–SMK" : state.jenjang.toUpperCase();
  document.getElementById("kpiSekolahNote").textContent = `${rows.length} provinsi · Jenjang ${labelJenjang}`;
  document.getElementById("kpiGuruNote").textContent = `Rata-rata ${fmtDecimal.format(totalGuru / Math.max(totalSekolah, 1))} guru/sekolah`;
  document.getElementById("kpiMuridNote").textContent = `Rata-rata ${fmtDecimal.format(totalMurid / Math.max(totalSekolah, 1))} murid/sekolah`;
  document.getElementById("kpiRasioNote").textContent = `Swasta ${fmtDecimal.format(100 - persenNegeri)}% · Rasio ${fmtDecimal.format(rasioMuridGuru)} murid/guru`;
}

// ============================================================================
// CHART 1: BAR CHART PERBANDINGAN JUMLAH SEKOLAH PER PROVINSI
// ============================================================================

function renderBarChart(rows) {
  const sorted = [...rows].sort(
    (a, b) => getMetrics(b, state.jenjang).sekolah - getMetrics(a, state.jenjang).sekolah
  );
  const displayed = state.limit === "10" ? sorted.slice(0, 10) : sorted;
  const labels = displayed.map((r) => r.wilayah);

  let datasets;
  if (state.jenjang === "ALL") {
    datasets = [
      { label: "SD", data: displayed.map((r) => r.sd), backgroundColor: COLORS.sd, borderRadius: 3 },
      { label: "SMP", data: displayed.map((r) => r.smp), backgroundColor: COLORS.smp, borderRadius: 3 },
      { label: "SMA", data: displayed.map((r) => r.sma), backgroundColor: COLORS.sma, borderRadius: 3 },
      { label: "SMK", data: displayed.map((r) => r.smk), backgroundColor: COLORS.smk, borderRadius: 3 }
    ];
  } else {
    const labelJ = state.jenjang.toUpperCase();
    datasets = [
      {
        label: `${labelJ} Negeri`,
        data: displayed.map((r) => r.detail[state.jenjang].negeri),
        backgroundColor: COLORS.negeri,
        borderRadius: 3
      },
      {
        label: `${labelJ} Swasta`,
        data: displayed.map((r) => r.detail[state.jenjang].swasta),
        backgroundColor: COLORS.swasta,
        borderRadius: 3
      }
    ];
  }

  if (barChartInstance) barChartInstance.destroy();

  const ctx = document.getElementById("barChart").getContext("2d");
  barChartInstance = new Chart(ctx, {
    type: "bar",
    data: { labels, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 750 },
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          labels: { usePointStyle: true, boxWidth: 10, padding: 14 }
        },
        tooltip: {
          callbacks: {
            label: (ctx) => `${ctx.dataset.label}: ${formatAngka(ctx.parsed.y)} sekolah`,
            footer: (items) => {
              const total = items.reduce((acc, it) => acc + it.parsed.y, 0);
              return `Total: ${formatAngka(total)} sekolah`;
            }
          }
        }
      },
      scales: {
        x: {
          stacked: true,
          grid: { display: false },
          ticks: { maxRotation: 45, minRotation: 0, font: { size: 11 } }
        },
        y: {
          stacked: true,
          beginAtZero: true,
          ticks: { callback: (val) => formatAngka(val) },
          title: { display: true, text: "Jumlah Sekolah" }
        }
      }
    }
  });
}

// ============================================================================
// CHART 2: DOUGHNUT CHART PROPORSI STATUS (NEGERI/SWASTA) ATAU JENJANG
// ============================================================================

function renderDoughnutChart(rows) {
  let labels, values, colors;

  if (state.doughnutMode === "status") {
    let negeri = 0;
    let swasta = 0;
    rows.forEach((r) => {
      const m = getMetrics(r, state.jenjang);
      negeri += m.negeri;
      swasta += m.swasta;
    });
    labels = ["Sekolah Negeri", "Sekolah Swasta"];
    values = [negeri, swasta];
    colors = [COLORS.negeri, COLORS.swasta];
  } else {
    const sum = (key) => rows.reduce((acc, r) => acc + r[key], 0);
    labels = ["SD", "SMP", "SMA", "SMK"];
    values = [sum("sd"), sum("smp"), sum("sma"), sum("smk")];
    colors = [COLORS.sd, COLORS.smp, COLORS.sma, COLORS.smk];
  }

  const grandTotal = values.reduce((a, b) => a + b, 0);

  if (doughnutChartInstance) doughnutChartInstance.destroy();

  const ctx = document.getElementById("doughnutChart").getContext("2d");
  doughnutChartInstance = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels,
      datasets: [
        {
          data: values,
          backgroundColor: colors,
          borderColor: "#ffffff",
          borderWidth: 2,
          hoverOffset: 8
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "62%",
      animation: { duration: 750 },
      plugins: {
        legend: {
          position: "bottom",
          labels: { usePointStyle: true, padding: 16 }
        },
        tooltip: {
          callbacks: {
            label: (ctx) => {
              const val = ctx.parsed;
              const pct = grandTotal > 0 ? (val / grandTotal) * 100 : 0;
              return `${ctx.label}: ${formatAngka(val)} sekolah (${fmtDecimal.format(pct)}%)`;
            }
          }
        }
      }
    }
  });
}

// ============================================================================
// CHART 3: SCATTER PLOT HUBUNGAN JUMLAH SEKOLAH VS MURID / GURU
// ============================================================================

function renderScatterChart(rows) {
  const byPulau = {};
  rows.forEach((r) => {
    const m = getMetrics(r, state.jenjang);
    if (!byPulau[r.pulau]) byPulau[r.pulau] = [];
    byPulau[r.pulau].push({
      x: m.sekolah,
      y: state.scatterY === "murid" ? m.murid : m.guru,
      wilayah: r.wilayah,
      pulau: r.pulau,
      sekolah: m.sekolah,
      guru: m.guru,
      murid: m.murid
    });
  });

  const datasets = Object.entries(byPulau).map(([pulau, points]) => ({
    label: pulau,
    data: points,
    backgroundColor: COLORS.pulau[pulau] || "#334155",
    pointRadius: 6,
    pointHoverRadius: 9
  }));

  const yTitle = state.scatterY === "murid" ? "Jumlah Murid" : "Jumlah Guru";

  if (scatterChartInstance) scatterChartInstance.destroy();

  const ctx = document.getElementById("scatterChart").getContext("2d");
  scatterChartInstance = new Chart(ctx, {
    type: "scatter",
    data: { datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 750 },
      plugins: {
        legend: {
          position: "bottom",
          labels: { usePointStyle: true, boxWidth: 9, padding: 12, font: { size: 11 } }
        },
        tooltip: {
          callbacks: {
            title: (items) => items[0]?.raw?.wilayah || "",
            label: (ctx) => {
              const p = ctx.raw;
              const rasio = p.guru > 0 ? p.murid / p.guru : 0;
              return [
                `Wilayah: ${p.pulau}`,
                `Sekolah: ${formatAngka(p.sekolah)}`,
                `Guru: ${formatAngka(p.guru)}`,
                `Murid: ${formatAngka(p.murid)}`,
                `Rasio Murid/Guru: ${fmtDecimal.format(rasio)}`
              ];
            }
          }
        }
      },
      scales: {
        x: {
          beginAtZero: true,
          title: { display: true, text: "Jumlah Sekolah" },
          ticks: { callback: (val) => formatAngka(val) }
        },
        y: {
          beginAtZero: true,
          title: { display: true, text: yTitle },
          ticks: {
            callback: (val) =>
              val >= 1_000_000
                ? `${fmtDecimal.format(val / 1_000_000)} jt`
                : val >= 1_000
                  ? `${fmtDecimal.format(val / 1_000)} rb`
                  : formatAngka(val)
          }
        }
      }
    }
  });
}

// ============================================================================
// TABEL DATA PROVINSI
// ============================================================================

function renderTable(rows) {
  const query = state.search.trim().toLowerCase();
  const filtered = rows
    .filter((r) => !query || r.wilayah.toLowerCase().includes(query) || r.pulau.toLowerCase().includes(query))
    .sort((a, b) => b.totalSekolah - a.totalSekolah);

  document.getElementById("tableCount").textContent = `Menampilkan ${filtered.length} dari ${rows.length} provinsi`;

  const tbody = document.getElementById("tableBody");
  tbody.innerHTML = filtered
    .map(
      (r) => `
      <tr>
        <td><strong>${r.wilayah}</strong></td>
        <td>${r.pulau}</td>
        <td class="num">${formatAngka(r.sd)}</td>
        <td class="num">${formatAngka(r.smp)}</td>
        <td class="num">${formatAngka(r.sma)}</td>
        <td class="num">${formatAngka(r.smk)}</td>
        <td class="num"><strong>${formatAngka(r.totalSekolah)}</strong></td>
        <td class="num">${formatAngka(r.negeri)}</td>
        <td class="num">${formatAngka(r.swasta)}</td>
        <td class="num">${formatAngka(r.guru)}</td>
        <td class="num">${formatAngka(r.murid)}</td>
      </tr>`
    )
    .join("");
}

// ============================================================================
// RENDER UTAMA & EVENT LISTENERS
// ============================================================================

function updateDashboard() {
  const rows = getFilteredRows();
  updateKPIs(rows);
  renderBarChart(rows);
  renderDoughnutChart(rows);
  renderScatterChart(rows);
  renderTable(rows);
}

document.addEventListener("DOMContentLoaded", () => {
  const filterPulau = document.getElementById("filterPulau");
  const filterJenjang = document.getElementById("filterJenjang");
  const filterLimit = document.getElementById("filterLimit");
  const btnReset = document.getElementById("btnReset");
  const searchProvinsi = document.getElementById("searchProvinsi");

  filterPulau.addEventListener("change", (e) => {
    state.pulau = e.target.value;
    updateDashboard();
  });

  filterJenjang.addEventListener("change", (e) => {
    state.jenjang = e.target.value;
    updateDashboard();
  });

  filterLimit.addEventListener("change", (e) => {
    state.limit = e.target.value;
    updateDashboard();
  });

  btnReset.addEventListener("click", () => {
    state.pulau = "ALL";
    state.jenjang = "ALL";
    state.limit = "10";
    state.search = "";
    filterPulau.value = "ALL";
    filterJenjang.value = "ALL";
    filterLimit.value = "10";
    searchProvinsi.value = "";
    updateDashboard();
  });

  searchProvinsi.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderTable(getFilteredRows());
  });

  document.querySelectorAll("[data-doughnut-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-doughnut-mode]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.doughnutMode = btn.dataset.doughnutMode;
      renderDoughnutChart(getFilteredRows());
    });
  });

  document.querySelectorAll("[data-scatter-y]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-scatter-y]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.scatterY = btn.dataset.scatterY;
      renderScatterChart(getFilteredRows());
    });
  });

  updateDashboard();
});
