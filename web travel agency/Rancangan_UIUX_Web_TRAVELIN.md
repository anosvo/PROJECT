**PRANCANGAN UI/UX PLATFORM TRAVELIN**

*Hibrida Estetika Minimalis Levelon Digital & Fungsionalitas Masif Bayu Buana*

**1\. Ringkasan Eksekutif & Konsep Dasar**

TRAVELIN dirancang sebagai platform modern web travel agency dengan menggabungkan keunggulan UI/UX dari dua benchmark utama. Kami mengambil pendekatan visual yang clean, premium, dan kaya akan ruang negatif (white space) dari Levelon Digital untuk mengurangi beban kognitif pengguna. Di sisi lain, efisiensi arsitektur informasi, struktur navigasi pencarian paket, serta layout data yang terstruktur diadopsi langsung dari kapabilitas fungsionalitas komprehensif Bayu Buana Travel. Hasil akhirnya adalah platform yang tidak hanya memikat secara visual tetapi juga sangat taktis dan andal secara konversi transaksional.

**Prinsip Desain Utama (User-Centric):**

* **Visual Premium & Clean (Levelon):** Memaksimalkan penggunaan whitespace, tipografi sans-serif tebal untuk hierarki, serta transisi kartu produk yang mulus.  
* **Navigasi & Filter Taktis (Bayu Buana):** Penyediaan search widget yang intuitif di area hero untuk memudahkan pencarian instan paket wisata tanpa membingungkan pengguna.  
* **Autentikasi Eksklusif Mandiri:** Sistem keamanan login terisolasi penuh menggunakan kombinasi Email dan Password saja untuk menjamin keamanan privasi data dan kesederhanaan alur tanpa ketergantungan pihak ketiga.

**2\. Struktur Arsitektur Informasi Landing Page**

Landing Page TRAVELIN dibagi menjadi 6 section utama yang mengalir secara logis untuk membangun kepercayaan (trust) hingga menghasilkan konversi tindakan:

**Section 1: Header / Navigation Bar \-** Logo TRAVELIN (kiri), Menu Navigasi (Home, Tour Packages, Promo, Testimonials, About Us), Tombol 'Login' & 'Register' (kanan) berwarna kontras aksen oranye.

**Section 2: Hero Section & Search Widget \-** Visual utama beresolusi tinggi dengan headline emosional. Di atasnya disematkan Floating Search Widget (Form Destinasi, Tanggal Keberangkatan, Rentang Budget, dan Tombol Cari) adaptasi dari efisiensi Bayu Buana.

**Section 3: Flash Sale / Hot Deals \-** Grid layout berisikan 3-4 kartu produk paket wisata paling populer dengan diskon khusus. Setiap card memiliki foto destinasi, rating bintang, harga coret, dan CTA 'Lihat Detail'.

**Section 4: Why Choose Us (Value Proposition) \-** Menggunakan layout clean ala Levelon Digital dengan 3 ikon minimalis modern yang menjelaskan keunggulan TRAVELIN (Best Price Guarantee, 24/7 Verified Support, Secure Payment).

**Section 5: Customer Testimonials \-** Slider berisi ulasan autentik dari pengguna terdahulu dengan visual avatar bulat dan teks ulasan yang bersih guna memperkuat social proof platform.

**Section 6: Footer Section \-** Informasi legalitas perusahaan, tautan kebijakan privasi, kontak support, alamat kantor pusat, serta opsi pendaftaran newsletter.

**3\. Spesifikasi Arsitektur Halaman Login Terpisah**

Halaman login dibuat terisolasi penuh dari landing page untuk menjaga keamanan data enkripsi dan mereduksi distruksi visual eksternal. Sesuai arsitektur yang dirancang, autentikasi strictly dibatasi hanya menggunakan Email dan Password.

| Elemen UI / Form Field | Spesifikasi Teknis & Aturan Validasi UX |
| :---- | :---- |
| **Input Field: Email Address** | Placeholder: 'Masukkan alamat email aktif Anda'. Tipe data: string dengan arsitektur regex validasi email standard (wajib menggunakan @ dan .domain). Status error real-time jika format salah. |
| **Input Field: Password** | Placeholder: 'Masukkan password Anda'. Tipe data: karakter alfanumerik. Dilengkapi dengan icon toggle 'Mata' (Show/Hide Password) di ujung kanan field untuk kenyamanan aksesibilitas pengguna. |
| **Action Button: Login** | Tombol solid beraksen Oranye (Secondary Theme) dengan efek hover mikro-interaksi. Bertuliskan 'Masuk ke Akun'. Mengunci input selama status autentikasi API sedang memproses data. |
| **Hyperlinks Tambahan** | Tautan minimalis 'Lupa Password?' di bawah form password, serta teks sekunder di bagian bawah form utama: 'Belum punya akun TRAVELIN? Daftar Sekarang' yang mengarah ke registrasi. |

**4\. Analisis Bottleneck Performa & Skalabilitas Teknis**

**Optimasi Aset Visual (Beban Frontend):**  Mengingat platform menggabungkan visual estetik kaya gambar dari model Levelon, semua aset gambar paket tur wajib dikompresi ke dalam format WebP atau AVIF dengan implementasi native Lazy Loading untuk mempertahankan skor First Contentful Paint (FCP) \< 1.5 detik.

**Keamanan Enkripsi Autentikasi (Backend):**  Karena sistem login bersifat mandiri (Email & Password), data kredensial tidak boleh disimpan dalam plain text. Backend wajib mengimplementasikan hashing algoritma Argon2id atau bcrypt dengan work factor yang aman untuk menangkal serangan brute-force.

**Efisiensi Query Data Paket (Database):**  Pencarian destinasi massal meniru sistem Bayu Buana membutuhkan strategi caching yang matang. Penggunaan Redis Cache pada endpoint pencarian paket populer wajib diterapkan agar meringankan beban query database utama (PostgreSQL/MySQL) saat high season traffic.