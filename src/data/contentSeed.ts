import {
  AdsenseSettings,
  AnalyticsSettings,
  Article,
  FaqRecord,
  MediaItem,
  NavigationItem,
  SiteSettings,
  StaticPage,
} from '../types';

const NOW = '2026-12-30T00:00:00.000Z';

export const HERO_IMAGE_PATH = '/src/assets/images/hero_sketzapedia_workspace_1798640625891.jpg';
export const IMG_BUSINESS = '/src/assets/images/article_quotation_business_1798640624292.jpg';
export const IMG_CONSTRUCTION = '/src/assets/images/article_construction_blueprint_1798640625862.jpg';
export const IMG_DESIGN = '/src/assets/images/article_design_palette_1798640624457.jpg';
export const IMG_MARKETING = '/src/assets/images/article_pricing_marketing_1798640626067.jpg';

export const SEED_ARTICLES: Article[] = [
  {
    id: 'art-01',
    slug: 'cara-membuat-surat-penawaran-harga',
    title: 'Cara Membuat Surat Penawaran Harga yang Rapi dan Meyakinkan',
    excerpt:
      'Pelajari struktur surat penawaran harga (SPH) yang jelas agar calon klien cepat memahami rincian biaya, ruang lingkup, dan syarat pembayaran.',
    content: `
      <p>Surat penawaran harga atau quotation sering menjadi dokumen pertama yang menentukan kesan profesional sebuah usaha di mata calon klien. Dokumen yang membingungkan dapat menunda persetujuan proyek meskipun kualitas layanan Anda sebenarnya baik.</p>
      <h2>Komponen Wajib dalam Surat Penawaran</h2>
      <ul>
        <li><strong>Identitas lengkap pengirim dan penerima</strong>: Nama usaha, alamat, nomor telepon, email, serta nama penanggung jawab klien.</li>
        <li><strong>Nomor surat dan masa berlaku</strong>: Masa berlaku biasanya 14 hingga 30 hari agar harga terlindung dari perubahan biaya bahan baku atau kurs.</li>
        <li><strong>Rincian barang atau jasa</strong>: Uraikan deskripsi singkat, satuan, kuantitas, harga satuan, dan subtotal tiap baris.</li>
        <li><strong>Diskon, pajak, dan biaya tambahan</strong>: Pisahkan subtotal dengan PPN 11% (jika PKP) serta ongkos kirim atau biaya instalasi.</li>
        <li><strong>Syarat pembayaran dan termin</strong>: Cantumkan skema DP, pelunasan, dan estimasi waktu pengerjaan.</li>
      </ul>
      <h2>Tips Agar Penawaran Lebih Cepat Disetujui</h2>
      <p>Hindari istilah teknis yang terlalu rumit tanpa penjelasan singkat. Cantumkan catatan mengenai hal-hal yang tidak termasuk dalam paket agar tidak terjadi salah paham ketika proyek berlangsung.</p>
      <p>Anda dapat langsung menyusun draf dan mengekspor dokumen PDF rapi melalui tool <strong>Quotation Generator</strong> di Sketzapedia.</p>
    `,
    categoryId: 'cat-bisnis',
    tags: ['quotation', 'surat penawaran', 'umkm'],
    featuredImage: IMG_BUSINESS,
    imageAlt: 'Dokumen penawaran bisnis dan kalkulator minimalis di atas meja putih',
    author: 'Tim Editorial Sketzapedia',
    readTimeMinutes: 5,
    status: 'published',
    publishedAt: '2026-12-20',
    seoTitle: 'Cara Membuat Surat Penawaran Harga Profesional & Rapi',
    seoDescription: 'Panduan lengkap menyusun surat penawaran harga (quotation) untuk bisnis dan freelancer Indonesia lengkap dengan komponen wajib.',
    canonicalUrl: 'https://sketzapedia.com/artikel/cara-membuat-surat-penawaran-harga',
    updatedAt: NOW,
  },
  {
    id: 'art-02',
    slug: 'cara-menghitung-keuntungan-usaha',
    title: 'Cara Menghitung Keuntungan Usaha agar Tidak Merasa Ramai Tapi Rugi',
    excerpt:
      'Pahami perbedaan laba kotor, laba bersih, HPP, dan titik impas (BEP) supaya arus kas usaha kecil selalu sehat dan terukur.',
    content: `
      <p>Banyak pemilik usaha baru menghitung untung hanya dari selisih harga beli dan harga jual barang. Padahal di luar modal barang masih ada biaya sewa, listrik, gaji, promosi, hingga kemasan.</p>
      <h2>1. Hitung HPP Secara Jujur</h2>
      <p>Harga Pokok Penjualan (HPP) mencakup bahan baku utama, bahan pendukung, kemasan langsung, dan biaya pengiriman masuk. Jangan lupa memperhitungkan barang rusak atau susut.</p>
      <h2>2. Bedakan Laba Kotor dan Laba Bersih</h2>
      <p><strong>Laba kotor</strong> adalah penjualan dikurangi HPP. Dari laba kotor inilah usaha membayar seluruh biaya operasional tetap. Sisa akhirnya baru disebut <strong>laba bersih</strong>.</p>
      <h2>3. Ketahui Titik Impas (BEP)</h2>
      <p>BEP unit didapat dari total biaya tetap bulanan dibagi laba kotor per unit. Dengan mengetahui BEP, Anda mempunyai target penjualan minimum yang jelas setiap bulan.</p>
      <p>Gunakan <strong>Business Profit Calculator</strong> untuk menguji berbagai skenario harga jual dan volume penjualan usaha Anda.</p>
    `,
    categoryId: 'cat-bisnis',
    tags: ['laba bersih', 'hpp', 'bep'],
    featuredImage: IMG_MARKETING,
    imageAlt: 'Kotak kemasan putih dan catatan keuangan usaha kecil',
    author: 'Tim Editorial Sketzapedia',
    readTimeMinutes: 6,
    status: 'published',
    publishedAt: '2026-12-18',
    seoTitle: 'Cara Menghitung Keuntungan Usaha, HPP, dan BEP dengan Benar',
    seoDescription: 'Langkah praktis menghitung HPP, laba kotor, laba bersih, margin, dan titik impas (BEP) bagi UMKM dan usaha pemula.',
    canonicalUrl: 'https://sketzapedia.com/artikel/cara-menghitung-keuntungan-usaha',
    updatedAt: NOW,
  },
  {
    id: 'art-03',
    slug: 'cara-menghitung-kebutuhan-material-bangunan',
    title: 'Cara Menghitung Kebutuhan Material Bangunan untuk Pekerjaan Dinding',
    excerpt:
      'Ringkasan praktis menghitung jumlah bata, sak semen, dan kubikasi pasir sebelum memulai pembangunan atau renovasi rumah.',
    content: `
      <p>Memperkirakan kebutuhan material sebelum membeli membantu menjaga anggaran konstruksi tetap terkendali sekaligus mengurangi sisa bahan yang menumpuk di halaman.</p>
      <h2>Langkah Dasar Menghitung Dinding</h2>
      <ol>
        <li>Ukur panjang dan tinggi setiap dinding lalu kalikan untuk memperoleh luas kotor dalam m².</li>
        <li>Kurangi luas bukaan pintu dan jendela agar estimasi tidak berlebihan.</li>
        <li>Kalikan luas bersih dengan koefisien jenis pekerjaan (pasang bata merah, bata ringan/hebel, plesteran, atau acian).</li>
        <li>Tambahkan cadangan sisa potongan sebesar 5%–10%.</li>
      </ol>
      <h2>Mengapa Koefisien Bisa Berbeda?</h2>
      <p>Ukuran bata lokal sering bervariasi antar daerah, begitu juga ketebalan spesi adukan tukang. Karena itu, selalu gunakan kalkulator yang mengizinkan penyesuaian koefisien seperti <strong>Material Estimator</strong> di Sketzapedia.</p>
    `,
    categoryId: 'cat-konstruksi',
    tags: ['material bangunan', 'semen', 'bata'],
    featuredImage: IMG_CONSTRUCTION,
    imageAlt: 'Sampel keramik, batu alam, penggaris kayu, dan gulungan gambar kerja',
    author: 'Tim Editorial Sketzapedia',
    readTimeMinutes: 5,
    status: 'published',
    publishedAt: '2026-12-15',
    seoTitle: 'Cara Menghitung Kebutuhan Material Bangunan (Semen, Pasir, Bata)',
    seoDescription: 'Panduan mudah menghitung volume bata, sak semen, dan pasir pasang untuk pekerjaan dinding rumah beserta cadangan waste.',
    canonicalUrl: 'https://sketzapedia.com/artikel/cara-menghitung-kebutuhan-material-bangunan',
    updatedAt: NOW,
  },
  {
    id: 'art-04',
    slug: 'cara-membuat-invoice-profesional',
    title: 'Cara Membuat Invoice Profesional dan Mengelola Status Pembayaran',
    excerpt:
      'Susun nomor faktur yang berurutan, tanggal jatuh tempo yang tegas, serta kuitansi lunas yang rapi agar pencatatan arus kas mudah diaudit.',
    content: `
      <p>Invoice bukan sekadar rincian tagihan, melainkan dokumen kontrol piutang usaha. Sistem penomoran yang konsisten sangat membantu saat pembukuan akhir bulan maupun pemeriksaan pajak.</p>
      <h2>Format Penomoran yang Mudah Dilacak</h2>
      <p>Gunakan pola sederhana seperti <code>INV/2026/12/001</code>. Format tahun dan bulan memudahkan Anda mengelompokkan transaksi tanpa khawatir nomor ganda.</p>
      <h2>Jangan Lupakan Kuitansi Pembayaran</h2>
      <p>Begitu klien melunasi invoice, kirimkan dokumen kuitansi atau ubah status pembayaran menjadi <strong>Lunas</strong> beserta tanggal terima pembayaran. Langkah kecil ini meningkatkan kepercayaan klien untuk bekerja sama kembali.</p>
    `,
    categoryId: 'cat-bisnis',
    tags: ['invoice', 'kuitansi', 'pembayaran'],
    featuredImage: IMG_BUSINESS,
    imageAlt: 'Lembar dokumen tagihan putih dengan klip lime green dan pena logam',
    author: 'Tim Editorial Sketzapedia',
    readTimeMinutes: 4,
    status: 'published',
    publishedAt: '2026-12-12',
    seoTitle: 'Cara Membuat Invoice Profesional untuk UMKM & Freelancer',
    seoDescription: 'Tips penomoran faktur, jatuh tempo, instruksi transfer, dan penerbitan kuitansi lunas menggunakan Invoice & Receipt Generator.',
    canonicalUrl: 'https://sketzapedia.com/artikel/cara-membuat-invoice-profesional',
    updatedAt: NOW,
  },
  {
    id: 'art-05',
    slug: 'panduan-menghitung-harga-jasa-desain',
    title: 'Panduan Menghitung Harga Jasa Desain Tanpa Menjual Terlalu Murah',
    excerpt:
      'Ubah target penghasilan bulanan menjadi tarif per jam yang sehat dengan menghitung biaya langganan software, listrik, dan batas revisi.',
    content: `
      <p>Menentukan harga jasa kreatif tidak cukup dengan meniru daftar harga kompetitor karena setiap desainer memiliki biaya hidup, perangkat kerja, dan tingkat pengalaman berbeda.</p>
      <h2>Mulai dari Jam Produktif Nyata</h2>
      <p>Dari 40 jam kerja seminggu, biasanya hanya 20–28 jam yang benar-benar terpakai untuk mengerjakan proyek klien (<em>billable hours</em>). Sisa waktu digunakan untuk komunikasi, pencarian klien, dan administrasi.</p>
      <h2>Tambahkan Faktor Kompleksitas dan Revisi</h2>
      <p>Proyek dengan tenggat ketat atau banyak pemangku kepentingan memerlukan cadangan waktu ekstra. Tetapkan jumlah revisi minor yang termasuk dalam harga awal di surat penawaran.</p>
    `,
    categoryId: 'cat-desain',
    tags: ['freelance', 'harga jasa desain', 'tarif'],
    featuredImage: IMG_DESIGN,
    imageAlt: 'Kartu palet warna netral dan lime green beserta penggaris kuningan',
    author: 'Tim Editorial Sketzapedia',
    readTimeMinutes: 5,
    status: 'published',
    publishedAt: '2026-12-10',
    seoTitle: 'Panduan Menghitung Harga Jasa Desain & Tarif Freelance',
    seoDescription: 'Cara objektif menetapkan rate card jasa desain grafis, UI/UX, dan ilustrasi berdasarkan jam kerja produktif dan biaya operasional.',
    canonicalUrl: 'https://sketzapedia.com/artikel/panduan-menghitung-harga-jasa-desain',
    updatedAt: NOW,
  },
  {
    id: 'art-06',
    slug: 'cara-menghitung-kebutuhan-cat-rumah',
    title: 'Cara Menghitung Kebutuhan Cat Rumah agar Warna Merata dan Hemat',
    excerpt:
      'Ketahui cara mengukur luas dinding bersih, pengaruh jumlah lapisan, dan tips memilih ukuran galon atau pail.',
    content: `
      <p>Kekurangan cat satu liter di tengah pengecatan dapat menyulitkan jika warna oplosan sulit disamakan kembali. Sebaliknya, membeli terlalu banyak membuat sisa cat mengeras di gudang.</p>
      <h2>Rumus Praktis Kebutuhan Cat</h2>
      <p>Jumlahkan seluruh luas bidang dinding, kurangi luas pintu serta jendela, lalu kalikan dengan jumlah lapisan (umumnya 2 lapis). Bagi hasil tersebut dengan daya sebar cat yang tertera pada kaleng.</p>
      <h2>Perhatikan Cat Dasar (Primer)</h2>
      <p>Pada dinding baru atau bekas cat warna gelap menuju warna cerah, penggunaan cat dasar membantu menutup pori plesteran sehingga cat utama lebih hemat dan warna keluar sempurna.</p>
    `,
    categoryId: 'cat-konstruksi',
    tags: ['cat dinding', 'renovasi', 'daya sebar'],
    featuredImage: IMG_CONSTRUCTION,
    imageAlt: 'Sampel material arsitektur minimalis di permukaan putih bersih',
    author: 'Tim Editorial Sketzapedia',
    readTimeMinutes: 4,
    status: 'published',
    publishedAt: '2026-12-08',
    seoTitle: 'Cara Menghitung Kebutuhan Cat Tembok Rumah (Liter & Galon)',
    seoDescription: 'Langkah praktis menghitung liter dan biaya cat rumah dengan pengurangan luas bukaan pintu, jendela, dan jumlah lapisan.',
    canonicalUrl: 'https://sketzapedia.com/artikel/cara-menghitung-kebutuhan-cat-rumah',
    updatedAt: NOW,
  },
  {
    id: 'art-07',
    slug: 'panduan-menghitung-biaya-renovasi',
    title: 'Panduan Menghitung Biaya Renovasi Rumah dari Nol hingga Siap Huni',
    excerpt:
      'Rencanakan pos pekerjaan utama, bandingkan harga satuan mandor, dan siapkan dana cadangan agar proyek tidak berhenti di tengah jalan.',
    content: `
      <p>Kunci renovasi rumah yang tenang bukan mencari tukang termurah, melainkan menyusun Rencana Anggaran Biaya (RAB) yang transparan sejak awal.</p>
      <h2>Kelompokkan Pekerjaan Berdasarkan Tahap</h2>
      <ul>
        <li>Pekerjaan persiapan dan pembongkaran.</li>
        <li>Pekerjaan struktur dan dinding.</li>
        <li>Pekerjaan lantai, plafon, dan atap.</li>
        <li>Pekerjaan mekanikal, elektrikal, dan sanitasi.</li>
        <li>Pekerjaan finishing dan pengecatan.</li>
      </ul>
      <h2>Sediakan Dana Tak Terduga</h2>
      <p>Bangunan lama sering menyimpan kejutan tersembunyi seperti pipa bocor atau kabel getas. Sisihkan dana cadangan 10%–15% di luar total item RAB utama.</p>
    `,
    categoryId: 'cat-konstruksi',
    tags: ['biaya renovasi', 'rab rumah', 'properti'],
    featuredImage: IMG_CONSTRUCTION,
    imageAlt: 'Rencana kerja bangunan dan pensil sketsa dengan aksen lime green',
    author: 'Tim Editorial Sketzapedia',
    readTimeMinutes: 6,
    status: 'published',
    publishedAt: '2026-12-05',
    seoTitle: 'Panduan Menghitung Biaya Renovasi Rumah & Menyusun RAB',
    seoDescription: 'Tips menyusun anggaran biaya renovasi rumah realistis berdasarkan luas area, kualitas material, dan dana cadangan.',
    canonicalUrl: 'https://sketzapedia.com/artikel/panduan-menghitung-biaya-renovasi',
    updatedAt: NOW,
  },
  {
    id: 'art-08',
    slug: 'cara-menghitung-harga-jual-produk',
    title: 'Cara Menghitung Harga Jual Produk di Marketplace agar Laba Aman',
    excerpt:
      'Hindari jebakan perhitungan markup biasa ketika berjualan online dengan potongan admin, komisi afiliasi, dan subsidi ongkir.',
    content: `
      <p>Kesalahan paling umum penjual online adalah menetapkan harga hanya dari modal dikali persentase untung, lalu lupa bahwa potongan admin marketplace dan komisi afiliasi dihitung dari harga jual akhir.</p>
      <h2>Gunakan Rumus Margin Terbalik</h2>
      <p>Misalkan total biaya modal plus packing adalah Rp 50.000, admin marketplace 8%, afiliasi 5%, dan target margin bersih 20%. Pembaginya adalah <code>1 − 0,08 − 0,05 − 0,20 = 0,67</code>. Maka harga jual aman berada di sekitar <strong>Rp 74.600</strong>.</p>
      <h2>Evaluasi Sebelum Ikut Promo Besar</h2>
      <p>Selalu simulasikan ulang diskon menggunakan <strong>Promo & Bundle Calculator</strong> agar lonjakan pesanan benar-benar menambah saldo laba bersih usaha Anda.</p>
    `,
    categoryId: 'cat-marketing',
    tags: ['harga jual', 'marketplace', 'profit margin'],
    featuredImage: IMG_MARKETING,
    imageAlt: 'Kemasan pengiriman e-commerce putih bersih di atas meja kerja',
    author: 'Tim Editorial Sketzapedia',
    readTimeMinutes: 5,
    status: 'published',
    publishedAt: '2026-12-01',
    seoTitle: 'Cara Menghitung Harga Jual Produk Marketplace Bebas Rugi',
    seoDescription: 'Rumus margin terbalik untuk menentukan harga jual produk online agar laba tetap aman setelah potongan admin dan afiliasi.',
    canonicalUrl: 'https://sketzapedia.com/artikel/cara-menghitung-harga-jual-produk',
    updatedAt: NOW,
  },
];

export const SEED_PAGES: StaticPage[] = [
  {
    id: 'page-about',
    slug: 'tentang-kami',
    title: 'Tentang Sketzapedia',
    content: `
      <p><strong>SKETZAPEDIA (sketzapedia.com)</strong> adalah platform alat bantu online gratis yang dirancang untuk membantu pelaku UMKM, pekerja kreatif, kontraktor, freelancer, dan masyarakat Indonesia menyelesaikan perhitungan maupun penyusunan dokumen kerja secara lebih cepat dan tertib.</p>
      <h2>Misi Kami</h2>
      <p>Banyak pekerjaan harian membutuhkan hitungan berulang—mulai dari membuat surat penawaran harga, menaksir kebutuhan cat dinding, hingga menghitung harga jual produk marketplace. Sketzapedia menyatukan 20 tools praktis dalam satu tempat tanpa kewajiban pendaftaran akun bagi pengguna.</p>
      <h2>Prinsip Desain & Privasi</h2>
      <ul>
        <li><strong>Fungsional dan transparan</strong>: Setiap kalkulator menampilkan rumus, batasan, dan asumsi yang dapat diubah sesuai kondisi lokal Anda.</li>
        <li><strong>Privasi utama</strong>: Perhitungan dilakukan langsung di browser. Draf sensitif seperti quotation dan invoice disimpan sementara di perangkat Anda (IndexedDB).</li>
        <li><strong>Gratis diakses</strong>: Pengunjung bebas memakai semua alat bantu tanpa biaya langganan.</li>
      </ul>
    `,
    seoTitle: 'Tentang Kami – SKETZAPEDIA',
    seoDescription: 'Mengenal SKETZAPEDIA, platform 20 online tools gratis untuk bisnis, konstruksi, desain, marketing, dan kebutuhan harian Indonesia.',
    isPublished: true,
    updatedAt: NOW,
  },
  {
    id: 'page-contact',
    slug: 'kontak-kami',
    title: 'Hubungi Kami',
    content: `
      <p>Kami senang menerima saran perbaikan rumus, laporan kendala teknis, usulan tools baru, maupun pertanyaan kerja sama dari pengguna di seluruh Indonesia.</p>
      <h2>Saluran Komunikasi</h2>
      <ul>
        <li><strong>Email Redaksi & Dukungan</strong>: halo@sketzapedia.com</li>
        <li><strong>Waktu Respons</strong>: Senin–Jumat, 09.00–17.00 WIB</li>
      </ul>
      <p>Silakan gunakan formulir kontak di bawah halaman ini untuk mengirim pesan langsung kepada tim pengelola.</p>
    `,
    seoTitle: 'Kontak Kami – SKETZAPEDIA',
    seoDescription: 'Hubungi tim Sketzapedia untuk masukan tools, koreksi perhitungan, pelaporan kendala, atau kerja sama.',
    isPublished: true,
    updatedAt: NOW,
  },
  {
    id: 'page-privacy',
    slug: 'kebijakan-privasi',
    title: 'Kebijakan Privasi',
    content: `
      <p>Kebijakan Privasi ini menjelaskan bagaimana <strong>sketzapedia.com</strong> menangani informasi saat Anda mengunjungi situs dan menggunakan 20 alat bantu online kami.</p>
      <h2>1. Pemrosesan Lokal & Penyimpanan Draf</h2>
      <p>Sebagian besar kalkulator dan generator (termasuk Quotation Generator dan Invoice & Receipt Generator) memproses input langsung di perangkat Anda melalui JavaScript sisi klien. Draf yang Anda simpan akan ditempatkan di <strong>IndexedDB</strong> browser Anda sendiri dan tidak dikirim ke server kami.</p>
      <p>Anda memiliki kendali penuh untuk menekan tombol Reset atau menghapus seluruh draf lokal kapan saja.</p>
      <h2>2. Data Formulir Kontak & Autentikasi Admin</h2>
      <p>Jika Anda mengirim pesan melalui formulir kontak, kami menyimpan nama, email, subjek, dan isi pesan semata-mata untuk menanggapi pertanyaan Anda. Sistem login menggunakan Firebase Authentication hanya diterapkan untuk administrator pengelola CMS.</p>
      <h2>3. Cookie, Analitik, dan Persiapan Iklan</h2>
      <p>Apabila di masa mendatang situs mengaktifkan analitik anonim atau layanan periklanan pihak ketiga seperti Google AdSense, penyesuaian cookie akan dikelola secara transparan sesuai kebijakan penyedia layanan yang berlaku.</p>
      <h2>4. Perubahan Kebijakan</h2>
      <p>Kami dapat memperbarui halaman ini sewaktu-waktu seiring penambahan fitur baru. Tanggal pembaruan terakhir akan selalu tertera di halaman ini.</p>
    `,
    seoTitle: 'Kebijakan Privasi – SKETZAPEDIA',
    seoDescription: 'Penjelasan transparan mengenai penanganan data lokal IndexedDB, privasi dokumen bisnis, cookie, dan keamanan di Sketzapedia.',
    isPublished: true,
    updatedAt: NOW,
  },
  {
    id: 'page-disclaimer',
    slug: 'disclaimer',
    title: 'Disclaimer',
    content: `
      <p>Seluruh kalkulator, simulator, dan artikel panduan yang tersedia di <strong>sketzapedia.com</strong> disusun untuk tujuan informasi, edukasi, dan estimasi awal.</p>
      <h2>Bukan Nasihat Profesional Resmi</h2>
      <ul>
        <li><strong>Keuangan & Pajak</strong>: Simulasi cicilan pinjaman, gaji lembur, maupun laba usaha bukan pengganti konsultasi akuntan, penasihat keuangan, atau konsultan pajak resmi.</li>
        <li><strong>Konstruksi</strong>: Estimasi kebutuhan material bangunan dan RAB renovasi sangat dipengaruhi kondisi lapangan, kualitas bahan, dan variasi harga upah antar daerah. Lakukan verifikasi akhir bersama tenaga teknis sebelum pembelian besar.</li>
        <li><strong>Dokumen Bisnis</strong>: Hasil PDF dari Quotation dan Invoice Generator merupakan format administrasi komersial umum, bukan e-Faktur pajak resmi dari Direktorat Jenderal Pajak.</li>
      </ul>
      <p>Sketzapedia berupaya menjaga keakuratan rumus namun tidak bertanggung jawab atas keputusan finansial atau operasional yang diambil semata-mata berdasarkan hasil simulasi tanpa pengecekan lanjutan.</p>
    `,
    seoTitle: 'Disclaimer – SKETZAPEDIA',
    seoDescription: 'Pernyataan penyangkalan terkait batasan estimasi kalkulator konstruksi, keuangan, pajak, dan dokumen bisnis di Sketzapedia.',
    isPublished: true,
    updatedAt: NOW,
  },
  {
    id: 'page-terms',
    slug: 'syarat-ketentuan',
    title: 'Syarat & Ketentuan',
    content: `
      <p>Dengan mengakses dan menggunakan website <strong>sketzapedia.com</strong>, Anda menyetujui syarat dan ketentuan berikut.</p>
      <h2>1. Penggunaan yang Diperbolehkan</h2>
      <p>Seluruh online tools boleh digunakan secara gratis untuk kebutuhan pribadi, edukasi, maupun pekerjaan bisnis Anda. Dilarang menyalahgunakan situs untuk tindakan melanggar hukum, upaya peretasan, atau scraping otomatis yang membebani server.</p>
      <h2>2. Kekayaan Intelektual</h2>
      <p>Struktur desain, kode aplikasi, identitas merek SKETZAPEDIA, serta artikel orisinal yang diterbitkan di situs ini dilindungi oleh hak cipta. Dokumen PDF atau file hasil olahan input Anda sendiri sepenuhnya menjadi hak milik Anda.</p>
      <h2>3. Ketersediaan Layanan</h2>
      <p>Kami berupaya menjaga layanan tetap stabil dan bebas gangguan. Namun kami berhak menambah, memodifikasi, atau memperbarui fitur serta koefisien perhitungan demi meningkatkan kualitas layanan.</p>
    `,
    seoTitle: 'Syarat & Ketentuan – SKETZAPEDIA',
    seoDescription: 'Ketentuan penggunaan gratis, hak kekayaan intelektual, dan tanggung jawab pengguna saat mengakses layanan Sketzapedia.',
    isPublished: true,
    updatedAt: NOW,
  },
];

export const SEED_FAQS: FaqRecord[] = [
  {
    id: 'faq-01',
    question: 'Apakah semua 20 tools di Sketzapedia benar-benar gratis?',
    answer:
      'Ya. Seluruh kalkulator dan generator dapat digunakan secara gratis tanpa batas penggunaan dan tanpa perlu membuat akun terlebih dahulu.',
    scope: 'homepage',
    order: 1,
    isPublished: true,
  },
  {
    id: 'faq-02',
    question: 'Apakah data penawaran harga atau invoice saya diunggah ke server?',
    answer:
      'Tidak. Perhitungan serta pembuatan file PDF berlangsung langsung di browser Anda. Draf yang Anda simpan akan tersimpan secara lokal di perangkat Anda menggunakan IndexedDB.',
    scope: 'homepage',
    order: 2,
    isPublished: true,
  },
  {
    id: 'faq-03',
    question: 'Seberapa akurat hasil kalkulator material bangunan dan renovasi?',
    answer:
      'Hasil didasarkan pada koefisien pekerjaan bangunan umum di Indonesia sebagai estimasi awal. Anda dapat menyesuaikan koefisien, cadangan waste, dan harga satuan sesuai kondisi serta harga material daerah Anda.',
    scope: 'homepage',
    order: 3,
    isPublished: true,
  },
  {
    id: 'faq-04',
    question: 'Apakah hasil ekspor PDF bisa dibuka di HP dan komputer?',
    answer:
      'Tentu. Semua dokumen PDF menggunakan ukuran standar A4 yang kompatibel dengan pembaca PDF di Android, iOS, Windows, maupun macOS serta siap dicetak.',
    scope: 'homepage',
    order: 4,
    isPublished: true,
  },
  {
    id: 'faq-05',
    question: 'Bagaimana jika saya ingin mengusulkan tool baru atau melaporkan selisih rumus?',
    answer:
      'Silakan kirim pesan melalui halaman Kontak Kami atau email ke halo@sketzapedia.com. Masukan Anda membantu kami meningkatkan akurasi seluruh alat bantu.',
    scope: 'homepage',
    order: 5,
    isPublished: true,
  },
];

export const SEED_NAVIGATION: NavigationItem[] = [
  { id: 'nav-h-1', label: 'Tools', path: '/tools', location: 'header', order: 1, isVisible: true },
  { id: 'nav-h-2', label: 'Kategori', path: '/kategori', location: 'header', order: 2, isVisible: true },
  { id: 'nav-h-3', label: 'Artikel', path: '/artikel', location: 'header', order: 3, isVisible: true },
  { id: 'nav-h-4', label: 'Panduan', path: '/#cara-menggunakan', location: 'header', order: 4, isVisible: true },
  { id: 'nav-h-5', label: 'Tentang', path: '/tentang-kami', location: 'header', order: 5, isVisible: true },
  { id: 'nav-fm-1', label: 'Semua Tools', path: '/tools', location: 'footer_main', order: 1, isVisible: true },
  { id: 'nav-fm-2', label: 'Bisnis & Produktivitas', path: '/kategori/bisnis-produktivitas', location: 'footer_main', order: 2, isVisible: true },
  { id: 'nav-fm-3', label: 'Konstruksi & Properti', path: '/kategori/konstruksi-properti', location: 'footer_main', order: 3, isVisible: true },
  { id: 'nav-fm-4', label: 'Desain & Kreatif', path: '/kategori/desain-kreatif', location: 'footer_main', order: 4, isVisible: true },
  { id: 'nav-fm-5', label: 'Artikel & Panduan', path: '/artikel', location: 'footer_main', order: 5, isVisible: true },
  { id: 'nav-fl-1', label: 'Tentang Kami', path: '/tentang-kami', location: 'footer_legal', order: 1, isVisible: true },
  { id: 'nav-fl-2', label: 'Kontak Kami', path: '/kontak-kami', location: 'footer_legal', order: 2, isVisible: true },
  { id: 'nav-fl-3', label: 'Kebijakan Privasi', path: '/kebijakan-privasi', location: 'footer_legal', order: 3, isVisible: true },
  { id: 'nav-fl-4', label: 'Disclaimer', path: '/disclaimer', location: 'footer_legal', order: 4, isVisible: true },
  { id: 'nav-fl-5', label: 'Syarat & Ketentuan', path: '/syarat-ketentuan', location: 'footer_legal', order: 5, isVisible: true },
];

export const SEED_SITE_SETTINGS: SiteSettings = {
  brandName: 'SKETZAPEDIA',
  domain: 'https://sketzapedia.com',
  tagline: 'Tools That Make Work Easier.',
  contactEmail: 'halo@sketzapedia.com',
  city: 'Indonesia',
  defaultSeoTitle: 'SKETZAPEDIA – 20 Online Tools Gratis untuk Bisnis & Produktivitas',
  defaultSeoDescription:
    'Gunakan 20 alat bantu online gratis di Sketzapedia untuk bisnis, konstruksi, desain, marketing, dan aktivitas sehari-hari di Indonesia.',
  robotsTxt: 'User-agent: *\nAllow: /\nDisallow: /admin\nSitemap: https://sketzapedia.com/sitemap.xml\n',
  socialInstagram: 'https://instagram.com/sketzapedia',
  socialYoutube: '',
  socialTiktok: '',
  updatedAt: NOW,
};

export const SEED_ADSENSE_SETTINGS: AdsenseSettings = {
  enabled: false,
  approved: false,
  publisherId: '',
  homepageEnabled: false,
  homepageSlotId: '',
  categoryEnabled: false,
  categorySlotId: '',
  toolEnabled: false,
  toolSlotId: '',
  blogEnabled: false,
  blogSlotId: '',
  updatedAt: NOW,
};

export const SEED_ANALYTICS_SETTINGS: AnalyticsSettings = {
  enabled: false,
  gaMeasurementId: '',
  anonymizeIp: true,
  updatedAt: NOW,
};

export const SEED_MEDIA: MediaItem[] = [
  {
    id: 'media-hero',
    title: 'Workspace Minimalis Sketzapedia',
    url: HERO_IMAGE_PATH,
    altText: 'Meja kerja minimalis dominan putih dengan aksen buku catatan lime green',
    mimeType: 'image/jpeg',
    uploadedBy: 'system',
    createdAt: NOW,
  },
  {
    id: 'media-business',
    title: 'Ilustrasi Quotation & Invoice',
    url: IMG_BUSINESS,
    altText: 'Dokumen penawaran bisnis putih dengan kalkulator dan klip lime green',
    mimeType: 'image/jpeg',
    uploadedBy: 'system',
    createdAt: NOW,
  },
  {
    id: 'media-construction',
    title: 'Ilustrasi Material Konstruksi',
    url: IMG_CONSTRUCTION,
    altText: 'Sampel keramik, batu, penggaris kayu, dan gambar rencana bangunan',
    mimeType: 'image/jpeg',
    uploadedBy: 'system',
    createdAt: NOW,
  },
  {
    id: 'media-design',
    title: 'Ilustrasi Palet Warna Desain',
    url: IMG_DESIGN,
    altText: 'Kartu contoh warna netral dan lime green di meja studio desain',
    mimeType: 'image/jpeg',
    uploadedBy: 'system',
    createdAt: NOW,
  },
  {
    id: 'media-marketing',
    title: 'Ilustrasi Kemasan & Harga Produk',
    url: IMG_MARKETING,
    altText: 'Kotak kemasan e-commerce putih bersih dan buku catatan kerja',
    mimeType: 'image/jpeg',
    uploadedBy: 'system',
    createdAt: NOW,
  },
];
