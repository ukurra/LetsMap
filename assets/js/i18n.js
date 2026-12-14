"use strict";
/* ═══════════════════════════════════════════════════════════════════
   Ukurra — dwibahasa (Indonesia / English)

   Teks statis ditandai di HTML dengan atribut:
     data-i18n       → isi teks elemen
     data-i18n-html  → isi HTML elemen (untuk teks bertag <b>)
     data-i18n-ph    → placeholder
     data-i18n-title → title / tooltip
     data-i18n-aria  → aria-label
     data-i18n-alt   → teks alt gambar

   Teks dinamis dari JavaScript dipanggil lewat LMI18n.t('kunci').

   Bahasa Indonesia jadi bawaan karena pasarnya di Indonesia; pengguna
   berbahasa Inggris tinggal menekan sakelar di navbar, dan pilihannya
   diingat di peramban.
   ═══════════════════════════════════════════════════════════════════ */

window.LMI18n = (() => {
  const KEY = "ukurra.lang";

  const DICT = {
    id: {
      /* ── navigasi ── */
      "nav.drone": "Misi Drone",
      "nav.cara": "Cara Pakai",
      "nav.desktop": "Ukurra Studio",
      "nav.harga": "Harga",
      "nav.install": "Pasang App",
      "nav.installTitle": "Pasang Ukurra di perangkat ini",
      "nav.login": "Masuk",
      "nav.buatMisi": "Buat Misi",
      "nav.droneDidukung": "Drone Didukung",
      "nav.pasangHp": "Pasang di HP",
      "nav.bukaPeta": "Buka Peta →",
      "nav.menu": "Menu",
      "cara.youtube": "Tonton tutorialnya di YouTube",
      "drone.model": "model",
      "drone.ctaSub": "2 misi uji coba, tanpa kartu kredit",
      "drone.cta": "Buat Misi Gratis",
      "desk.p0": "Pilih folder foto, klik Mulai",
      "hero.shotAlt": "Ilustrasi Ukurra Studio: 177 foto drone diolah dengan satu klik jadi orthofoto, DSM, dan point cloud",
      "nav.brandSub": "Olah Data Drone",
      "nav.youtube": "Tutorial di YouTube",
      "nav.unduh": "Unduh Studio",

      /* ── hero ── */
      "hero.label": "Ukurra Studio • Windows 10 & 11",
      "hero.title": "Semua foto drone jadi<br><span>orthofoto &amp; DSM</span><br>dalam satu klik.",
      "hero.sub": "Pilih folder foto drone tegak lurus — dari drone apa pun — lalu klik <b>Mulai</b>. Ukurra Studio mengolahnya di laptop kamu sendiri jadi orthofoto, DSM, dan point cloud, siap untuk ukur luas, hitung volume, dan cetak peta PDF.",
      "hero.cobaGratis": "Coba Gratis",
      "hero.lihatHarga": "Lihat Harga",
      "hero.chip1": "1 proyek olah data gratis",
      "hero.chip2": "Foto drone apa pun, asal ber-GPS",
      "hero.chip3": "Diolah di laptop sendiri",

      "promo.badge": "Termasuk Ukurra Standard",
      "promo.title": "Olah foto drone jadi<br>orthofoto &amp; DSM.",
      "promo.body":
        "Foto dari misi kamu diproses otomatis jadi peta foto tegak berskala dan " +
        "model permukaan tanah — bahan untuk mengukur luas lahan dan menghitung " +
        "volume galian, timbunan, atau stockpile.",
      "promo.cta": "Mulai pengolahan data",

      /* ── drone ── */
      "drone.label": "Mission Planner",
      "drone.title": "Drone kamu sudah punya waypoint.<br><span>Bikin misi semudah menggambar.</span>",
      "drone.desc": "Tandai area di peta, Ukurra menyusun jalur terbang dan titik fotonya otomatis. Ekspor ke KMZ atau JSON, timpa misi di remote atau HP, lalu terbangkan — foto hasilnya langsung siap diolah di Ukurra Studio.",
      "drone.menit": "menit",
      "drone.kmz": "Dibuka lewat DJI Fly",
      "drone.json": "Dibuka lewat aplikasi Potensic",
      "drone.didukung": "Drone yang sudah didukung:",
      "drone.dan": "dan",
      "drone.serta": "serta",
      "drone.eksporKmz": "(ekspor KMZ)",
      "drone.eksporJson": "(ekspor JSON)",
      "drone.lihatSpek": "Buka daftar di bawah untuk melihat spesifikasi tiap drone.",
      "proses.siap": "Selesai",

      /* ── cara pakai ── */
      "cara.label": "Enam Langkah",
      "cara.title": "Dari lahan kosong ke peta siap cetak.",
      "cara.desc":
        "Tidak perlu latar belakang GIS. Rencanakan misi, terbangkan, olah hasilnya, dan cetak petanya.",
      "cara.1t": "Pilih drone",
      "cara.1d":
        "Tentukan model drone kamu. Spesifikasi sensor dan daya tahan baterai terisi otomatis.",
      "cara.2t": "Gambar area & terbang",
      "cara.2d":
        "Tandai batas lahan di peta, atur parameter misi, ekspor ke drone, lalu terbangkan.",
      "cara.3t": "Olah foto drone",
      "cara.3d":
        "Masukkan foto hasil terbang ke Ukurra Studio. Hasilnya: orthofoto, DSM, dan point cloud.",
      "cara.4t": "Ukur & analisis",
      "cara.4d":
        "Ukur luas lahan, hitung volume galian atau timbunan, dan buat laporan pengukuran.",
      "cara.5t": "Cetak peta",
      "cara.5d":
        "Tata orthofoto jadi peta siap cetak lengkap dengan legenda, skala, dan arah utara. Ekspor PDF.",
      "cara.6t": "Bagikan hasil",
      "cara.6d":
        "Ekspor GeoTIFF untuk GIS, JPG untuk presentasi, atau PDF untuk klien di lapangan.",

      /* ── pengolahan data ── */
      "desk.badge": "Satu klik, tanpa pengaturan rumit",
      "desk.title": "Foto masuk, <span>peta</span> keluar.",
      "desk.body": "Tidak perlu paham fotogrametri. Masukkan foto udara tegak lurus dari <b>drone apa pun</b> — DJI, Potensic, Autel, atau lainnya, asal ber-GPS — dan <b>Ukurra Studio</b> menjalankan seluruh tahapnya otomatis: <b>orthofoto</b> berskala, <b>DSM</b> model permukaan, dan point cloud 3D. Lalu <b>ukur luas</b>, <b>hitung volume</b> galian atau timbunan, dan tata hasilnya jadi <b>peta siap cetak</b>. Ekspor ke PDF, GeoTIFF, atau JPG.",
      "desk.c1": "Orthofoto",
      "desk.c2": "DSM",
      "desk.c3": "Point cloud",
      "desk.c4": "Ukur luas",
      "desk.c5": "Hitung volume",
      "desk.c6": "Laporan pengukuran",
      "desk.c7": "Peta siap cetak",
      "desk.cta": "Lihat Paket & Harga",
      "desk.unduh": "Unduh Ukurra Studio",
      "desk.unduhSub": "untuk Windows",
      "desk.p5": "Ukur & Ekspor Laporan",
      "desk.p6": "Cetak Peta PDF",

      /* ── harga ── */
      "harga.title": "Satu langganan, seluruh alurnya.",
      "harga.desc":
        "Rencanakan misi di HP, olah datanya di laptop, cetak petanya. " +
        "Tidak dijual terpisah, tidak ada biaya per proyek.",

      "harga.ujiCoba": "Uji Coba",
      "harga.gratis": "Gratis",
      "harga.sekaliAkun": "sekali per akun",
      "harga.f1": "<b>2 misi</b> waypoint",
      "harga.f2": "<b>1 proyek</b> olah data",
      "harga.f3": "Ekspor KMZ & JSON",
      "harga.f4": "Semua drone yang didukung",
      "harga.f5": "Tanpa kartu kredit",
      "harga.mulaiUji": "Mulai Uji Coba",

      "harga.palingDipilih": "Paling Dipilih",
      "harga.perTahun": "/tahun",
      "harga.perBulan": "/bulan",
      "harga.setaraBulan": "setara <b>Rp 49.900</b> per bulan",
      "harga.s1": "<b>Misi tanpa batas</b>, semua drone",
      "harga.s2": "Grid silang untuk DSM yang akurat",
      "harga.s3": "Simpan & buka misi kapan saja",
      "harga.s4": "<b>Olah data tanpa batas proyek</b>",
      "harga.s5": "Orthofoto, DSM, point cloud",
      "harga.s6": "Ukur jarak, luas, volume, tinggi",
      "harga.s7": "Peta siap cetak + <b>peta PDF</b>",
      "harga.s8": "Ekspor GeoTIFF, JPG, laporan",
      "harga.langganan": "Mulai Berlangganan",
      "harga.atauBulanan": "atau <b>Rp 69.000/bulan</b>, berhenti kapan saja",

      "harga.limaPemasangan": "<b>untuk 5 pemasangan sekaligus</b>",
      "harga.o1": "<b>Semua fitur Standard</b>",
      "harga.o2": "<b>Olah foto drone</b> jadi orthofoto & DSM",
      "harga.o4": "<b>Garis kontur</b> dari DSM (DXF & GeoJSON)",
      "harga.o5": "Dukungan prioritas",
      "harga.o6": "<b>Buka orthofoto dari luar</b>",
      "harga.o7": "<b>Gabung banyak orthofoto</b> jadi satu peta siap cetak",
      "harga.o8": "<b>Impor data vektor</b> KML, KMZ & SHP — otomatis jadi legenda",
      "harga.hubungi": "Daftar Sekarang",

      "harga.catatan":
        "Pembayaran lewat QRIS, transfer bank, dan e-wallet.<br>" +
        "Ukurra Studio berjalan di <b>Windows 10 dan 11</b>; perencana misi " +
        "berjalan di peramban mana pun, termasuk HP.",
      /* ── cta & footer ── */
      "cta.title": "Siap mengolah foto drone pertamamu?",
      "cta.desc": "Unduh Ukurra Studio dan olah 1 proyek gratis. Belum punya foto? Buat misinya dulu — 2 misi gratis, tanpa kartu kredit.",
      "cta.btn": "Buat Misi Gratis",
      "foot.about": "Ukurra Studio mengolah foto drone jadi orthofoto, DSM, dan peta siap cetak, dilengkapi perencana misi waypoint untuk pilot drone di Indonesia.",
      "foot.produk": "Produk",
      "foot.bantuan": "Bantuan",
      "foot.privasi": "Kebijakan Privasi",
      "foot.syarat": "Syarat Penggunaan",
      "foot.kontak": "Kontak",
      "foot.lapor": "Lapor Masalah",
      "foot.laporSub": "Bug, kendala teknis, atau aduan. Kalau tombol di atas tidak langsung membuka aplikasi email, kirim manual ke <b>haloukurra@gmail.com</b>.",
      "foot.peta": "Peta oleh OpenStreetMap & Esri.",
      "foot.dibuat": "Dibuat di Indonesia",

      /* ── login ── */
      "login.judul": "Masuk ke Ukurra",
      "login.sub": "Simpan misi kamu dan buka kembali dari perangkat mana pun.",
      "login.google": "Lanjutkan dengan Google",
      "login.setuju":
        "Dengan melanjutkan kamu menyetujui Syarat Penggunaan dan Kebijakan Privasi Ukurra.",
      "login.tutup": "Tutup",
      "login.belumAktif":
        "Login belum aktif — kredensial Supabase belum diisi di assets/js/config.js.",

      /* ── daftar Organisasi (sebelum checkout) ── */
      "org.judul": "Daftar Paket Organisasi",
      "org.sub":
        "Isi email pembeli dan 5 akun Google yang akan diaktifkan. Begitu pembayaran berhasil, kelima akun otomatis jadi Organisasi — tidak perlu daftar ulang.",
      "org.emailPembeli": "Email Pembeli",
      "org.emailTim": "5 Akun Google yang Diaktifkan",
      "org.lanjut": "Lanjut ke Pembayaran",
      "org.memproses": "Menyimpan…",
      "org.harga": "Rp 5.999.000/tahun, dibayar lewat Mayar.",
      "org.gagalEmail": "Isi email pembeli dan kelima akun tim dengan benar.",
      "org.gagalDuplikat": "Kelima akun tim harus berbeda satu sama lain.",
      "org.gagalSimpan": "Gagal menyimpan pendaftaran, coba lagi.",
      "org.checkoutBelumSiap": "Pembayaran Organisasi belum tersedia, hubungi haloukurra@gmail.com.",
      "login.gagal": "Gagal masuk. Coba lagi.",
      "login.ditendang": "Akun ini baru saja masuk di perangkat lain, jadi sesi di sini diakhiri. Masuk lagi untuk memakainya di perangkat ini.",

      /* ── perencana: panel ── */
      "msg.geoTidakDidukung": "Geolokasi tidak didukung browser ini.",
      "msg.geoGagal": "Gagal mendapatkan lokasi. Pastikan izin lokasi aktif.",
      "msg.polygonTidakAda": "Poligon tidak ditemukan di berkas itu.",
      "msg.cariGagal": "Pencarian gagal. Periksa koneksi internet.",
      "msg.kmzUnduh": "KMZ berhasil diunduh —",
      "msg.jsonUnduh": "JSON berhasil diunduh —",
      "msg.csvUnduh": "CSV berhasil diunduh.",
      "msg.rincianUnduh": "Rincian JSON berhasil diunduh.",
      "msg.eksporGagal": "Ekspor gagal:",
      "app.terbangK": "Terbang",
      "app.eksporKmz": "Ekspor KMZ",
      "app.eksporJson": "Ekspor JSON",
      "app.formatKmz":
        "Berkas <b>KMZ (WPML)</b> untuk DJI Fly. Ikuti langkah di bawah.",
      "app.formatJson":
        "Berkas <b>JSON</b> untuk Potensic Eve. Ikuti langkah di bawah.",
      "app.areaS": "Area",
      "app.gsdL": "GSD cm",
      "app.durasiL": "Durasi",
      "app.luasL": "Luas",
      "app.bateraiL": "Baterai",
      "app.zoomL": "Zoom",
      "app.jalurL": "Jalur",
      "app.jarakL": "Jarak",
      "app.fotoL": "Foto",
      "app.fotoDiambil": "Foto yang diambil",
      "app.kembaliBeranda": "Kembali ke beranda",
      "app.akun": "Akun",
      "app.parameter": "Parameter",
      "app.ekspor": "Ekspor",
      "app.modelDrone": "Model Drone",
      "app.gambarImpor": "Gambar atau Impor",
      "app.gambarPoligon": "Gambar Poligon",
      "app.gambarPoligonSub": "Klik di peta untuk menandai sudut",
      "app.hapusArea": "Hapus Area",
      "app.hapusAreaSub": "Mulai lagi dari nol",
      "app.imporBerkas": "Impor Berkas",
      "app.pilihBerkas": "Pilih berkas KML / KMZ",
      "app.atauSeret": "atau seret ke sini",
      "app.setelahArea":
        "Setelah area jadi, <b>seret titik</b> untuk mengubah bentuk, ketuk <b>+</b> di tengah sisi untuk menambah titik, atau ketuk titik lalu <b>Hapus titik</b>.",
      "app.terbang": "Terbang",
      "app.kamera": "Kamera",
      "app.setelahSelesai": "Setelah Selesai",
      "app.hoverNote":
        "<b>Hover</b> — diam di udara menunggu perintah. <b>Continue</b> — lanjut menyelesaikan misi.",
      "app.rincianJson": "Rincian JSON",
      "app.rincianJsonSub": "Parameter lengkap misi",
      "app.eksporWaypoint": "Ekspor Waypoint",
      "app.belumAdaArea": "Belum ada area survei",
      "app.belumAdaAreaSub":
        "Buka tab <b>Area</b> lalu pilih <b>Gambar Poligon</b>, atau impor berkas KML/KMZ yang sudah kamu punya.",
      "app.belumAdaAreaHp":
        "Buka tab <b>Area</b> &rarr; <b>Gambar Poligon</b>, atau impor KML/KMZ.",
      "app.misiTersimpan":
        "Misi kamu tersimpan dan bisa dibuka lagi kapan saja.",
      "app.drone": "Pilih Drone",
      "app.area": "Area Survei",
      "app.param": "Parameter Misi",
      "app.export": "Ekspor Misi",
      "app.cariLokasi": "Cari lokasi…",
      "app.satelit": "Satelit",
      "app.jalan": "Jalan",
      "app.gambarArea": "Gambar Area",
      "app.batalPolygon": "Batalkan Poligon",
      "app.hapus": "Hapus",
      "app.imporKml": "Impor KML / KMZ",
      "app.statusAkun": "Status Akun",
      "app.ringkasan": "Ringkasan Misi",
      "app.formatKeluaran": "Format Keluaran",
      "app.simpanJuga": "Simpan Juga Sebagai",
      "app.tabelCsv": "Tabel CSV",
      "app.tabelCsvSub": "Daftar koordinat waypoint",
      "app.detailJson": "Detail JSON",
      "app.detailJsonSub": "Seluruh parameter misi",
      "app.belumAdaMisi": "Belum ada misi. Gambar area survei terlebih dahulu.",
      "app.memeriksa": "Memeriksa…",
      "app.upgradeBtn": "Berlangganan — Rp 599.000/tahun",

      /* ── perencana: parameter ── */
      "app.ketinggian": "Ketinggian (m)",
      "app.kecepatan": "Kecepatan (m/s)",
      "app.overlapSidelap": "Overlap & Sidelap",
      "app.overlap": "Overlap (%)",
      "app.sidelap": "Sidelap (%)",
      "app.sudutJalur": "Sudut Jalur",
      "app.gridSilang": "Grid Silang",
      "app.misiTersimpan": "Misi Tersimpan",
      "bagi.judul": "Misi dipecah jadi {n} bagian",
      "bagi.sebab":
        "Area ini butuh {total} foto. Supaya aplikasi drone tetap lancar, satu misi berisi paling banyak {maks} foto.",
      "bagi.bagianKe": "Bagian {n}",
      "bagi.mulaiBagian": "Mulai bagian {n}",
      "bagi.kaki": "Terbangkan berurutan, lalu olah semua fotonya sekaligus.",
      "wp.judul": "{n} foto — lebih dari {maks} per misi",
      "wp.teks":
        "Satu misi dibatasi {maks} foto. Misi yang lebih besar membuat aplikasi di remote {drone} tersendat saat dibuka dan diterbangkan.",
      "wp.saran":
        "Saat diekspor, misi ini otomatis dipecah jadi {bagian} berkas. Terbangkan berurutan, lalu olah semua fotonya sekaligus di Ukurra Studio.",
      "msg.misiDipecah": "Misi dipecah jadi {n} berkas — terbangkan berurutan.",

      /* ── perencana: menggambar area ── */
      "draw.judulGambar": "Ketuk peta untuk menambah titik sudut",
      "draw.subKurang": "{n} titik — butuh minimal 3. Seret titik untuk memindahkan.",
      "draw.subCukup": "{n} titik — ketuk titik hijau atau Selesai untuk menutup area.",
      "draw.judulPilih": "Titik {i} dipilih",
      "draw.subPilih": "Seret untuk memindahkan, atau hapus titik ini.",
      "draw.judulTip": "Area siap",
      "draw.subTip": "Seret titik untuk mengubah bentuk. Ketuk + di tengah sisi untuk menambah titik.",
      "draw.urungkan": "Urungkan",
      "draw.hapusTitik": "Hapus titik",
      "draw.batal": "Batal",
      "draw.selesai": "Selesai",
      "draw.oke": "Oke",
      "draw.silang": "Sisi area tidak boleh bersilangan.",
      "draw.minimal": "Area butuh minimal 3 titik.",

      /* ── perencana: panduan memasang misi ── */
      "pandu.tombol": "Cara pakai",
      "pandu.judul": "Cara memakai di {drone}",
      "pandu.salin": "Salin",
      "pandu.disalin": "Alamat folder disalin.",
      "pandu.bagian": "Misi ini jadi <b>{n} berkas</b>. Buat {n} rute wadah, lalu timpa satu per satu sesuai nomor bagian. Terbangkan berurutan.",
      "pandu.dji.1": "Ketuk <b>Ekspor KMZ</b>. Berkasnya tersimpan di folder <b>Download</b>.",
      "pandu.dji.2": "Di DJI Fly ketuk <b>GO FLY</b> → ikon <b>Waypoint</b>, pasang 2 titik bebas, lalu ketuk Waypoint lagi → <b>Save and Exit</b>. Rute ini hanya wadah.",
      "pandu.pot.1": "Ketuk <b>Ekspor JSON</b>. Berkasnya tersimpan di folder <b>Download</b>.",
      "pandu.pot.2": "Di Potensic Eve buka peta → mode <b>Waypoint</b>, pasang 2 titik bebas, simpan misinya, lalu tutup Potensic Eve dari daftar aplikasi.",
      "pandu.hubRc": "Colok <b>DJI RC 2</b> ke laptop dengan kabel USB-C. Remote muncul di File Explorer.",
      "pandu.hubHp": "Colok <b>HP</b> ke laptop, lalu pilih mode <b>transfer file</b>. HP muncul di File Explorer.",
      "pandu.folder": "Buka folder ini, klik <b>Date modified</b>, lalu masuk ke folder paling atas (rute yang barusan disimpan):",
      "pandu.dji.5": "Salin nama berkas <b>.kmz</b> di folder itu. Ganti nama berkas KMZ dari Ukurra dengan nama tersebut, tempel ke folder tadi, lalu pilih <b>Replace</b>.",
      "pandu.pot.5": "Salin nama berkas yang namanya <b>angka</b> (bukan <i>global</i>). Ganti nama berkas JSON dari Ukurra dengan nama tersebut, tempel ke folder tadi, lalu pilih <b>Replace</b>.",
      "pandu.dji.6rc": "Cabut kabel, nyalakan ulang remote, buka DJI Fly → <b>Waypoint</b> → pilih rute tadi. Jalur Ukurra muncul — cek baterai dan kartu memori, lalu <b>GO</b>.",
      "pandu.dji.6hp": "Cabut kabel, tutup paksa DJI Fly, buka lagi → <b>Waypoint</b> → pilih rute tadi. Jalur Ukurra muncul — cek baterai dan kartu memori, lalu <b>GO</b>.",
      "pandu.pot.6": "Cabut kabel, buka Potensic Eve → daftar misi → pilih misi tadi → <b>GO</b>. Di akhir misi drone melayang; tekan tombol pulang.",
      "app.misiKe": "Misi {n}",
      "app.hapusMisi": "Hapus misi",
      "app.tampilkanLapisan": "Tampilkan di peta sebagai acuan",
      "app.sembunyikanLapisan": "Sembunyikan dari peta",
      "app.belumAdaMisiTersimpan":
        "Belum ada misi tersimpan. Setiap misi yang diekspor tersimpan di sini secara otomatis.",
      "msg.misiTersimpan": "Misi tersimpan.",
      "msg.simpanPenuh":
        "Penyimpanan peramban penuh. Hapus beberapa misi lama dulu.",
      "app.gridSilangKet":
        "Terbang dua arah tegak lurus. Foto dua kali lipat, tapi DSM dan volume jauh lebih akurat.",
      "app.keamanan": "Keamanan",
      "app.sinyalHilang": "Saat Sinyal Hilang",
      "app.gimbalNote":
        "Gimbal dikunci di <b>−90°, tegak lurus ke bawah</b>. Orthofoto " +
        "butuh bidikan nadir supaya skala peta merata dan bangunan tidak miring.",
      "app.overlapNote":
        "Menentukan jumlah foto yang diambil dan kualitas orthofoto. " +
        "<b>75% / 75%</b> sudah aman.",

      /* ── perencana: statistik ── */
      "app.gsd": "GSD CM",
      "app.durasi": "DURASI",
      "app.luas": "LUAS",
      "app.baterai": "BATERAI",
      "app.jalur": "Jalur",
      "app.jarak": "Jarak",
      "app.foto": "Foto",
      "app.zoom": "Zoom",

      /* ── pesan ── */
      "map.posisiFoto": "Posisi foto",
      "map.mulai": "Mulai",
      "map.selesai": "Selesai",
      "msg.terlaluBanyakFoto":
        "Parameter ini menghasilkan sekitar {n} foto — terlalu banyak. Naikkan ketinggian, atau turunkan overlap dan sidelap.",
      "msg.buatAreaDulu": "Buat area survei dulu sebelum mengekspor.",
      "msg.polygonMin": "Poligon perlu minimal 3 titik.",
      "msg.areaDihapus": "Area dihapus.",
      "msg.misiDibuat": "Misi dibuat.",
      "msg.kmzTersimpan": "Berkas KMZ tersimpan.",
      "msg.jsonTersimpan": "Berkas JSON tersimpan.",
      "msg.csvTersimpan": "Berkas CSV tersimpan.",
      "msg.imporBerhasil": "Area berhasil diimpor.",
      "msg.imporGagal":
        "Gagal membaca berkas. Pastikan KML atau KMZ yang benar.",
      "msg.lokasiTidakDitemukan": "Lokasi tidak ditemukan.",
      "msg.checkoutBelumSiap": "Halaman pembayaran belum disiapkan.",
      "msg.klikTitikPertama": "Klik titik pertama untuk menutup area.",

      /* ── kuota & upgrade ── */
      "acct.lihatPaket": "Lihat Paket Berlangganan",
      "acct.statusGagal": "Gagal memuat status paket — coba buka lagi.",
      "kuota.dev": "Mode pengembangan — tanpa batas",
      "pwa.terpasang": "Aplikasi berhasil dipasang di perangkat kamu.",
      "pwa.tanpaToko": "Tanpa unduh dari toko aplikasi",
      "pwa.penjelasan":
        "Setelah terpasang, Ukurra terbuka layar penuh seperti aplikasi biasa dan peta yang pernah dibuka tetap bisa dilihat walau sinyal hilang di lapangan.",
      "pwa.ios.judul": "Pasang lewat Safari",
      "pwa.ios.s1":
        "Ketuk tombol <b>Bagikan</b> — ikon kotak dengan panah ke atas di bilah bawah.",
      "pwa.ios.s2":
        "Gulir ke bawah, lalu pilih <b>Tambahkan ke Layar Utama</b>.",
      "pwa.ios.s3":
        "Ketuk <b>Tambah</b>. Ikon Ukurra akan muncul di layar utama.",
      "pwa.ios.note":
        "Di iPhone dan iPad, pemasangan hanya bisa lewat Safari — bukan Chrome.",
      "pwa.android.judul": "Pasang lewat Chrome",
      "pwa.android.s1": "Ketuk menu <b>tiga titik</b> di pojok kanan atas.",
      "pwa.android.s2":
        "Pilih <b>Instal aplikasi</b> atau <b>Tambahkan ke Layar Utama</b>.",
      "pwa.android.s3": "Ketuk <b>Instal</b> untuk mengonfirmasi.",
      "pwa.android.note": "",
      "pwa.desktop.judul": "Pasang di komputer",
      "pwa.desktop.s1":
        "Lihat ujung kanan bilah alamat, cari <b>ikon instal</b> berbentuk monitor dengan panah.",
      "pwa.desktop.s2": "Klik ikon tersebut, lalu pilih <b>Instal</b>.",
      "pwa.desktop.s3":
        "Ukurra akan terbuka di jendelanya sendiri, tanpa bilah peramban.",
      "pwa.desktop.note": "Tersedia di Chrome, Edge, dan Brave.",
      "kuota.sisa": "Uji coba — sisa {m} misi, {p} olah data",
      "kuota.proSelamanya": "Ukurra Standard — selamanya",
      "kuota.proSampai": "Ukurra Standard — sampai {tgl}",
      "kuota.berakhir": "Ukurra Standard berakhir {tgl} — sisa uji coba {m} misi, {p} olah data",
      "up.berakhir": "Langganan kamu berakhir {tgl}",
      "up.berakhirTeks":
        "Perpanjang Ukurra Standard untuk lanjut membuat misi dan mengolah data tanpa batas. Misi yang sudah tersimpan tetap aman.",
      "up.perpanjang": "Perpanjang Sekarang",
      "up.perpanjangBtn": "Perpanjang langganan",
      "up.misiHabis": "Jatah misi uji coba sudah habis",
      "up.misiHabisTeks":
        "Kamu sudah memakai <b>2 misi gratis</b>. Berlangganan Ukurra untuk membuat misi tanpa batas.",
      "up.proyekHabis": "Jatah olah data uji coba sudah habis",
      "up.proyekHabisTeks":
        "Kamu sudah memakai <b>1 proyek gratis</b>. Berlangganan Ukurra untuk mengolah data tanpa batas.",
      "up.manual": "Ukurra Standard",
      "up.manualTeks":
        "Satu langganan untuk <b>mission planner dan aplikasi pengolahan data</b>.",
      "up.bulanan": "Bulanan",
      "up.tahunan": "Tahunan",
      "up.selamanya": "Selamanya",
      "up.perBulan": "per bulan",
      "up.perTahun": "per tahun",
      "up.sekaliBayar": "sekali bayar",
      "up.hemat3Bulan": "Hemat lebih dari 3 bulan",
      "up.terbatas": "Terbatas",
      "up.berlangganan": "Berlangganan Sekarang",
      "up.satuLangganan":
        "Satu langganan membuka <b>mission planner</b> dan <b>Ukurra Studio</b> sekaligus.",
      "up.m1": "Buat misi tanpa batas, semua drone yang didukung",
      "up.m2": "Ekspor KMZ (DJI) dan JSON (Potensic)",
      "up.m3": "Aplikasi desktop Ukurra Studio — orthofoto, DSM, point cloud",
      "up.m4": "Olah data tanpa batas proyek",
      "up.m5": "Ukur jarak, luas, volume, dan tinggi titik",
      "up.m6": "Ekspor laporan pengukuran (HTML, CSV, PDF)",
      "up.organisasi": "Organisasi",
      "up.limaAkun": "5 akun",
      "up.organisasiNote":
        "Paket Organisasi mengaktifkan 5 akun Google sekaligus — cocok untuk tim. Memilih paket ini akan membuka halaman harga di ukurra.com untuk mendaftarkan 5 akunnya sebelum pembayaran.",
    },

    en: {
      /* ── navigation ── */
      "nav.drone": "Drone Missions",
      "nav.cara": "How It Works",
      "nav.desktop": "Ukurra Studio",
      "nav.harga": "Pricing",
      "nav.install": "Install App",
      "nav.installTitle": "Install Ukurra on this device",
      "nav.login": "Sign in",
      "nav.buatMisi": "New Mission",
      "nav.droneDidukung": "Supported Drones",
      "nav.pasangHp": "Install on Phone",
      "nav.bukaPeta": "Open Map →",
      "nav.menu": "Menu",
      "cara.youtube": "Watch the tutorials on YouTube",
      "drone.model": "models",
      "drone.ctaSub": "2 trial missions, no credit card",
      "drone.cta": "Plan a Free Mission",
      "desk.p0": "Pick the photo folder, click Start",
      "hero.shotAlt": "Illustration of Ukurra Studio: 177 drone photos processed in one click into an orthophoto, DSM, and point cloud",
      "nav.brandSub": "Drone Data Processing",
      "nav.youtube": "Tutorials on YouTube",
      "nav.unduh": "Get Studio",

      /* ── hero ── */
      "hero.label": "Ukurra Studio • Windows 10 & 11",
      "hero.title": "Turn every drone photo into<br><span>an orthophoto &amp; DSM</span><br>in one click.",
      "hero.sub": "Pick a folder of top-down drone photos — from any drone — and click <b>Start</b>. Ukurra Studio processes them on your own laptop into an orthophoto, DSM, and point cloud, ready to measure area, calculate volume, and print as a map PDF.",
      "hero.cobaGratis": "Start Free",
      "hero.lihatHarga": "See Pricing",
      "hero.chip1": "1 free processing project",
      "hero.chip2": "Any drone's photos, as long as they're geotagged",
      "hero.chip3": "Processed on your own laptop",

      "promo.badge": "Included with Ukurra Standard",
      "promo.title": "Turn drone photos into<br>an orthophoto &amp; DSM.",
      "promo.body":
        "Photos from your mission are processed into a scaled top-down photo map " +
        "and a surface model — everything you need to measure land area and " +
        "calculate cut, fill, or stockpile volume.",
      "promo.cta": "Start processing data",

      /* ── drones ── */
      "drone.label": "Mission Planner",
      "drone.title": "Your drone now has waypoints.<br><span>Plan missions as easily as drawing.</span>",
      "drone.desc": "Mark an area on the map and Ukurra lays out the flight lines and photo points automatically. Export to KMZ or JSON, replace the mission on your controller or phone, and fly — the photos are ready to process in Ukurra Studio.",
      "drone.menit": "min",
      "drone.kmz": "Opens in DJI Fly",
      "drone.json": "Opens in the Potensic app",
      "drone.didukung": "Supported drones:",
      "drone.dan": "and",
      "drone.serta": "plus",
      "drone.eksporKmz": "(KMZ export)",
      "drone.eksporJson": "(JSON export)",
      "drone.lihatSpek": "Open the lists below to see each drone's specs.",
      "proses.siap": "Done",

      /* ── how it works ── */
      "cara.label": "Six Steps",
      "cara.title": "From empty field to print-ready map.",
      "cara.desc":
        "No GIS background needed. Plan the mission, fly it, process the results, and print the map.",
      "cara.1t": "Pick your drone",
      "cara.1d":
        "Choose your model. Sensor specs and battery endurance fill in automatically.",
      "cara.2t": "Draw area & fly",
      "cara.2d":
        "Mark the boundary on the map, set mission parameters, export to your drone, and fly.",
      "cara.3t": "Process drone photos",
      "cara.3d":
        "Feed the flight photos into Ukurra Studio. Output: orthophoto, DSM, and point cloud.",
      "cara.4t": "Measure & analyse",
      "cara.4d":
        "Measure land area, calculate cut or fill volumes, and generate measurement reports.",
      "cara.5t": "Print the map",
      "cara.5d":
        "Lay out the orthophoto as a print-ready map with legend, scale, and north arrow. Export as PDF.",
      "cara.6t": "Share the results",
      "cara.6d":
        "Export GeoTIFF for GIS, JPG for presentations, or PDF for clients in the field.",

      /* ── data processing ── */
      "desk.badge": "One click, no fiddly settings",
      "desk.title": "Photos in, <span>map</span> out.",
      "desk.body": "No photogrammetry know-how needed. Feed in top-down aerial photos from <b>any drone</b> — DJI, Potensic, Autel, or anything else that geotags — and <b>Ukurra Studio</b> runs every stage automatically: a scaled <b>orthophoto</b>, a <b>DSM</b> surface model, and a 3D point cloud. Then <b>measure area</b>, <b>calculate volume</b> for cut or fill, and lay the results out as a <b>print-ready map</b>. Export to PDF, GeoTIFF, or JPG.",
      "desk.c1": "Orthophoto",
      "desk.c2": "DSM",
      "desk.c3": "Point cloud",
      "desk.c4": "Measure area",
      "desk.c5": "Calculate volume",
      "desk.c6": "Measurement report",
      "desk.c7": "Print-ready maps",
      "desk.cta": "See Plans & Pricing",
      "desk.unduh": "Download Ukurra Studio",
      "desk.unduhSub": "for Windows",
      "desk.p5": "Measure & Export Report",
      "desk.p6": "Print Map PDF",

      /* ── pricing ── */
      "harga.title": "One subscription, the whole workflow.",
      "harga.desc":
        "Plan the flight on your phone, process it on your laptop, print the map. " +
        "Not sold separately, no per-project fees.",

      "harga.ujiCoba": "Free Trial",
      "harga.gratis": "Free",
      "harga.sekaliAkun": "once per account",
      "harga.f1": "<b>2 waypoint missions</b>",
      "harga.f2": "<b>1 processing project</b>",
      "harga.f3": "KMZ & JSON export",
      "harga.f4": "Every supported drone",
      "harga.f5": "No credit card",
      "harga.mulaiUji": "Start Free Trial",

      "harga.palingDipilih": "Most Popular",
      "harga.perTahun": "/year",
      "harga.perBulan": "/month",
      "harga.setaraBulan": "about <b>Rp 49,900</b> a month",
      "harga.s1": "<b>Unlimited missions</b>, every drone",
      "harga.s2": "Cross grid for an accurate DSM",
      "harga.s3": "Save and reopen missions any time",
      "harga.s4": "<b>Unlimited processing projects</b>",
      "harga.s5": "Orthophoto, DSM, point cloud",
      "harga.s6": "Measure distance, area, volume, height",
      "harga.s7": "Print-ready maps + <b>map PDF</b>",
      "harga.s8": "GeoTIFF, JPG and report export",
      "harga.langganan": "Subscribe",
      "harga.atauBulanan": "or <b>Rp 69,000/month</b>, cancel any time",

      "harga.limaPemasangan": "<b>covers 5 installs at once</b>",
      "harga.o1": "<b>Everything in Standard</b>",
      "harga.o2": "<b>Process drone photos</b> into orthophoto & DSM",
      "harga.o4": "<b>Contour lines</b> from the DSM (DXF & GeoJSON)",
      "harga.o5": "Priority support",
      "harga.o6":
        "<b>Open external orthophotos</b> — Agisoft, Pix4D, any GeoTIFF",
      "harga.o7": "<b>Combine many orthophotos</b> into one print-ready map",
      "harga.o8": "<b>Import vector data</b> (KML, KMZ & SHP) — added to the legend automatically",
      "harga.hubungi": "Register Now",

      "harga.catatan":
        "Payment by QRIS, bank transfer and e-wallet.<br>" +
        "Ukurra Studio runs on <b>Windows 10 and 11</b>; the mission planner " +
        "runs in any browser, including on a phone.",
      /* ── cta & footer ── */
      "cta.title": "Ready to process your first drone photos?",
      "cta.desc": "Download Ukurra Studio and process 1 project free. No photos yet? Plan the mission first — 2 free missions, no credit card.",
      "cta.btn": "Plan a Free Mission",
      "foot.about": "Ukurra Studio turns drone photos into orthophotos, DSMs, and print-ready maps, with a waypoint mission planner for drone pilots in Indonesia.",
      "foot.produk": "Product",
      "foot.bantuan": "Help",
      "foot.privasi": "Privacy Policy",
      "foot.syarat": "Terms of Service",
      "foot.kontak": "Contact",
      "foot.lapor": "Report an Issue",
      "foot.laporSub": "Bugs, technical issues, or complaints. If the button above doesn't open your email app, send one manually to <b>haloukurra@gmail.com</b>.",
      "foot.peta": "Maps by OpenStreetMap & Esri.",
      "foot.dibuat": "Made in Indonesia",

      /* ── sign in ── */
      "login.judul": "Sign in to Ukurra",
      "login.sub": "Save your missions and pick them up from any device.",
      "login.google": "Continue with Google",
      "login.setuju":
        "By continuing you agree to Ukurra’s Terms of Service and Privacy Policy.",
      "login.tutup": "Close",
      "login.belumAktif":
        "Sign-in is not active yet — Supabase credentials are missing in assets/js/config.js.",
      "login.gagal": "Sign-in failed. Please try again.",
      "login.ditendang": "This account just signed in on another device, so this session was ended. Sign in again to use it here.",

      /* ── Organisation sign-up (before checkout) ── */
      "org.judul": "Register for the Organisation Plan",
      "org.sub":
        "Enter the buyer's email and the 5 Google accounts to activate. Once payment succeeds, all 5 accounts turn into Organisation automatically — no need to sign up again.",
      "org.emailPembeli": "Buyer Email",
      "org.emailTim": "5 Google Accounts to Activate",
      "org.lanjut": "Continue to Payment",
      "org.memproses": "Saving…",
      "org.harga": "Rp 5,999,000/year, paid via Mayar.",
      "org.gagalEmail": "Fill in the buyer email and all 5 team accounts correctly.",
      "org.gagalDuplikat": "The 5 team accounts must all be different from each other.",
      "org.gagalSimpan": "Could not save your registration, please try again.",
      "org.checkoutBelumSiap": "Organisation checkout isn't set up yet — contact haloukurra@gmail.com.",

      /* ── planner: panels ── */
      "msg.geoTidakDidukung": "This browser does not support geolocation.",
      "msg.geoGagal":
        "Could not get your location. Check that location permission is on.",
      "msg.polygonTidakAda": "No polygon found in that file.",
      "msg.cariGagal": "Search failed. Check your internet connection.",
      "msg.kmzUnduh": "KMZ downloaded —",
      "msg.jsonUnduh": "JSON downloaded —",
      "msg.csvUnduh": "CSV downloaded.",
      "msg.rincianUnduh": "JSON details downloaded.",
      "msg.eksporGagal": "Export failed:",
      "app.terbangK": "Flight",
      "app.eksporKmz": "Export KMZ",
      "app.eksporJson": "Export JSON",
      "app.formatKmz":
        "A <b>KMZ (WPML)</b> file for DJI Fly. Follow the steps below.",
      "app.formatJson":
        "A <b>JSON</b> file for Potensic Eve. Follow the steps below.",
      "app.areaS": "Area",
      "app.gsdL": "GSD cm",
      "app.durasiL": "Duration",
      "app.luasL": "Area",
      "app.bateraiL": "Batteries",
      "app.zoomL": "Zoom",
      "app.jalurL": "Lines",
      "app.jarakL": "Distance",
      "app.fotoL": "Photos",
      "app.fotoDiambil": "Photos captured",
      "app.kembaliBeranda": "Back to home",
      "app.akun": "Account",
      "app.parameter": "Parameters",
      "app.ekspor": "Export",
      "app.modelDrone": "Drone Model",
      "app.gambarImpor": "Draw or Import",
      "app.gambarPoligon": "Draw Polygon",
      "app.gambarPoligonSub": "Click on the map to mark corners",
      "app.hapusArea": "Clear Area",
      "app.hapusAreaSub": "Start over from scratch",
      "app.imporBerkas": "Import File",
      "app.pilihBerkas": "Choose a KML / KMZ file",
      "app.atauSeret": "or drag it here",
      "app.setelahArea":
        "Once the area exists, <b>drag a point</b> to reshape it, tap <b>+</b> in the middle of an edge to add a point, or tap a point and choose <b>Delete point</b>.",
      "app.terbang": "Flight",
      "app.kamera": "Camera",
      "app.setelahSelesai": "When Finished",
      "app.hoverNote":
        "<b>Hover</b> — hold position and wait for a command. <b>Continue</b> — carry on and finish the mission.",
      "app.rincianJson": "JSON Details",
      "app.rincianJsonSub": "Full mission parameters",
      "app.eksporWaypoint": "Export Waypoints",
      "app.belumAdaArea": "No survey area yet",
      "app.belumAdaAreaSub":
        "Open the <b>Area</b> tab and choose <b>Draw Polygon</b>, or import a KML/KMZ file you already have.",
      "app.belumAdaAreaHp":
        "Open the <b>Area</b> tab &rarr; <b>Draw Polygon</b>, or import a KML/KMZ.",
      "app.misiTersimpan":
        "Your missions are saved and can be reopened anytime.",
      "app.drone": "Choose Drone",
      "app.area": "Survey Area",
      "app.param": "Mission Parameters",
      "app.export": "Export Mission",
      "app.cariLokasi": "Search location…",
      "app.satelit": "Satellite",
      "app.jalan": "Streets",
      "app.gambarArea": "Draw Area",
      "app.batalPolygon": "Cancel Polygon",
      "app.hapus": "Clear",
      "app.imporKml": "Import KML / KMZ",
      "app.statusAkun": "Account Status",
      "app.ringkasan": "Mission Summary",
      "app.formatKeluaran": "Output Format",
      "app.simpanJuga": "Also Save As",
      "app.tabelCsv": "CSV Table",
      "app.tabelCsvSub": "List of waypoint coordinates",
      "app.detailJson": "JSON Details",
      "app.detailJsonSub": "Every mission parameter",
      "app.belumAdaMisi": "No mission yet. Draw a survey area first.",
      "app.memeriksa": "Checking…",
      "app.upgradeBtn": "Subscribe — Rp 599,000/year",

      /* ── planner: parameters ── */
      "app.ketinggian": "Altitude (m)",
      "app.kecepatan": "Speed (m/s)",
      "app.overlapSidelap": "Overlap & Sidelap",
      "app.overlap": "Overlap (%)",
      "app.sidelap": "Sidelap (%)",
      "app.sudutJalur": "Line Angle",
      "app.gridSilang": "Cross Grid",
      "app.misiTersimpan": "Saved Missions",
      "bagi.judul": "Mission split into {n} parts",
      "bagi.sebab":
        "This area needs {total} photos. To keep the drone app smooth, one mission holds at most {maks} photos.",
      "bagi.bagianKe": "Part {n}",
      "bagi.mulaiBagian": "Part {n} starts here",
      "bagi.kaki": "Fly them in order, then process all the photos together.",
      "wp.judul": "{n} photos — more than {maks} per mission",
      "wp.teks":
        "One mission is capped at {maks} photos. Bigger missions make the {drone} controller app stutter when opening and flying them.",
      "wp.saran":
        "On export this mission is split into {bagian} files automatically. Fly them in order, then process all the photos together in Ukurra Studio.",
      "msg.misiDipecah": "Mission split into {n} files — fly them in order.",

      /* ── planner: drawing the area ── */
      "draw.judulGambar": "Tap the map to add corner points",
      "draw.subKurang": "{n} points — at least 3 needed. Drag a point to move it.",
      "draw.subCukup": "{n} points — tap the green point or Done to close the area.",
      "draw.judulPilih": "Point {i} selected",
      "draw.subPilih": "Drag to move it, or delete this point.",
      "draw.judulTip": "Area ready",
      "draw.subTip": "Drag points to reshape. Tap + in the middle of an edge to add a point.",
      "draw.urungkan": "Undo",
      "draw.hapusTitik": "Delete point",
      "draw.batal": "Cancel",
      "draw.selesai": "Done",
      "draw.oke": "OK",
      "draw.silang": "Area edges can't cross each other.",
      "draw.minimal": "An area needs at least 3 points.",

      /* ── planner: loading the mission ── */
      "pandu.tombol": "How to use",
      "pandu.judul": "How to use it on the {drone}",
      "pandu.salin": "Copy",
      "pandu.disalin": "Folder path copied.",
      "pandu.bagian": "This mission has <b>{n} files</b>. Create {n} placeholder routes, then replace them one by one in part order. Fly them in order.",
      "pandu.dji.1": "Tap <b>Export KMZ</b>. The file is saved to your <b>Downloads</b> folder.",
      "pandu.dji.2": "In DJI Fly tap <b>GO FLY</b> → the <b>Waypoint</b> icon, place any 2 points, then tap Waypoint again → <b>Save and Exit</b>. This route is just a placeholder.",
      "pandu.pot.1": "Tap <b>Export JSON</b>. The file is saved to your <b>Downloads</b> folder.",
      "pandu.pot.2": "In Potensic Eve open the map → <b>Waypoint</b> mode, place any 2 points, save the mission, then close Potensic Eve from recent apps.",
      "pandu.hubRc": "Plug the <b>DJI RC 2</b> into a laptop with a USB-C cable. The controller shows up in File Explorer.",
      "pandu.hubHp": "Plug the <b>phone</b> into a laptop and choose <b>file transfer</b> mode. The phone shows up in File Explorer.",
      "pandu.folder": "Open this folder, click <b>Date modified</b>, then open the top folder (the route you just saved):",
      "pandu.dji.5": "Copy the name of the <b>.kmz</b> file there. Rename the Ukurra KMZ file to that name, paste it into the folder, and choose <b>Replace</b>.",
      "pandu.pot.5": "Copy the name of the file named with <b>numbers</b> (not <i>global</i>). Rename the Ukurra JSON file to that name, paste it into the folder, and choose <b>Replace</b>.",
      "pandu.dji.6rc": "Unplug, restart the controller, open DJI Fly → <b>Waypoint</b> → pick that route. The Ukurra path appears — check battery and memory card, then <b>GO</b>.",
      "pandu.dji.6hp": "Unplug, force-close DJI Fly, open it again → <b>Waypoint</b> → pick that route. The Ukurra path appears — check battery and memory card, then <b>GO</b>.",
      "pandu.pot.6": "Unplug, open Potensic Eve → mission list → pick that mission → <b>GO</b>. At the end the drone hovers; press return home.",
      "app.misiKe": "Mission {n}",
      "app.hapusMisi": "Delete mission",
      "app.tampilkanLapisan": "Show on the map as a reference",
      "app.sembunyikanLapisan": "Hide from the map",
      "app.belumAdaMisiTersimpan":
        "No saved missions yet. Every mission you export is saved here automatically.",
      "msg.misiTersimpan": "Mission saved.",
      "msg.simpanPenuh":
        "Browser storage is full. Delete a few old missions first.",
      "app.gridSilangKet":
        "Flies two perpendicular passes. Twice the photos, but a far more accurate DSM and volume.",
      "app.keamanan": "Safety",
      "app.sinyalHilang": "On Signal Loss",
      "app.gimbalNote":
        "The gimbal is locked at <b>−90°, straight down</b>. Orthophotos need " +
        "nadir shots so map scale stays even and buildings do not lean.",
      "app.overlapNote":
        "Sets how many photos are taken and how good the orthophoto comes out. " +
        "<b>75% / 75%</b> is a safe choice.",

      /* ── planner: stats ── */
      "app.gsd": "GSD CM",
      "app.durasi": "DURATION",
      "app.luas": "AREA",
      "app.baterai": "BATTERIES",
      "app.jalur": "Lines",
      "app.jarak": "Distance",
      "app.foto": "Photos",
      "app.zoom": "Zoom",

      /* ── messages ── */
      "map.posisiFoto": "Photo position",
      "map.mulai": "Start",
      "map.selesai": "End",
      "msg.terlaluBanyakFoto":
        "These settings would produce about {n} photos — far too many. Raise the altitude, or lower the overlap and sidelap.",
      "msg.buatAreaDulu": "Draw a survey area before exporting.",
      "msg.polygonMin": "A polygon needs at least 3 points.",
      "msg.areaDihapus": "Area cleared.",
      "msg.misiDibuat": "Mission generated.",
      "msg.kmzTersimpan": "KMZ file saved.",
      "msg.jsonTersimpan": "JSON file saved.",
      "msg.csvTersimpan": "CSV file saved.",
      "msg.imporBerhasil": "Area imported successfully.",
      "msg.imporGagal":
        "Could not read the file. Make sure it is a valid KML or KMZ.",
      "msg.lokasiTidakDitemukan": "Location not found.",
      "msg.checkoutBelumSiap": "The payment page is not set up yet.",
      "msg.klikTitikPertama": "Click the first point to close the area.",

      /* ── quota & upgrade ── */
      "acct.lihatPaket": "View Subscription Plans",
      "acct.statusGagal": "Could not load plan status — try opening again.",
      "kuota.dev": "Development mode — unlimited",
      "pwa.terpasang": "The app was installed on your device.",
      "pwa.tanpaToko": "No app store download needed",
      "pwa.penjelasan":
        "Once installed, Ukurra opens full screen like any other app, and maps you have already opened stay viewable even when you lose signal in the field.",
      "pwa.ios.judul": "Install via Safari",
      "pwa.ios.s1":
        "Tap the <b>Share</b> button — the square icon with an arrow pointing up, in the bottom bar.",
      "pwa.ios.s2": "Scroll down and choose <b>Add to Home Screen</b>.",
      "pwa.ios.s3":
        "Tap <b>Add</b>. The Ukurra icon will appear on your home screen.",
      "pwa.ios.note":
        "On iPhone and iPad, installing only works in Safari — not Chrome.",
      "pwa.android.judul": "Install via Chrome",
      "pwa.android.s1":
        "Tap the <b>three-dot</b> menu in the top right corner.",
      "pwa.android.s2":
        "Choose <b>Install app</b> or <b>Add to Home screen</b>.",
      "pwa.android.s3": "Tap <b>Install</b> to confirm.",
      "pwa.android.note": "",
      "pwa.desktop.judul": "Install on your computer",
      "pwa.desktop.s1":
        "Look at the right end of the address bar for the <b>install icon</b>, a monitor with an arrow.",
      "pwa.desktop.s2": "Click it, then choose <b>Install</b>.",
      "pwa.desktop.s3":
        "Ukurra will open in its own window, without browser chrome.",
      "pwa.desktop.note": "Available in Chrome, Edge, and Brave.",
      "kuota.sisa": "Free trial — {m} missions, {p} processing left",
      "kuota.proSelamanya": "Ukurra Standard — lifetime",
      "kuota.proSampai": "Ukurra Standard — until {tgl}",
      "kuota.berakhir": "Ukurra Standard ended {tgl} — {m} trial missions, {p} processing left",
      "up.berakhir": "Your subscription ended on {tgl}",
      "up.berakhirTeks":
        "Renew Ukurra Standard to keep creating missions and processing data without limits. Your saved missions are safe.",
      "up.perpanjang": "Renew Now",
      "up.perpanjangBtn": "Renew subscription",
      "up.misiHabis": "Your trial missions are used up",
      "up.misiHabisTeks":
        "You have used all <b>2 free missions</b>. Unlock Ukurra Standard for unlimited missions.",
      "up.proyekHabis": "Your trial processing is used up",
      "up.proyekHabisTeks":
        "You have used your <b>1 free project</b>. Unlock Ukurra Standard for unlimited processing.",
      "up.manual": "Ukurra Standard",
      "up.manualTeks":
        "One subscription for <b>the mission planner and the processing app</b>.",
      "up.bulanan": "Monthly",
      "up.tahunan": "Yearly",
      "up.selamanya": "Lifetime",
      "up.perBulan": "per month",
      "up.perTahun": "per year",
      "up.sekaliBayar": "one-time",
      "up.hemat3Bulan": "Save over 3 months",
      "up.terbatas": "Limited",
      "up.berlangganan": "Subscribe Now",
      "up.satuLangganan":
        "One subscription unlocks <b>the mission planner</b> and <b>Ukurra Studio</b>.",
      "up.m1": "Unlimited missions, every supported drone",
      "up.m2": "KMZ (DJI) and JSON (Potensic) export",
      "up.m3": "Ukurra Studio desktop app — orthophoto, DSM, point cloud",
      "up.m4": "Unlimited processing projects",
      "up.m5": "Measure distance, area, volume, and point height",
      "up.m6": "Export measurement reports (HTML, CSV, PDF)",
      "up.organisasi": "Organisation",
      "up.limaAkun": "5 accounts",
      "up.organisasiNote":
        "The Organisation plan activates 5 Google accounts at once — built for teams. Choosing this opens the pricing page on ukurra.com to register the 5 accounts before payment.",
    },
  };


  /* Bahasa bawaan: Indonesia untuk pengguna di Indonesia, Inggris untuk
     yang lain. Pilihan yang pernah dibuat pengguna lewat tombol ID/EN
     selalu menang. "Di Indonesia" dibaca dari bahasa perangkat/peramban
     ATAU zona waktunya (WIB/WITA/WIT) — banyak orang Indonesia memakai
     Windows berbahasa Inggris, tapi zona waktunya tetap Asia/Jakarta dkk. */
  function deteksiBahasa() {
    try {
      const bahasa = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''])
        .map((x) => String(x).toLowerCase());
      if (bahasa.some((x) => x === 'id' || x.startsWith('id-') || x === 'in' || x.startsWith('in-'))) return 'id';
      const zona = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      if (/^Asia\/(Jakarta|Pontianak|Makassar|Jayapura)$/.test(zona)) return 'id';
    } catch { /* abaikan */ }
    return 'en';
  }

  /* Prioritas: pilihan pengguna (tombol ID/EN) > negara koneksi yang
     pernah terdeteksi > tebakan perangkat. Negara dibaca dari Cloudflare
     (/cdn-cgi/trace → loc=ID) — lebih andal daripada perangkat: banyak
     laptop di Indonesia memakai Windows berbahasa Inggris, lokasi "United
     States", dan zona waktu Singapura/Bangkok. */
  const KEY_NEGARA = "ukurra.lang.negara";
  let pilihanPengguna = false;
  let lang = deteksiBahasa();
  try {
    const negara = localStorage.getItem(KEY_NEGARA);
    if (negara === "id" || negara === "en") lang = negara;
    const tersimpan = localStorage.getItem(KEY);
    if (tersimpan === "id" || tersimpan === "en") { lang = tersimpan; pilihanPengguna = true; }
  } catch { /* abaikan */ }

  const pendengar = [];

  /** Ambil teks. {var} di dalam teks diganti dari `vars`. */
  function t(kunci, vars) {
    const tabel = DICT[lang] || DICT.id;
    // Kunci yang belum diterjemahkan jatuh ke bahasa Indonesia, bukan
    // jadi kosong — teks asli selalu lebih baik daripada ruang hampa.
    let s = tabel[kunci];
    if (s == null) s = DICT.id[kunci];
    if (s == null) return kunci;
    if (vars) {
      for (const k in vars) s = s.split("{" + k + "}").join(vars[k]);
    }
    return s;
  }

  /** Terapkan ke seluruh elemen bertanda di dalam `root`. */
  /** Teks untuk sebuah kunci, atau null kalau tidak ada di kamus. */
  function cari(kunci) {
    const tabel = DICT[lang] || DICT.id;
    const s = tabel[kunci] != null ? tabel[kunci] : DICT.id[kunci];
    return s == null ? null : s;
  }

  function apply(root) {
    const r = root || document;

    // Kunci yang tidak ditemukan TIDAK ditulis ke halaman. Kalau kamus
    // tertinggal versi lama — misalnya satu berkas masih dari cache —
    // elemennya dibiarkan apa adanya, sehingga pengguna melihat teks
    // cadangan di HTML, bukan "app.namaKunci" mentah.
    const pasang = (atribut, tulis) => {
      r.querySelectorAll(`[${atribut}]`).forEach((el) => {
        const s = cari(el.getAttribute(atribut));
        if (s != null) tulis(el, s);
      });
    };

    pasang("data-i18n", (el, s) => (el.textContent = s));
    pasang("data-i18n-html", (el, s) => (el.innerHTML = s));
    pasang("data-i18n-ph", (el, s) => (el.placeholder = s));
    pasang("data-i18n-title", (el, s) => (el.title = s));
    pasang("data-i18n-aria", (el, s) => el.setAttribute("aria-label", s));
    pasang("data-i18n-alt", (el, s) => (el.alt = s));

    document.documentElement.lang = lang;
    // Sakelar di navbar ikut menyesuaikan tanpa perlu diurus pemanggil.
    document.querySelectorAll("[data-lang]").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === lang);
    });
  }

  function set(baru, otomatis) {
    if (baru !== "id" && baru !== "en") return;
    if (baru === lang) return;
    lang = baru;
    if (otomatis) {
      apply();
      pendengar.forEach((cb) => { try { cb(lang); } catch (e) { console.error('[i18n]', e); } });
      return;
    }
    pilihanPengguna = true;
    try {
      localStorage.setItem(KEY, lang);
    } catch {
      /* abaikan */
    }
    apply();
    pendengar.forEach((cb) => {
      try {
        cb(lang);
      } catch (e) {
        console.error("[i18n]", e);
      }
    });
  }

  /** Sesuaikan bahasa dengan negara koneksi, kecuali pengguna sudah memilih. */
  function sesuaikanNegara() {
    fetch("/cdn-cgi/trace", { cache: "no-store" })
      .then((r) => (r.ok ? r.text() : ""))
      .then((t) => ((t.match(/^loc=([A-Z]{2})$/m) || [])[1] || null))
      .then((kode) => {
        if (!kode) return;
        const l = kode === "ID" ? "id" : "en";
        try { localStorage.setItem(KEY_NEGARA, l); } catch { /* abaikan */ }
        if (!pilihanPengguna && l !== lang) set(l, true);
      })
      .catch(() => { /* luring: tetap pakai tebakan awal */ });
  }
  sesuaikanNegara();

  /** Dipanggil ulang setiap bahasa berubah, untuk teks yang digambar JS. */
  function onChange(cb) {
    pendengar.push(cb);
  }

  /** Pasang sakelar EN/ID ke sebuah wadah. */
  function mountSwitch(host) {
    if (!host) return;
    const wrap = document.createElement("div");
    wrap.className = "lang-switch";
    wrap.innerHTML =
      '<button type="button" data-lang="id">ID</button>' +
      '<button type="button" data-lang="en">EN</button>';
    // Kliknya diurus penangan global di bawah, jadi tidak dipasang lagi
    // di sini — kalau dipasang, satu klik akan terhitung dua kali.
    host.appendChild(wrap);
    apply(wrap);
  }

  // Satu penangan untuk semua sakelar, termasuk yang ditulis langsung di
  // HTML — jadi menambah sakelar di halaman baru tidak perlu kode lagi.
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-lang]");
    if (b) set(b.dataset.lang);
  });

  document.addEventListener("DOMContentLoaded", () => apply());

  return {
    t,
    apply,
    set,
    onChange,
    mountSwitch,
    get lang() {
      return lang;
    },
  };
})();
