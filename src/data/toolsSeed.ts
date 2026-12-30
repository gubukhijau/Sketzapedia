import { Category, Tool } from '../types';

const NOW = '2026-12-30T00:00:00.000Z';

export const SEED_CATEGORIES: Category[] = [
  {
    id: 'cat-bisnis',
    slug: 'bisnis-produktivitas',
    name: 'Bisnis & Produktivitas',
    shortName: 'Bisnis',
    description:
      'Buat penawaran harga, invoice, hitung laba bersih, tarif freelance, dan estimasi gaji lembur dengan cepat untuk UMKM dan profesional Indonesia.',
    order: 1,
    isPublished: true,
    updatedAt: NOW,
  },
  {
    id: 'cat-konstruksi',
    slug: 'konstruksi-properti',
    name: 'Konstruksi & Properti',
    shortName: 'Konstruksi',
    description:
      'Estimasi kebutuhan semen, pasir, bata, keramik, cat dinding, dan anggaran renovasi rumah berdasarkan dimensi aktual lapangan.',
    order: 2,
    isPublished: true,
    updatedAt: NOW,
  },
  {
    id: 'cat-desain',
    slug: 'desain-kreatif',
    name: 'Desain & Kreatif',
    shortName: 'Desain',
    description:
      'Susun palet warna brand, cek ukuran media sosial terbaru, uji kombinasi tipografi, dan hitung tata letak cetak beserta bleed.',
    order: 3,
    isPublished: true,
    updatedAt: NOW,
  },
  {
    id: 'cat-marketing',
    slug: 'marketing-konten',
    name: 'Marketing & Konten',
    shortName: 'Marketing',
    description:
      'Tentukan harga jual marketplace bebas rugi, simulasi promo bundling, dan susun content brief terstruktur untuk media sosial.',
    order: 4,
    isPublished: true,
    updatedAt: NOW,
  },
  {
    id: 'cat-keuangan',
    slug: 'kehidupan-keuangan',
    name: 'Kehidupan & Keuangan',
    shortName: 'Keuangan',
    description:
      'Simulasikan cicilan pinjaman, hitung biaya perjalanan darat, rencanakan anggaran acara, dan perkirakan tagihan listrik PLN bulanan.',
    order: 5,
    isPublished: true,
    updatedAt: NOW,
  },
];

export const SEED_TOOLS: Tool[] = [
  {
    id: 'tool-01',
    slug: 'quotation-generator',
    number: '01',
    title: 'Quotation Generator',
    shortDescription: 'Buat surat penawaran harga profesional lengkap dengan PPN, diskon, preview langsung, dan unduh PDF.',
    intro:
      'Quotation Generator membantu pelaku usaha, agensi, dan freelancer di Indonesia menyusun surat penawaran harga (SPH) yang rapi dalam hitungan menit. Semua data klien disimpan sementara di perangkat Anda melalui IndexedDB tanpa diunggah ke server.',
    categoryId: 'cat-bisnis',
    isPopular: true,
    isFeatured: true,
    isRecent: false,
    isPublished: true,
    hasDownload: true,
    instructions: [
      'Pilih salah satu template tampilan dokumen: Minimalis, Korporat, atau Lime Modern.',
      'Lengkapi informasi perusahaan pengirim dan data calon pelanggan.',
      'Tambahkan daftar jasa atau produk beserta jumlah, harga satuan, diskon, pajak PPN, dan biaya tambahan.',
      'Tinjau pratinjau dokumen secara langsung lalu klik Unduh PDF untuk dikirim ke klien.',
    ],
    exampleUsage:
      'Sebuah studio desain membuat penawaran pembuatan identitas brand senilai Rp 8.500.000 dengan diskon pelanggan lama 5%, PPN 11%, dan biaya cetak proof Rp 250.000. Sistem otomatis menghitung total akhir siap tanda tangan.',
    formulaNote:
      'Subtotal = Jumlah × Harga Satuan tiap item. Dasar Pengenaan Pajak (DPP) = Subtotal − Diskon. Total = DPP + (DPP × Tarif PPN%) + Biaya Tambahan.',
    assumptions:
      'Tarif pajak default mengikuti PPN umum 11% dan dapat diubah sesuai status PKP atau ketentuan pajak usaha Anda. Nomor surat dan masa berlaku bersifat editable.',
    faqs: [
      {
        question: 'Apakah data klien di surat penawaran aman?',
        answer: 'Ya. Seluruh input diproses lokal di browser Anda dan draf disimpan sementara pada IndexedDB perangkat sendiri.',
      },
      {
        question: 'Bisakah saya membuat penawaran tanpa PPN?',
        answer: 'Tentu. Cukup isi tarif pajak dengan angka 0% jika usaha Anda bukan Pengusaha Kena Pajak (PKP).',
      },
    ],
    seoTitle: 'Quotation Generator Online Gratis – Buat Surat Penawaran PDF',
    seoDescription: 'Buat surat penawaran harga (SPH) profesional gratis lengkap dengan kalkulasi diskon, PPN, pilihan template, dan ekspor PDF instan.',
    updatedAt: NOW,
  },
  {
    id: 'tool-02',
    slug: 'invoice-receipt-generator',
    number: '02',
    title: 'Invoice & Receipt Generator',
    shortDescription: 'Buat tagihan invoice dan kuitansi pembayaran resmi dengan status pelunasan dan ekspor PDF.',
    intro:
      'Kelola penagihan proyek atau penjualan secara lebih tertib. Anda dapat beralih antara mode Invoice (faktur tagihan) dan Kuitansi (bukti terima pembayaran) dalam satu formulir yang sama.',
    categoryId: 'cat-bisnis',
    isPopular: true,
    isFeatured: true,
    isRecent: false,
    isPublished: true,
    hasDownload: true,
    instructions: [
      'Pilih mode dokumen: Invoice Tagihan atau Kuitansi Pembayaran.',
      'Masukkan nomor invoice, tanggal terbit, tanggal jatuh tempo atau tanggal bayar, serta status pembayaran.',
      'Tambahkan rincian produk/jasa dan instruksi transfer bank jika diperlukan.',
      'Klik Unduh PDF untuk menyimpan salinan tagihan atau bukti lunas.',
    ],
    exampleUsage:
      'Pengusaha katering menerbitkan Invoice #INV-2026-014 senilai Rp 6.000.000 dengan status Lunas setelah pelanggan melunasi DP dan pelunasan, lalu mengunduh versi Kuitansi sebagai bukti pembayaran.',
    formulaNote:
      'Total Tagihan = (Jumlah Item − Diskon) + Pajak + Ongkos/Biaya Lain. Sisa Tagihan = Total Tagihan − Jumlah Sudah Dibayar.',
    assumptions:
      'Dokumen PDF ini merupakan bukti administrasi komersial umum, bukan e-Faktur pajak resmi dari DJP.',
    faqs: [
      {
        question: 'Apa beda mode Invoice dan Kuitansi?',
        answer: 'Invoice digunakan untuk menagih pembayaran kepada klien, sedangkan Kuitansi menyatakan pembayaran telah diterima.',
      },
      {
        question: 'Apakah saya bisa menyimpan draf untuk diedit nanti?',
        answer: 'Ya, gunakan tombol Simpan Draf agar data tersimpan privat di browser Anda.',
      },
    ],
    seoTitle: 'Invoice & Receipt Generator Gratis – Buat Faktur & Kuitansi PDF',
    seoDescription: 'Generator invoice dan kuitansi online gratis untuk UMKM dan freelancer Indonesia. Lengkap dengan status bayar dan ekspor PDF rapi.',
    updatedAt: NOW,
  },
  {
    id: 'tool-03',
    slug: 'business-profit-calculator',
    number: '03',
    title: 'Business Profit Calculator',
    shortDescription: 'Hitung HPP, laba kotor, laba bersih, margin keuntungan, dan titik impas (BEP) usaha Anda.',
    intro:
      'Banyak usaha ramai transaksi namun kas tetap tipis karena biaya operasional tidak terhitung dengan benar. Kalkulator laba bisnis ini memetakan HPP, laba kotor, laba bersih, serta jumlah unit minimum agar Anda balik modal.',
    categoryId: 'cat-bisnis',
    isPopular: true,
    isFeatured: false,
    isRecent: false,
    isPublished: true,
    hasDownload: false,
    instructions: [
      'Masukkan biaya produksi atau modal barang per unit (HPP) serta harga jual per unit.',
      'Isi perkiraan target penjualan bulanan.',
      'Masukkan total biaya operasional tetap bulanan seperti sewa, gaji, listrik, dan promosi.',
      'Periksa laba kotor, laba bersih, margin, dan titik impas (BEP).',
    ],
    exampleUsage:
      'Kedai kopi menjual minuman seharga Rp 22.000 dengan HPP Rp 9.500 dan biaya tetap Rp 12.500.000/bulan. Kalkulator menunjukkan BEP sebesar 1.000 cup per bulan.',
    formulaNote:
      'Laba Kotor per Unit = Harga Jual − HPP. BEP (Unit) = Biaya Tetap ÷ Laba Kotor per Unit. Laba Bersih = (Laba Kotor per Unit × Volume) − Biaya Tetap.',
    assumptions:
      'Perhitungan belum memperhitungkan pajak penghasilan badan/UMKM (PPh Final) kecuali Anda memasukkannya ke dalam pos biaya operasional.',
    faqs: [
      {
        question: 'Apa arti BEP negatif atau tidak terdefinisi?',
        answer: 'Artinya harga jual per unit lebih kecil atau sama dengan HPP sehingga usaha tidak dapat menutup biaya tetap.',
      },
    ],
    seoTitle: 'Kalkulator Laba Bisnis & BEP Online Gratis – Hitung Margin Usaha',
    seoDescription: 'Hitung HPP, laba kotor, laba bersih, margin keuntungan, dan break-even point (BEP) usaha Anda secara akurat dan cepat.',
    updatedAt: NOW,
  },
  {
    id: 'tool-04',
    slug: 'freelance-fee-calculator',
    number: '04',
    title: 'Freelance Fee Calculator',
    shortDescription: 'Tentukan tarif jasa per jam dan harga proyek freelance berdasarkan target penghasilan bulanan.',
    intro:
      'Menentukan harga jasa sering menjadi tantangan terbesar bagi freelancer. Kalkulator ini membantu Anda menetapkan tarif yang masuk akal dengan memperhitungkan jam produktif, biaya langganan software, pajak pribadi, dan tingkat kerumitan proyek.',
    categoryId: 'cat-bisnis',
    isPopular: false,
    isFeatured: false,
    isRecent: true,
    isPublished: true,
    hasDownload: false,
    instructions: [
      'Masukkan target penghasilan bersih bulanan dan biaya operasional kerja seperti internet serta lisensi aplikasi.',
      'Tentukan jumlah jam kerja produktif (billable hours) per minggu.',
      'Atur durasi estimasi proyek, faktor kompleksitas, dan cadangan revisi.',
      'Gunakan angka rekomendasi harga proyek sebagai dasar penyusunan quotation.',
    ],
    exampleUsage:
      'Seorang UI designer menargetkan penghasilan Rp 12.000.000/bulan dengan biaya operasional Rp 1.500.000 dan 25 jam billable/minggu. Untuk proyek 24 jam tingkat menengah, kalkulator menghasilkan kisaran biaya ideal.',
    formulaNote:
      'Tarif per Jam Minimum = (Target Bulanan + Biaya Operasional) ÷ (Jam Billable Mingguan × 4). Harga Proyek = Tarif per Jam × Durasi × Faktor Kompleksitas × (1 + Cadangan Revisi%).',
    assumptions:
      'Asumsi 1 bulan kerja efektif adalah 4 minggu. Sisakan margin negosiasi sekitar 10–15% saat menyampaikan harga awal.',
    faqs: [
      {
        question: 'Kenapa jam billable tidak sama dengan 40 jam kerja?',
        answer: 'Sebagian waktu freelancer terpakai untuk komunikasi klien, revisi administrasi, marketing, dan pencarian proyek baru.',
      },
    ],
    seoTitle: 'Kalkulator Tarif Freelance & Harga Jasa Desain Gratis',
    seoDescription: 'Hitung tarif per jam dan rekomendasi harga proyek freelance berdasarkan target gaji bulanan, biaya alat kerja, dan kompleksitas proyek.',
    updatedAt: NOW,
  },
  {
    id: 'tool-05',
    slug: 'salary-overtime-calculator',
    number: '05',
    title: 'Salary & Overtime Calculator',
    shortDescription: 'Estimasi upah lembur dan take-home pay bulanan dengan asumsi pengali yang bisa disesuaikan.',
    intro:
      'Kalkulator Gaji & Lembur memudahkan pekerja maupun pemilik usaha kecil memperkirakan total penghasilan bersih bulanan termasuk lembur hari kerja dan hari libur sesuai koefisien yang dapat diedit.',
    categoryId: 'cat-bisnis',
    isPopular: false,
    isFeatured: false,
    isRecent: false,
    isPublished: true,
    hasDownload: false,
    instructions: [
      'Masukkan gaji pokok bulanan, tunjangan tetap/tidak tetap, serta potongan rutin.',
      'Atur jumlah hari kerja per bulan dan jam kerja standar per hari.',
      'Masukkan jam lembur pada hari kerja biasa dan hari libur.',
      'Ubah asumsi pembagi upah per jam (standar 173 jam) atau pengali lembur jika kebijakan perusahaan berbeda.',
    ],
    exampleUsage:
      'Karyawan dengan gaji pokok Rp 6.000.000 melakukan 6 jam lembur di hari kerja. Menggunakan pembagi 173 jam/bulan, sistem merinci upah jam pertama (1,5×) dan jam berikutnya (2×).',
    formulaNote:
      'Upah Sejam = Gaji Pokok ÷ Pembagi (default 173). Lembur Hari Kerja = Jam Pertama × 1,5 + Jam Berikutnya × 2. Take-Home Pay = Gaji Pokok + Tunjangan + Total Lembur − Potongan.',
    assumptions:
      'Bersifat simulasi edukatif. Aturan resmi ketenagakerjaan (PP No. 35 Tahun 2021) dan pemotongan PPh 21/BPJS dapat bervariasi mengikuti kebijakan masing-masing perusahaan.',
    faqs: [
      {
        question: 'Dari mana angka pembagi 173 berasal?',
        answer: 'Angka 173 merupakan pembagi standar perhitungan upah lembur per jam di Indonesia sesuai regulasi ketenagakerjaan.',
      },
    ],
    seoTitle: 'Kalkulator Gaji & Lembur Karyawan Indonesia Gratis',
    seoDescription: 'Hitung estimasi upah lembur hari kerja, hari libur, tunjangan, potongan, dan take-home pay bulanan dengan koefisien editable.',
    updatedAt: NOW,
  },
  {
    id: 'tool-06',
    slug: 'material-estimator',
    number: '06',
    title: 'Material Estimator',
    shortDescription: 'Hitung kebutuhan semen, pasir, bata, dan split beserta cadangan susut serta koefisien custom.',
    intro:
      'Material Estimator membantu kontraktor, tukang bangunan, maupun pemilik rumah memperkirakan volume material pokok sebelum belanja di toko bangunan. Semua koefisien AHSP dapat Anda sesuaikan.',
    categoryId: 'cat-konstruksi',
    isPopular: true,
    isFeatured: true,
    isRecent: false,
    isPublished: true,
    hasDownload: true,
    instructions: [
      'Pilih jenis pekerjaan konstruksi (Pasang Bata Merah, Hebel, Plesteran, Acian, atau Cor Beton).',
      'Masukkan dimensi panjang dan lebar/tinggi bidang kerja (dan ketebalan untuk pengecoran).',
      'Atur persentase cadangan sisa/waste material (lazimnya 5%–10%).',
      'Sesuaikan koefisien material bila menggunakan merek semen atau ukuran bata khusus, lalu unduh ringkasan.',
    ],
    exampleUsage:
      'Untuk dinding bata merah ukuran 10 m × 3 m (30 m²) dengan waste 5%, kalkulator menghitung perkiraan jumlah bata, sak semen 40 kg atau 50 kg, serta kubikasi pasir pasang.',
    formulaNote:
      'Volume Bersih = Panjang × Lebar/Tinggi (× Tebal untuk cor). Volume Hitung = Volume Bersih × (1 + Waste%). Kebutuhan Material = Volume Hitung × Koefisien per satuan.',
    assumptions:
      'Koefisien default menggunakan pendekatan umum pekerjaan bangunan di Indonesia. Hasil lapangan sangat dipengaruhi ketebalan spesi, kualitas pasir, dan kerapian pengerjaan.',
    faqs: [
      {
        question: 'Apakah saya bisa mengubah berat sak semen dari 40 kg ke 50 kg?',
        answer: 'Ya, tersedia pilihan ukuran kemasan sak 40 kg atau 50 kg yang langsung memperbarui jumlah sak.',
      },
    ],
    seoTitle: 'Kalkulator Kebutuhan Material Bangunan (Semen, Pasir, Bata)',
    seoDescription: 'Estimasi otomatis jumlah bata, sak semen, pasir, dan split untuk pasangan dinding, plesteran, acian, dan cor beton lengkap dengan waste.',
    updatedAt: NOW,
  },
  {
    id: 'tool-07',
    slug: 'renovation-budget-planner',
    number: '07',
    title: 'Renovation Budget Planner',
    shortDescription: 'Susun RAB renovasi rumah berdasarkan luas bangunan, kondisi, kualitas material, dan harga satuan editable.',
    intro:
      'Hindari pembengkakan biaya saat merenovasi rumah. Renovation Budget Planner menyajikan estimasi item pekerjaan lengkap yang harga satuan dan volumenya dapat Anda ubah mengikuti survei harga tukang setempat.',
    categoryId: 'cat-konstruksi',
    isPopular: true,
    isFeatured: false,
    isRecent: false,
    isPublished: true,
    hasDownload: true,
    instructions: [
      'Masukkan luas area yang direnovasi, kondisi bangunan saat ini, tipe renovasi, dan tingkat kualitas material.',
      'Klik Terapkan Estimasi Awal untuk mengisi item pekerjaan dasar otomatis.',
      'Ubah volume atau harga satuan tiap item sesuai penawaran mandor atau toko material.',
      'Atur dana tak terduga (contingency) dan unduh ringkasan RAB.',
    ],
    exampleUsage:
      'Renovasi ringan ruang keluarga seluas 36 m² kualitas standar menghasilkan daftar pos pembongkaran, pengecatan, lantai, plafon, dan instalasi listrik beserta cadangan 10%.',
    formulaNote:
      'Subtotal Item = Volume × Harga Satuan. Total RAB = Σ Subtotal Item + (Σ Subtotal Item × Dana Tak Terduga%).',
    assumptions:
      'Harga satuan awal adalah referensi indikatif umum dan bukan penawaran resmi kontraktor. Harga upah dan material sangat berbeda antar daerah di Indonesia.',
    faqs: [
      {
        question: 'Berapa idealnya persentase dana tak terduga renovasi?',
        answer: 'Umumnya 10% untuk renovasi ringan dan 15%–20% untuk renovasi total bangunan lama.',
      },
    ],
    seoTitle: 'Renovation Budget Planner – Kalkulator RAB Renovasi Rumah',
    seoDescription: 'Rencanakan biaya renovasi rumah dengan daftar pekerjaan lengkap, harga satuan yang bisa diedit, dan dana cadangan tak terduga.',
    updatedAt: NOW,
  },
  {
    id: 'tool-08',
    slug: 'tile-flooring-calculator',
    number: '08',
    title: 'Tile & Flooring Calculator',
    shortDescription: 'Hitung jumlah keping keramik/granit, jumlah dus, dan perkiraan biaya pasang lantai ruangan.',
    intro:
      'Menghitung jumlah dus keramik atau granit dengan tepat mencegah kekurangan motif yang berbeda batch saat pemasangan. Kalkulator ini juga menampilkan ilustrasi grid tata letak ruangan.',
    categoryId: 'cat-konstruksi',
    isPopular: false,
    isFeatured: false,
    isRecent: false,
    isPublished: true,
    hasDownload: false,
    instructions: [
      'Masukkan panjang dan lebar ruangan dalam satuan meter.',
      'Pilih atau isi ukuran keping keramik/granit dalam sentimeter (misalnya 60 × 60 cm).',
      'Masukkan isi keping per dus dan harga per dus.',
      'Tambahkan cadangan potongan/pemasangan (standar 5%–10%) lalu lihat hasil kebutuhan dus.',
    ],
    exampleUsage:
      'Ruang tidur 4 m × 3,5 m (14 m²) dengan granit 60 × 60 cm isi 4 keping/dus dan cadangan 10% membutuhkan 11 dus agar aman dari potongan sudut.',
    formulaNote:
      'Luas 1 Keping = (Panjang cm / 100) × (Lebar cm / 100). Kebutuhan Keping = Pembulatan Atas((Luas Ruangan × (1 + Allowance%)) ÷ Luas 1 Keping). Jumlah Dus = Pembulatan Atas(Kebutuhan Keping ÷ Isi/Dus).',
    assumptions:
      'Untuk pola pemasangan diagonal atau ruangan banyak lekukan, disarankan menaikkan cadangan ke 12%–15%.',
    faqs: [
      {
        question: 'Apakah harga yang dihitung sudah termasuk nat dan perekat?',
        answer: 'Belum. Estimasi biaya hanya menghitung pembelian dus keramik atau granit.',
      },
    ],
    seoTitle: 'Kalkulator Kebutuhan Keramik & Granit Lantai per Dus Gratis',
    seoDescription: 'Hitung jumlah keping dan dus keramik atau granit sesuai ukuran ruangan, cadangan potongan, dan estimasi total biaya material.',
    updatedAt: NOW,
  },
  {
    id: 'tool-09',
    slug: 'paint-coverage-calculator',
    number: '09',
    title: 'Paint Coverage Calculator',
    shortDescription: 'Hitung liter dan galon cat dinding akurat dengan pengurangan luas pintu serta jendela.',
    intro:
      'Kurangi sisa cat berlebih di gudang. Kalkulator ini menjumlahkan beberapa bidang dinding sekaligus, mengurangi bukaan pintu dan jendela, lalu memperkirakan volume cat untuk beberapa lapisan pengecatan.',
    categoryId: 'cat-konstruksi',
    isPopular: false,
    isFeatured: false,
    isRecent: false,
    isPublished: true,
    hasDownload: false,
    instructions: [
      'Tambahkan daftar bidang dinding beserta panjang dan tingginya.',
      'Masukkan total luas pintu dan jendela yang tidak dicat.',
      'Atur daya sebar cat sesuai label kemasan (umumnya 10–12 m²/liter) dan jumlah lapisan (biasanya 2 lapis).',
      'Lihat total liter, rekomendasi ukuran galon/pail, dan perkiraan biaya cat.',
    ],
    exampleUsage:
      'Kamar 3 m × 4 m tinggi 3 m memiliki luas dinding kotor 42 m². Setelah dikurangi pintu dan jendela 3,5 m², pengecatan 2 lapis membutuhkan sekitar 7 liter cat.',
    formulaNote:
      'Luas Bersih = Σ(Panjang × Tinggi) − Luas Bukaan. Total Liter = (Luas Bersih × Jumlah Lapisan) ÷ Daya Sebar per Liter.',
    assumptions:
      'Dinding baru yang belum dilapisi cat dasar (sealer/primer) cenderung lebih boros menyerap cat sehingga disarankan menambah 10% cadangan.',
    faqs: [
      {
        question: 'Berapa ukuran kemasan cat umum di Indonesia?',
        answer: 'Cat tembok biasanya tersedia dalam ukuran galon 2,5 liter / 3,5 kg serta pail besar 20 liter / 25 kg.',
      },
    ],
    seoTitle: 'Kalkulator Kebutuhan Cat Dinding Rumah (Liter & Galon)',
    seoDescription: 'Hitung kebutuhan liter dan biaya cat tembok rumah dengan pengurangan luas pintu/jendela, daya sebar per liter, dan jumlah lapisan.',
    updatedAt: NOW,
  },
  {
    id: 'tool-10',
    slug: 'brand-color-generator',
    number: '10',
    title: 'Brand Color Generator',
    shortDescription: 'Bangun palet warna harmonis (complementary, analogous, triadic) lengkap dengan HEX, RGB, dan ekspor CSS.',
    intro:
      'Desainer dan pemilik brand membutuhkan kombinasi warna yang selaras dan mudah dibaca. Pilih warna utama Anda, jelajahi skema harmoni otomatis, salin kode HEX/RGB, atau unduh variabel CSS siap pakai.',
    categoryId: 'cat-desain',
    isPopular: true,
    isFeatured: true,
    isRecent: false,
    isPublished: true,
    hasDownload: true,
    instructions: [
      'Pilih warna utama brand menggunakan pemilih warna atau klik tombol Acak Warna.',
      'Pilih skema harmoni: Complementary, Analogous, Triadic, atau Monochromatic.',
      'Klik nilai HEX atau RGB pada setiap kartu swatch untuk menyalin kode warna.',
      'Periksa skor kontras teks (WCAG AA) dan ekspor palet ke file CSS atau JSON.',
    ],
    exampleUsage:
      'Brand teknologi memilih warna lime green #84CC16 sebagai aksen lalu menghasilkan palet pelengkap netral gelap dan warna pendukung analogous untuk antarmuka web.',
    formulaNote:
      'Konversi dilakukan dari ruang warna HEX → RGB → HSL. Complementary menggeser Hue +180°, Analogous ±30°, Triadic ±120°. Rasio kontras mengikuti rumus luminansi relatif WCAG 2.1.',
    assumptions:
      'Warna di layar monitor (RGB) dapat terlihat sedikit berbeda saat dicetak ke media kertas (CMYK).',
    faqs: [
      {
        question: 'Apa arti rasio kontras WCAG AA 4.5:1?',
        answer: 'Rasio minimal agar teks berukuran normal tetap nyaman dan jelas terbaca di atas warna latar belakang tertentu.',
      },
    ],
    seoTitle: 'Brand Color Generator – Buat Palet Warna HEX & RGB Online',
    seoDescription: 'Generator palet warna brand gratis dengan harmoni complementary, analogous, triadic, uji kontras WCAG, dan ekspor CSS.',
    updatedAt: NOW,
  },
  {
    id: 'tool-11',
    slug: 'social-media-size-finder',
    number: '11',
    title: 'Social Media Size Finder',
    shortDescription: 'Panduan ukuran gambar & video terbaru Instagram, TikTok, Facebook, YouTube, serta unduh referensi PNG.',
    intro:
      'Pastikan desain konten tidak terpotong saat diunggah. Telusuri ukuran rekomendasi berbagai platform media sosial lengkap dengan pratinjau rasio visual dan fitur unduh kartu panduan PNG.',
    categoryId: 'cat-desain',
    isPopular: false,
    isFeatured: false,
    isRecent: true,
    isPublished: true,
    hasDownload: true,
    instructions: [
      'Pilih platform (Instagram, TikTok, Facebook, YouTube, atau Kustom).',
      'Klik format konten seperti Feed Portrait, Reels, Thumbnail, atau Banner.',
      'Perhatikan rasio aspek, lebar, tinggi piksel, dan panduan area aman.',
      'Klik Unduh Panduan PNG untuk menyimpan template ukuran sebagai referensi desain.',
    ],
    exampleUsage:
      'Tim konten mengecek ukuran feed portrait Instagram 1080 × 1350 px (4:5) dan mengunduh gambar panduan PNG untuk diimpor ke aplikasi desain.',
    formulaNote:
      'Rasio aspek dihitung dari penyederhanaan pembagian faktor persekutuan terbesar (FPB) antara lebar dan tinggi piksel.',
    assumptions:
      'Platform media sosial dapat memperbarui batas tampilan antarmuka sewaktu-waktu; tetap beri ruang aman dari tepi layar untuk teks penting.',
    faqs: [
      {
        question: 'Apakah ukuran kustom bisa diunduh juga?',
        answer: 'Ya, masukkan lebar dan tinggi piksel sesuai kebutuhan Anda lalu unduh kartu panduannya dalam format PNG.',
      },
    ],
    seoTitle: 'Social Media Size Finder – Ukuran Konten IG, TikTok, YT',
    seoDescription: 'Cek panduan ukuran gambar dan video terbaru untuk Instagram, TikTok, Facebook, dan YouTube lengkap dengan visual guide & unduh PNG.',
    updatedAt: NOW,
  },
  {
    id: 'tool-12',
    slug: 'font-pairing-generator',
    number: '12',
    title: 'Font Pairing Generator',
    shortDescription: 'Uji kombinasi heading dan body font Google Fonts secara langsung dan salin kode CSS.',
    intro:
      'Pemilihan pasangan huruf menentukan karakter visual sebuah website atau brosur. Coba berbagai kombinasi font heading dan paragraf secara real-time lalu salin deklarasi CSS serta tautan impor Google Fonts.',
    categoryId: 'cat-desain',
    isPopular: false,
    isFeatured: false,
    isRecent: false,
    isPublished: true,
    hasDownload: false,
    instructions: [
      'Pilih salah satu rekomendasi pasangan font kurasi atau kombinasikan sendiri heading dan body font.',
      'Ubah teks contoh agar sesuai dengan bahasa atau nama brand proyek Anda.',
      'Atur ukuran judul, ukuran paragraf, dan jarak baris untuk menguji kenyamanan baca.',
      'Klik Salin CSS untuk menyalin kode siap tempel ke stylesheet Anda.',
    ],
    exampleUsage:
      'Sebuah portal edukasi memasangkan Plus Jakarta Sans untuk judul dengan DM Sans untuk artikel panjang agar tampil modern sekaligus mudah dibaca di layar ponsel.',
    formulaNote:
      'Skala keterbacaan direkomendasikan pada ukuran teks isi 15–17px dengan tinggi baris (line-height) 1.5–1.75.',
    assumptions:
      'Semua font yang ditampilkan berasal dari katalog terbuka Google Fonts yang gratis untuk keperluan komersial maupun pribadi.',
    faqs: [
      {
        question: 'Apakah kode CSS sudah termasuk link impor Google Fonts?',
        answer: 'Ya, hasil salinan menyertakan baris @import dan deklarasi CSS variabel font-family.',
      },
    ],
    seoTitle: 'Font Pairing Generator – Preview Kombinasi Google Fonts & CSS',
    seoDescription: 'Cari dan uji pasangan heading & body font modern secara langsung dengan contoh teks bebas edit dan tombol salin kode CSS.',
    updatedAt: NOW,
  },
  {
    id: 'tool-13',
    slug: 'print-layout-calculator',
    number: '13',
    title: 'Print Layout Calculator',
    shortDescription: 'Hitung ukuran cetak dengan bleed, safe margin, resolusi piksel DPI, dan estimasi isi per lembar cetak.',
    intro:
      'Siapkan file siap cetak tanpa drama teks terpotong pisau. Kalkulator ini menghitung ukuran total termasuk bleed, batas area aman, konversi ukuran piksel berdasarkan DPI, serta estimasi jumlah potong pada lembar A3+ atau Plano.',
    categoryId: 'cat-desain',
    isPopular: false,
    isFeatured: false,
    isRecent: true,
    isPublished: true,
    hasDownload: false,
    instructions: [
      'Pilih ukuran kertas jadi (A3, A4, A5, F4, Kartu Nama, atau Kustom).',
      'Tentukan ukuran bleed (umumnya 3 mm per sisi) dan safe margin dalam.',
      'Pilih target resolusi DPI (300 DPI untuk cetak jarak dekat, 150 DPI untuk spanduk sedang).',
      'Periksa estimasi jumlah item yang muat pada satu lembar cetak A3+ beserta pratinjau visual.',
    ],
    exampleUsage:
      'Desainer kartu nama 90 × 55 mm dengan bleed 3 mm memperoleh ukuran kanvas 96 × 61 mm (1134 × 720 px pada 300 DPI) dan muat hingga 24 kartu pada lembar cetak A3+.',
    formulaNote:
      'Lebar Total = Lebar Jadi + (2 × Bleed). Piksel = (mm ÷ 25,4) × DPI. Estimasi susun lembar cetak menguji orientasi potret dan lanskap lalu mengambil jumlah terbanyak.',
    assumptions:
      'Konfirmasi kembali toleransi area jepit mesin (gripper margin) kepada percetakan langganan Anda.',
    faqs: [
      {
        question: 'Apa itu bleed dalam percetakan?',
        answer: 'Bleed adalah area ekstra di luar garis potong untuk mencegah munculnya tepi putih apabila pisau potong sedikit bergeser.',
      },
    ],
    seoTitle: 'Print Layout Calculator – Hitung Bleed, Margin, DPI & Isi A3+',
    seoDescription: 'Hitung ukuran cetak lengkap dengan bleed, safe margin, resolusi piksel DPI, dan estimasi potongan per lembar A3+ atau Plano.',
    updatedAt: NOW,
  },
  {
    id: 'tool-14',
    slug: 'product-pricing-calculator',
    number: '14',
    title: 'Product Pricing Calculator',
    shortDescription: 'Hitung harga jual marketplace dengan admin, afiliasi, kemasan, subsidi ongkir, dan target profit.',
    intro:
      'Menjual produk di marketplace dengan asal menambahkan margin sering membuat keuntungan habis tergerus biaya admin dan komisi afiliasi. Kalkulator ini menghitung mundur harga jual ideal agar laba bersih Anda tetap utuh.',
    categoryId: 'cat-marketing',
    isPopular: true,
    isFeatured: true,
    isRecent: false,
    isPublished: true,
    hasDownload: false,
    instructions: [
      'Masukkan modal produk (HPP), biaya kemasan/packing, dan subsidi ongkir per pesanan.',
      'Isi persentase biaya admin marketplace serta komisi afiliasi atau promo wajib.',
      'Pilih mode target laba: Persentase Margin Bersih atau Nominal Rupiah per pcs.',
      'Gunakan harga jual rekomendasi agar target laba tercapai setelah seluruh potongan.',
    ],
    exampleUsage:
      'Produk dengan HPP Rp 45.000, packing Rp 3.000, admin 8%, komisi afiliasi 5%, dan target margin bersih 20% membutuhkan harga jual di atas Rp 71.600.',
    formulaNote:
      'Mode Margin: Harga Jual = (HPP + Packing + Subsidi) ÷ (1 − Admin% − Afiliasi% − Target Margin%). Mode Nominal: Harga Jual = (HPP + Packing + Subsidi + Target Rp) ÷ (1 − Admin% − Afiliasi%).',
    assumptions:
      'Persentase potongan berbeda antar platform dan kategori produk. Pastikan memeriksa tarif terbaru pada pusat penjual masing-masing marketplace.',
    faqs: [
      {
        question: 'Kenapa harga jual lebih besar dari sekadar menambah 20%?',
        answer: 'Karena biaya admin dan komisi afiliasi dihitung dari harga jual akhir, bukan dari modal awal.',
      },
    ],
    seoTitle: 'Kalkulator Harga Jual Produk Marketplace (Bebas Rugi)',
    seoDescription: 'Hitung harga jual ideal produk online dengan memperhitungkan HPP, admin marketplace, komisi afiliasi, packing, dan target profit bersih.',
    updatedAt: NOW,
  },
  {
    id: 'tool-15',
    slug: 'promo-bundle-calculator',
    number: '15',
    title: 'Promo & Bundle Calculator',
    shortDescription: 'Simulasi diskon, harga bundling, penghematan pelanggan, dan profit bersih setelah promosi.',
    intro:
      'Sebelum menjalankan kampanye tanggal kembar atau paket bundling, uji dulu dampaknya terhadap laba. Kalkulator ini memperlihatkan seberapa besar tambahan penjualan yang diperlukan untuk menyamai laba sebelum promo.',
    categoryId: 'cat-marketing',
    isPopular: false,
    isFeatured: false,
    isRecent: false,
    isPublished: true,
    hasDownload: false,
    instructions: [
      'Masukkan harga normal per unit dan HPP per unit.',
      'Tentukan jumlah produk dalam satu paket bundle.',
      'Pilih jenis promo (Diskon Persen atau Potongan Nominal) serta biaya bonus/hadiah jika ada.',
      'Bandingkan laba per transaksi dan kenaikan volume penjualan minimum yang diperlukan.',
    ],
    exampleUsage:
      'Paket isi 3 produk harga normal Rp 50.000 (HPP Rp 25.000) dengan diskon 20% menghasilkan penghematan Rp 30.000 bagi pembeli dan laba bersih Rp 45.000/paket.',
    formulaNote:
      'Harga Normal Paket = Harga × Jumlah. Harga Promo = Harga Normal Paket − Diskon. Laba Promo = Harga Promo − (HPP × Jumlah) − Biaya Bonus.',
    assumptions:
      'Belum memperhitungkan biaya iklan per konversi (CPA/ROAS) kecuali Anda memasukkannya ke kolom biaya bonus.',
    faqs: [
      {
        question: 'Kapan promo bundle merugikan?',
        answer: 'Jika nilai laba setelah promo bernilai nol atau negatif, setiap pesanan justru mengurangi kas usaha.',
      },
    ],
    seoTitle: 'Kalkulator Promo & Harga Bundle Online Gratis',
    seoDescription: 'Simulasikan diskon, paket bundling, nominal hemat pembeli, profit akhir, dan kenaikan volume penjualan minimum.',
    updatedAt: NOW,
  },
  {
    id: 'tool-16',
    slug: 'content-brief-generator',
    number: '16',
    title: 'Content Brief Generator',
    shortDescription: 'Susun ide headline, hook pembuka, kerangka caption, CTA, dan content brief terstruktur tanpa ribet.',
    intro:
      'Content Brief Generator menyusun kerangka brief konten terstruktur berdasarkan topik, audiens, platform, dan tujuan kampanye Anda menggunakan template strategi konten praktis Indonesia.',
    categoryId: 'cat-marketing',
    isPopular: false,
    isFeatured: false,
    isRecent: true,
    isPublished: true,
    hasDownload: true,
    instructions: [
      'Masukkan topik utama konten dan siapa target audiensnya.',
      'Pilih platform (Instagram, TikTok, YouTube, LinkedIn, atau Blog).',
      'Pilih tujuan konten (Edukasi, Awareness, Penjualan, atau Engagement) dan gaya bahasa.',
      'Salin atau unduh dokumen Content Brief TXT untuk tim kreatif.',
    ],
    exampleUsage:
      'Pemilik UMKM skincare mengisi topik "kesalahan memakai sunscreen" untuk target pekerja kantoran di TikTok dengan tujuan edukasi dan langsung mendapat 5 ide judul, hook 3 detik, dan struktur skrip.',
    formulaNote:
      'Berbasis pola copywriting teruji (AIDA & Problem–Agitate–Solve) yang disusun secara deterministik sesuai input pengguna.',
    assumptions:
      'Hasil generator adalah kerangka awal yang perlu disesuaikan kembali dengan keunikan suara brand dan fakta produk Anda.',
    faqs: [
      {
        question: 'Apakah tool ini menyimpan ide konten saya di server?',
        answer: 'Tidak. Brief disusun langsung di browser Anda tanpa dikirim ke layanan eksternal.',
      },
    ],
    seoTitle: 'Content Brief Generator Online Gratis – Ide Hook & Outline',
    seoDescription: 'Buat kerangka content brief, ide headline, hook pembuka, outline caption, dan CTA untuk Instagram, TikTok, YouTube, dan Blog.',
    updatedAt: NOW,
  },
  {
    id: 'tool-17',
    slug: 'loan-simulator',
    number: '17',
    title: 'Cicilan & Loan Simulator',
    shortDescription: 'Simulasikan cicilan bulanan, total bunga, dan tabel angsuran metode Flat, Efektif, atau Anuitas.',
    intro:
      'Pahami beban pembayaran sebelum mengajukan pinjaman modal kerja, KPR, atau kredit kendaraan. Bandingkan tiga metode perhitungan bunga yang paling umum digunakan lembaga keuangan di Indonesia.',
    categoryId: 'cat-keuangan',
    isPopular: true,
    isFeatured: false,
    isRecent: false,
    isPublished: true,
    hasDownload: false,
    instructions: [
      'Masukkan pokok pinjaman dan suku bunga per tahun (%).',
      'Tentukan jangka waktu atau tenor dalam bulan.',
      'Pilih metode perhitungan bunga: Flat, Efektif (Sliding), atau Anuitas.',
      'Tinjau cicilan per bulan, total bunga, grafik sisa pokok, dan jadwal angsuran.',
    ],
    exampleUsage:
      'Pinjaman Rp 100.000.000 tenor 36 bulan dengan bunga 10% per tahun dapat langsung dibandingkan selisih total bunganya antara skema Flat dan Anuitas.',
    formulaNote:
      'Flat: Pokok = P/n, Bunga = P×r/12. Efektif: Pokok = P/n, Bunga = Sisa Pokok×r/12. Anuitas: Angsuran = P × [i(1+i)^n] / [(1+i)^n − 1].',
    assumptions:
      'Hanya bersifat simulasi edukasi. Cicilan riil bank/leasing dapat mencakup biaya provisi, administrasi, asuransi jiwa/kendaraan, atau bunga floating.',
    faqs: [
      {
        question: 'Mana bunga yang lebih ringan antara Flat dan Efektif dengan angka sama?',
        answer: 'Pada persentase angka yang sama, metode Efektif dan Anuitas memiliki total bunga jauh lebih kecil daripada Flat.',
      },
    ],
    seoTitle: 'Simulasi Cicilan & Pinjaman Online (Flat, Efektif, Anuitas)',
    seoDescription: 'Hitung cicilan bulanan, total bunga, dan tabel angsuran lengkap menggunakan metode bunga Flat, Efektif, dan Anuitas.',
    updatedAt: NOW,
  },
  {
    id: 'tool-18',
    slug: 'travel-cost-calculator',
    number: '18',
    title: 'Travel Cost Calculator',
    shortDescription: 'Hitung total biaya perjalanan darat (BBM, tol, parkir, biaya lain) dan patungan per penumpang.',
    intro:
      'Rencanakan mudik, perjalanan dinas, atau liburan akhir pekan dengan estimasi biaya BBM, tarif tol, parkir, dan makan yang realistis beserta pembagian biaya per orang.',
    categoryId: 'cat-keuangan',
    isPopular: false,
    isFeatured: false,
    isRecent: false,
    isPublished: true,
    hasDownload: false,
    instructions: [
      'Masukkan jarak tempuh sekali jalan (km) dan aktifkan opsi Pulang-Pergi bila diperlukan.',
      'Isi konsumsi BBM rata-rata kendaraan (km/liter) dan harga BBM per liter.',
      'Masukkan perkiraan biaya tol, parkir, dan pengeluaran tambahan lain.',
      'Atur jumlah penumpang untuk menghitung biaya patungan per orang.',
    ],
    exampleUsage:
      'Perjalanan Jakarta–Bandung pulang-pergi 300 km dengan konsumsi 12 km/L, BBM Rp 12.100/L, tol Rp 160.000, dan parkir Rp 25.000 dibagi 4 orang.',
    formulaNote:
      'Total Jarak = Jarak × (PP ? 2 : 1). Liter BBM = Total Jarak ÷ Konsumsi km/L. Total Biaya = (Liter BBM × Harga BBM) + Tol + Parkir + Lainnya.',
    assumptions:
      'Konsumsi BBM aktual sangat dipengaruhi kemacetan, muatan kendaraan, tekanan ban, dan gaya berkendara.',
    faqs: [
      {
        question: 'Berapa konsumsi BBM umum mobil keluarga di Indonesia?',
        answer: 'Mobil LCGC/MPV di jalan tol rata-rata berada di kisaran 12–16 km/liter, sementara dalam kota sekitar 8–12 km/liter.',
      },
    ],
    seoTitle: 'Kalkulator Biaya Perjalanan Darat – Hitung BBM, Tol & Patungan',
    seoDescription: 'Perkirakan biaya BBM, tol, parkir, dan pengeluaran perjalanan mobil atau motor lengkap dengan fitur hitung patungan per orang.',
    updatedAt: NOW,
  },
  {
    id: 'tool-19',
    slug: 'event-budget-planner',
    number: '19',
    title: 'Event Budget Planner',
    shortDescription: 'Atur anggaran acara pernikahan, seminar, atau gathering berdasarkan jumlah tamu dan pos vendor.',
    intro:
      'Pantau agar pengeluaran acara tidak melampaui plafon anggaran. Masukkan jumlah tamu undangan, biaya katering per pax, venue, dekorasi, dokumentasi, dan pos tambahan yang dapat diubah bebas.',
    categoryId: 'cat-keuangan',
    isPopular: false,
    isFeatured: false,
    isRecent: false,
    isPublished: true,
    hasDownload: true,
    instructions: [
      'Pilih jenis acara untuk memuat preset pos anggaran awal (Pernikahan, Seminar, Ulang Tahun, Gathering).',
      'Masukkan jumlah tamu undangan dan target anggaran maksimal.',
      'Ubah nominal tiap pos vendor termasuk biaya katering per orang.',
      'Pantau selisih sisa/lebih anggaran dan biaya rata-rata per tamu.',
    ],
    exampleUsage:
      'Seminar 100 peserta dengan venue Rp 6.000.000, katering Rp 55.000/orang, dokumentasi, dan perlengkapan langsung memperlihatkan total anggaran dan biaya per peserta.',
    formulaNote:
      'Total Katering = Jumlah Tamu × Biaya per Pax. Total Anggaran = Venue + Katering + Dekorasi + Dokumentasi + Pos Lainnya.',
    assumptions:
      'Simpan cadangan 5%–10% untuk biaya overtime gedung atau konsumsi kru tambahan.',
    faqs: [
      {
        question: 'Apakah rencana anggaran tersimpan di perangkat saya?',
        answer: 'Ya, Anda dapat menyimpannya ke IndexedDB lokal browser dan menghapusnya kapan saja.',
      },
    ],
    seoTitle: 'Event Budget Planner – Kalkulator Anggaran Acara & Pernikahan',
    seoDescription: 'Susun budget acara pernikahan, seminar, ulang tahun, dan gathering lengkap dengan hitung katering per tamu dan sisa plafon anggaran.',
    updatedAt: NOW,
  },
  {
    id: 'tool-20',
    slug: 'electricity-cost-calculator',
    number: '20',
    title: 'Electricity Cost Calculator',
    shortDescription: 'Hitung pemakaian kWh dan perkiraan tagihan listrik PLN bulanan dari daftar peralatan rumah.',
    intro:
      'Ketahui perangkat mana yang paling banyak menyumbang tagihan listrik setiap bulan. Tambahkan daftar alat listrik beserta daya watt, jumlah unit, jam pemakaian harian, dan golongan tarif PLN Anda.',
    categoryId: 'cat-keuangan',
    isPopular: true,
    isFeatured: false,
    isRecent: true,
    isPublished: true,
    hasDownload: false,
    instructions: [
      'Pilih golongan tarif listrik PLN atau masukkan tarif Rp/kWh secara manual.',
      'Tambahkan daftar perangkat listrik seperti AC, kulkas, lampu, mesin cuci, dan laptop.',
      'Masukkan daya (Watt), jumlah unit, dan durasi pemakaian per hari.',
      'Lihat grafik kontribusi konsumsi tiap alat serta estimasi biaya harian dan bulanan.',
    ],
    exampleUsage:
      'Satu unit AC 400 Watt menyala 8 jam/hari selama 30 hari mengonsumsi 96 kWh/bulan atau sekitar Rp 138.691 pada tarif Rp 1.444,70/kWh.',
    formulaNote:
      'kWh/Bulan = (Watt × Jumlah Unit × Jam/Hari × Hari/Bulan) ÷ 1.000. Estimasi Biaya = Total kWh × Tarif Rp/kWh.',
    assumptions:
      'Tarif referensi nonsubsidi dapat berubah mengikuti penyesuaian tarif tenaga listrik (tariff adjustment). Belum termasuk pajak penerangan jalan (PPJ) daerah dan biaya admin pembelian token.',
    faqs: [
      {
        question: 'Kenapa tagihan asli bisa sedikit berbeda dari hasil hitung?',
        answer: 'Perangkat inverter (AC, kulkas) memiliki konsumsi watt dinamis dan tagihan PLN biasanya juga memuat PPJ daerah sekitar 3%–10%.',
      },
    ],
    seoTitle: 'Kalkulator Biaya Listrik PLN Online – Hitung kWh & Tagihan',
    seoDescription: 'Perkirakan pemakaian kWh dan biaya tagihan listrik PLN bulanan dari semua peralatan rumah atau kantor secara rinci.',
    updatedAt: NOW,
  },
];
