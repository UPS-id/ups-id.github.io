/**
 * DATA.JS — Sumber Data Utama Portfolio
 * Cukup ubah teks, tautan, atau gambar di file ini tanpa menyentuh index.html atau app.js.
 */

const PORTFOLIO_DATA = {
    // -----------------------------------------------------------------
    // 1. TECH STACK & SKILLS (4 Kartu Rapi)
    // -----------------------------------------------------------------
    skills: [
        {
            id: 'web-dev',
            title: 'Web Development',
            subtitle: 'Antarmuka responsif, semantic HTML, hingga aplikasi full-stack.',
            iconType: 'code',
            accent: 'emerald',
            tools: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'Laravel'],
        },
        {
            id: 'mobile-dev',
            title: 'Mobile Development',
            subtitle: 'Aplikasi lintas platform dengan navigasi bersih dan integrasi API.',
            iconType: 'smartphone',
            accent: 'sky',
            tools: ['Flutter'],
        },
        {
            id: 'cms-platforms',
            title: 'CMS & Web Platforms',
            subtitle: 'Pembuatan portal informasi dan landing page yang cepat dikelola.',
            iconType: 'globe',
            accent: 'amber',
            tools: ['WordPress', 'Google Sites'],
        },
        {
            id: 'ui-productivity',
            title: 'UI/UX & Productivity',
            subtitle: 'Wireframing, desain antarmuka, aset visual, serta kolaborasi tim.',
            iconType: 'layers',
            accent: 'indigo',
            tools: ['Figma', 'Canva', 'Google Workspace'],
        },
    ],

    // -----------------------------------------------------------------
    // 2. KATEGORI FILTER PROYEK
    // -----------------------------------------------------------------
    projectCategories: [
        { id: 'all', label: 'All' },
        { id: 'web', label: 'Web Dev' },
        { id: 'mobile', label: 'Mobile App' },
        { id: 'ui', label: 'UI Design' },
        { id: 'ai-iot', label: 'AI & IoT Labs' },
    ],

    // -----------------------------------------------------------------
    // 3. FEATURED PROJECTS (Tambahkan thumbnailUrl jika memakai screenshot asli)
    // -----------------------------------------------------------------
    projects: [
        {
            id: 'PayRole-laravel',
            title: 'PayRole — Portal Penggajian',
            category: 'web',
            categoryLabel: 'Web Dev',
            year: '2026',
            summary:
                'Payroll website (atau software payroll berbasis web) adalah sistem administrasi penggajian online yang diakses melalui internet untuk mengotomatisasi perhitungan, distribusi, dan pelaporan gaji, tunjangan, serta potongan karyawan. Ini adalah solusi modern untuk mengelola gaji secara cepat, akurat, dan aman tanpa proses manual.',
            techStack: ['Laravel', 'Tailwind CSS', 'MySQL', 'Blade'],
            mockupType: 'browser',
            thumbnailUrl: './assets/projects/payroll.png', // Contoh: './assets/projects/kasku.png'
            problem:
                'Perusahaan kecil hingga menengah sering menghadapi tantangan dalam mengelola penggajian karyawan secara manual, yang dapat menyebabkan kesalahan perhitungan, keterlambatan pembayaran, dan kurangnya transparansi bagi karyawan.',
            solution:
                'Membangun portal penggajian berbasis web menggunakan Laravel dan Tailwind CSS yang memungkinkan admin HR untuk mengelola data karyawan, menghitung gaji otomatis, menghasilkan slip gaji digital, dan memberikan akses aman bagi karyawan untuk melihat riwayat pembayaran mereka.',
            highlights: [
                'Fitur manajemen karyawan, perhitungan gaji otomatis, dan generasi slip gaji digital.',
                'Sistem autentikasi pengguna & pemisahan hak akses sederhana.',
                'Struktur Blade component yang rapi dan mudah dikembangkan.',
            ],
            demoUrl: 'https://youtu.be/l3JC0q7Nr5k?si=6V2u76y0Fz6G8gnN',
            repoUrl: 'https://github.com/UPS-id/payroll.git', // Ganti dengan URL repository spesifik
        },
        {
            id: 'openbrew',
            title: 'OpenBrew — AI Based Brew Calibration',
            category: 'web',
            categoryLabel: 'Web Dev',
            year: '2026',
            summary:
                'Progressive Web App satu file untuk kalkulasi rasio seduh, timer langkah demi langkah, dan logbook resep JSON.',
            techStack: ['HTML5', 'Tailwind CSS', 'Vanilla JS', 'PWA'],
            mockupType: 'browser',
            thumbnailUrl: './assets/projects/openbrew.png',
            problem:
                'Barista Atau Home Brewer sering kesulitan menyesuaikan rasio kopi-air, waktu seduh, dan catatan resep secara konsisten yang bisa diakses di browser.',
            solution:
                'Merancang aplikasi berbasis browser ringan dengan kalkulator rasio otomatis, panduan kalibrasi berbasis aturan, timer interaktif, dan penyimpanan lokal ekspor/impor JSON.',
            highlights: [
                'Zero backend: berjalan cepat dengan konsep BYOK (Bring Your Own Key).',
                'Rule-based calibration assistant untuk penyesuaian rasa.',
                'Ekspor dan impor log resep ke format JSON.',
                'Dapat diinstal sebagai PWA di desktop maupun mobile.',
            ],
            demoUrl: 'https://ups-id.github.io/OpenBrew',
            repoUrl: 'https://github.com/UPS-id/OpenBrew.git',
        },
        {
            id: 'ebelanja-flutter',
            title: 'E-Belanja — Aplikasi E-Commerce',
            category: 'mobile',
            categoryLabel: 'Mobile App',
            year: '2026',
            summary:
                'Aplikasi belanja lintas platform berbasis Flutter dengan katalog produk, keranjang dinamis, dan navigasi responsif.',
            techStack: ['Flutter', 'Dart', 'REST API'],
            mockupType: 'mobile-app',
            thumbnailUrl: './assets/projects/e-belanja.png',
            problem:
                'Dibutuhkan prototipe aplikasi mobile toko online yang ringan, mudah dinavigasi satu tangan, serta siap dihubungkan ke layanan backend API.',
            solution:
                'Mengimplementasikan UI katalog dengan pencarian, detail produk, manajemen state keranjang belanja, dan komponen widget modular agar mudah dipelihara.',
            highlights: [
                'Komponen card & detail produk reusable.',
                'Alur keranjang belanja dan ringkasan checkout interaktif.',
                'Adaptasi tata letak bersih untuk berbagai ukuran layar.',
            ],
            demoUrl: 'https://youtu.be/oTDAP5fNsw0?si=xxY97JLAcLt5XQH1',
            repoUrl: 'https://github.com/UPS-id/eBelanjaApp.git',
        },
        {
            id: 'e-library-website',
            title: 'E-Library — Portal Perpustakaan Digital',
            category: 'web',
            categoryLabel: 'Web Dev',
            year: '2026',
            summary:
                'Portal perpustakaan digital berbasis web untuk mengelola katalog buku, peminjaman, dan pengembalian secara online.',
            techStack: ['Laravel', 'Tailwind CSS', 'MySQL', 'Blade'],
            mockupType: 'browser',
            thumbnailUrl: './assets/projects/e-library.png',
            problem:
                'Perpustakaan sekolah atau komunitas sering menghadapi tantangan dalam mengelola katalog buku dan proses peminjaman secara manual, yang dapat menyebabkan kesalahan pencatatan dan keterlambatan pengembalian.',
            solution:
                'Membangun portal perpustakaan digital berbasis web menggunakan Laravel dan Tailwind CSS yang memungkinkan admin untuk mengelola katalog buku, mencatat peminjaman dan pengembalian, serta memberikan akses bagi anggota untuk melihat ketersediaan buku dan riwayat peminjaman mereka.',
            highlights: [
                'Fitur manajemen katalog buku, peminjaman, dan pengembalian online.',
                'Sistem autentikasi anggota dan admin dengan hak akses berbeda.',
                'Antarmuka responsif yang mudah digunakan di desktop maupun mobile.',
            ],
            demoUrl: 'https://youtu.be/jcg--i8llTA?si=W8qyN7NynyUFFzLM',
            repoUrl: 'https://github.com/UPS-id/e-library.git',
        },
        {
            id: 'profile-company-website',
            title: 'Profile Company — Portal Profil Perusahaan',
            category: 'web',
            categoryLabel: 'Web Dev',
            year: '2026',
            summary:
                'Portal profil perusahaan berbasis web untuk menampilkan informasi tentang perusahaan, produk, dan layanan yang ditawarkan.',
            techStack: ['HTML5', 'CSS', 'JS'],
            mockupType: 'browser',
            thumbnailUrl: './assets/projects/companyprofile.png',
            problem:
                'Perusahaan kecil hingga menengah sering membutuhkan portal profil online yang sederhana namun profesional untuk menampilkan informasi tentang perusahaan, produk, dan layanan mereka kepada pelanggan potensial.',
            solution:
                'Membangun portal profil perusahaan berbasis web menggunakan HTML5, CSS, dan JavaScript yang memungkinkan admin untuk mengelola informasi perusahaan, produk, dan layanan, serta memberikan akses bagi pengunjung untuk melihat detail mereka.',
            highlights: [
                'Fitur manajemen informasi perusahaan, produk, dan layanan.',
                'Antarmuka responsif yang mudah digunakan di desktop maupun mobile.',
                'Desain profesional dan modern untuk meningkatkan citra perusahaan.',
            ],
            demoUrl: 'https://ups-company.vercel.app',
            repoUrl: 'https://github.com/UPS-id/profile-company.git',
        },
        {
            id: 'schedule-management-web',
            title: 'Schedule Management — Sistem Manajemen Jadwal',
            category: 'web',
            categoryLabel: 'Web Dev',
            year: '2026',
            summary:
                'Sistem manajemen jadwal berbasis web untuk membantu mengelola jadwal kegiatan, rapat, dan tugas.',
            techStack: ['HTML5', 'Bootstrap CSS', 'JS'],
            mockupType: 'browser',
            thumbnailUrl: './assets/projects/schedule.png',
            problem:
                'Organisasi atau individu sering menghadapi tantangan dalam mengelola jadwal kegiatan, rapat, dan tugas secara efisien, yang dapat menyebabkan konflik jadwal dan ketidakefisienan.',
            solution:
                'Membangun sistem manajemen jadwal berbasis web menggunakan HTML5, CSS, dan JavaScript yang memungkinkan pengguna untuk membuat, mengedit, dan menghapus jadwal kegiatan, serta memberikan notifikasi pengingat untuk setiap jadwal yang telah dibuat.',
            highlights: [
                'Fitur pembuatan, pengeditan, dan penghapusan jadwal kegiatan.',
                'Antarmuka responsif yang mudah digunakan di desktop maupun mobile.',
                'Notifikasi pengingat untuk setiap jadwal yang telah dibuat.',
            ],
            demoUrl: 'https://program-form-seven.vercel.app',
            repoUrl: 'https://github.com/UPS-id/Program-Form.git',
        },
        {
            id: 'e-report-web',
            title: 'E-Report — Sistem Pengaduan Elektronik',
            category: 'web',
            categoryLabel: 'Web Dev',
            year: '2026',
            summary:
                'Antarmuka sistem pengaduan elektronik berbasis web untuk membantu organisasi atau komunitas dalam mengelola laporan kegiatan secara efisien.',
            techStack: ['HTML5', 'Bootstrap CSS', 'JS'],
            mockupType: 'browser',
            thumbnailUrl: './assets/projects/report.png',
            problem:
                'Banyak organisasi atau komunitas membutuhkan sistem pengaduan elektronik yang memungkinkan pengguna untuk membuat, mengedit, dan menghapus laporan kegiatan, serta memberikan notifikasi pengingat untuk setiap laporan yang telah dibuat.',
            solution:
                'Membangun sistem pengaduan elektronik berbasis web menggunakan HTML5, CSS, dan JavaScript yang memungkinkan pengguna untuk membuat, mengedit, dan menghapus laporan kegiatan, serta memberikan notifikasi pengingat untuk setiap laporan yang telah dibuat.',
            highlights: [
                'Fitur pembuatan, pengeditan, dan penghapusan laporan kegiatan.',
                'Antarmuka responsif yang mudah digunakan di desktop maupun mobile.',
                'Notifikasi pengingat untuk setiap laporan yang telah dibuat.',
            ],
            demoUrl: 'https://e-report-gules.vercel.app',
            repoUrl: 'https://github.com/UPS-id/e-report.git',
        },
        {
            id: 'idn-cafe-web',
            title: 'IDN Cafe — Sistem Manajemen Restoran',
            category: 'web',
            categoryLabel: 'Web Dev',
            year: '2026',
            summary:
                'Antarmuka sistem manajemen restoran berbasis web untuk membantu organisasi atau komunitas dalam mengelola operasional restoran secara efisien.',
            techStack: ['HTML5', 'Bootstrap CSS', 'JS'],
            mockupType: 'browser',
            thumbnailUrl: './assets/projects/cafe.png',
            problem:
                'Banyak organisasi atau komunitas membutuhkan sistem manajemen restoran yang memungkinkan pengguna untuk membuat, mengedit, dan menghapus data menu, pesanan, dan pelanggan, serta memberikan notifikasi pengingat untuk setiap aktivitas yang telah dibuat.',
            solution:
                'Membangun sistem manajemen restoran berbasis web menggunakan HTML5, CSS, dan JavaScript yang memungkinkan pengguna untuk membuat, mengedit, dan menghapus data menu, pesanan, dan pelanggan, serta memberikan notifikasi pengingat untuk setiap aktivitas yang telah dibuat.',
            highlights: [
                'Fitur pembuatan, pengeditan, dan penghapusan data menu, pesanan, dan pelanggan.',
                'Antarmuka responsif yang mudah digunakan di desktop maupun mobile.',
                'Notifikasi pengingat untuk setiap aktivitas yang telah dibuat.',
            ],
            demoUrl: 'https://idn-cafe.vercel.app',
            repoUrl: 'https://github.com/UPS-id/idn-cafe.git',
        },
        {
            id: 'idn-cart-web',
            title: 'IDN Cart — E-commerce',
            category: 'web',
            categoryLabel: 'Web Dev',
            year: '2026',
            summary:
                'Antarmuka sistem e-commerce berbasis web untuk membantu organisasi atau komunitas dalam mengelola penjualan produk secara efisien.',
            techStack: ['HTML5', 'Tailwind CSS', 'Vite', 'JS'],
            mockupType: 'browser',
            thumbnailUrl: './assets/projects/idn-cart.png',
            problem:
                'Banyak organisasi atau komunitas membutuhkan sistem e-commerce yang memungkinkan pengguna untuk membuat, mengedit, dan menghapus data produk, pesanan, dan pelanggan, serta memberikan notifikasi pengingat untuk setiap aktivitas yang telah dibuat.',
            solution:
                'Membangun sistem e-commerce berbasis web menggunakan HTML5, Tailwind CSS, Vite, dan JavaScript yang memungkinkan pengguna untuk membuat, mengedit, dan menghapus data produk, pesanan, dan pelanggan, serta memberikan notifikasi pengingat untuk setiap aktivitas yang telah dibuat.',
            highlights: [
                'Fitur pembuatan, pengeditan, dan penghapusan data produk, pesanan, dan pelanggan.',
                'Antarmuka responsif yang mudah digunakan di desktop maupun mobile.',
                'Notifikasi pengingat untuk setiap aktivitas yang telah dibuat.',
            ],
            demoUrl: 'https://ups-id.github.io/e-commerce/',
            repoUrl: 'https://github.com/UPS-id/e-commerce.git',
        },
        {
            id: 'note.ed-web',
            title: 'Note.ed — Aplikasi Catatan Digital',
            category: 'web',
            categoryLabel: 'Web Dev',
            year: '2026',
            summary:
                'Aplikasi catatan digital berbasis web untuk membantu pengguna dalam membuat, mengedit, dan menghapus catatan secara efisien.',
            techStack: ['HTML5', 'Tailwind CSS', 'Vite', 'JS', 'Blade', 'Laravel'],
            mockupType: 'browser',
            thumbnailUrl: './assets/projects/noted.png',
            problem:
                'Banyak pengguna membutuhkan aplikasi catatan digital yang memungkinkan mereka untuk membuat, mengedit, dan menghapus catatan secara efisien, berkolaborasi, serta memberikan notifikasi pengingat untuk setiap catatan yang telah dibuat.',
            solution:
                'Membangun aplikasi catatan digital berbasis web menggunakan HTML5, Tailwind CSS, Vite, JS, Blade, dan Laravel yang memungkinkan pengguna untuk membuat, mengedit, dan menghapus catatan secara efisien, berkolaborasi, serta memberikan notifikasi pengingat untuk setiap catatan yang telah dibuat.',
            highlights: [
                'Fitur pembuatan, pengeditan, dan penghapusan catatan.',
                'Antarmuka responsif yang mudah digunakan di desktop maupun mobile.',
                'Notifikasi pengingat untuk setiap catatan yang telah dibuat.',
            ],
            demoUrl: 'https://www.youtube.com/watch?v=MxngTps9jjo',
            repoUrl: 'https://github.com/UPS-id/final-project.git',
        },
        {
            id: 'news-app',
            title: 'News — Aplikasi Berita',
            category: 'mobile',
            categoryLabel: 'Mobile App',
            year: '2026',
            summary:
                'Aplikasi berita mobile untuk membantu pengguna dalam mengakses dan memantau berita terkini secara efisien.',
            techStack: ['Flutter', 'Dart', 'REST API'],
            mockupType: 'mobile-app',
            thumbnailUrl: './assets/projects/berita.png',
            problem:
                'Banyak pengguna membutuhkan aplikasi berita mobile yang memungkinkan mereka untuk mengakses dan memantau berita terkini secara efisien, dengan fitur pencarian, kategori, dan notifikasi.',
            solution:
                'Membangun aplikasi berita mobile menggunakan Flutter dan Dart yang memungkinkan pengguna untuk mengakses dan memantau berita terkini secara efisien, dengan fitur pencarian, kategori, dan notifikasi.',
            highlights: [
                'Fitur pencarian berita, kategori, dan notifikasi.',
                'Antarmuka responsif yang mudah digunakan di berbagai ukuran layar.',
                'Integrasi dengan REST API untuk mendapatkan berita terkini secara real-time.',
            ],
            demoUrl: 'https://youtu.be/ew_liVeR8gM?si=NA_mwkIu6TDhTl1a',
            repoUrl: 'https://github.com/UPS-id/news-app.git',
        },
        {
            id: 'attendance-app',
            title: 'Attendance — Aplikasi Kehadiran',
            category: 'mobile',
            categoryLabel: 'Mobile App',
            year: '2026',
            summary:
                'Aplikasi kehadiran mobile untuk membantu pengguna dalam mengelola dan memantau kehadiran secara efisien.',
            techStack: ['Flutter', 'Dart', 'REST API'],
            mockupType: 'mobile-app',
            thumbnailUrl: './assets/projects/absen.png',
            problem:
                'Banyak organisasi membutuhkan aplikasi kehadiran mobile yang memungkinkan mereka untuk mengelola dan memantau kehadiran secara efisien, dengan fitur pencatatan waktu, lokasi, dan notifikasi.',
            solution:
                'Membangun aplikasi kehadiran mobile menggunakan Flutter dan Dart yang memungkinkan pengguna untuk mengelola dan memantau kehadiran secara efisien, dengan fitur pencatatan waktu, lokasi, dan notifikasi.',
            highlights: [
                'Fitur pencatatan waktu, lokasi, dan notifikasi.',
                'Antarmuka responsif yang mudah digunakan di berbagai ukuran layar.',
                'Integrasi dengan REST API untuk mendapatkan data kehadiran secara real-time.',
            ],
            demoUrl: 'https://github.com/UPS-id/absen-cerdas.git',
            repoUrl: 'https://github.com/UPS-id/absen-cerdas.git',
        },
        {
            id: 'travel-app',
            title: 'JalanDulu — Aplikasi Perjalanan',
            category: 'mobile',
            categoryLabel: 'Mobile App',
            year: '2026',
            summary:
                'Aplikasi perjalanan mobile untuk membantu pengguna dalam mengelola dan memantau perjalanan secara efisien.',
            techStack: ['Flutter', 'Dart', 'REST API'],
            mockupType: 'mobile-app',
            thumbnailUrl: './assets/projects/jalandulu.png',
            problem:
                'Banyak organisasi maupun individu membutuhkan aplikasi perjalanan mobile yang memungkinkan mereka untuk mengelola dan memantau perjalanan secara efisien, dengan fitur pencatatan waktu dan lokasi.',
            solution:
                'Membangun aplikasi perjalanan mobile menggunakan Flutter dan Dart yang memungkinkan pengguna untuk mengelola dan memantau perjalanan secara efisien, dengan fitur pencatatan waktu dan lokasi.',
            highlights: [
                'Fitur pencatatan waktu dan lokasi.',
                'Antarmuka responsif yang mudah digunakan di berbagai ukuran layar.',
                'Integrasi dengan REST API untuk mendapatkan data perjalanan secara real-time.',
            ],
            demoUrl: 'https://github.com/emirmahirabarrazakiy/finalproject_s1_kel4.git',
            repoUrl: 'https://github.com/emirmahirabarrazakiy/finalproject_s1_kel4.git',
        },
        {
            id: 'signal-esp32',
            title: 'SIGNAL — Smart Door Security',
            category: 'ai-iot',
            categoryLabel: 'AI & IoT Labs',
            year: '2026',
            summary:
                'Prototipe sistem pengaman pintu pintar dan murah berbasis ESP32 dengan autentikasi RFID MFRC522, sensor getar/magnetik, servo lock, dan notifikasi Telegram.',
            techStack: ['ESP32', 'C++ / Arduino', 'MFRC522 RFID', 'FreeRTOS'],
            mockupType: 'iot-telemetry',
            thumbnailUrl: './assets/projects/SIGNAL.png',
            problem:
                'Kunci konvensional tidak memberikan catatan riwayat akses maupun peringatan instan saat terjadi percobaan pembukaan paksa.',
            solution:
                'Memanfaatkan arsitektur dual-core FreeRTOS pada ESP32: satu core memantau sensor pintu, RFID, dan servo, sedangkan core lainnya menangani koneksi Wi-Fi serta peringatan Telegram real-time.',
            highlights: [
                'Autentikasi kartu RFID terintegrasi aktuator servo.',
                'Deteksi getaran & bukaan pintu menggunakan sensor SW-420 dan MC-38.',
                'Kontrol & notifikasi jarak jauh melalui bot Telegram.',
            ],
            demoUrl: 'https://wokwi.com/projects/464956899657289729',
            repoUrl: 'https://wokwi.com/projects/464956899657289729',
        },
    ],

    // -----------------------------------------------------------------
    // 4. LABS & PROTOTYPING (Ruang Eksperimen Terpisah)
    // -----------------------------------------------------------------
    labs: [
        {
            id: 'lab-ai-prototyping',
            badge: 'Experimental • AI',
            status: 'Active R&D',
            title: 'AI-Assisted Prototyping & Integrasi LLM',
            summary:
                'Eksplorasi AI Engineering dasar untuk mempercepat ideation, pembuatan asisten berbasis aturan + LLM API, serta otomatisasi alur kerja dokumentasi kode.',
            stack: ['Prompt Engineering', 'LLM REST API', 'JSON Schema', 'Vanilla JS'],
            problem:
                'Menguji sejauh mana integrasi API LLM ringan bisa membantu pelajar maupun developer kecil membangun MVP fungsional tanpa infrastruktur berat.',
            solution:
                'Merancang eksperimen asisten berbasis browser dengan struktur system prompt teruji, fallback rule-based lokal, serta penyajian output langsung dalam format terstruktur.',
            highlights: [
                'Pengujian struktur prompt agar keluaran deterministik & mudah di-parse.',
                'Pemanfaatan fetch API standar tanpa framework AI besar.',
                'Fokus pada kecepatan iterasi desain dan pemrograman.',
            ],
            demoUrl: 'https://github.com/UPS-id',
            repoUrl: 'https://github.com/UPS-id',
        },
        {
            id: 'lab-smart-scale',
            badge: 'Hardware Prototype • IoT',
            status: 'In Progress',
            title: 'DIY Smart Coffee Scale (ESP32 + HX711)',
            summary:
                'Purwarupa timbangan digital presisi dari load cell daur ulang yang dihubungkan ke modul HX711 dan ESP32 lengkap dengan web dashboard pembacaan berat.',
            stack: ['ESP32', 'HX711', 'Load Cell', 'PlatformIO', 'Web UI'],
            problem:
                'Timbangan pintar komersial berharga relatif tinggi, sementara komponen load cell dari timbangan rusak masih layak dimanfaatkan ulang.',
            solution:
                'Membaca sinyal analog load cell melalui amplifier HX711 ke ESP32, menerapkan kalibrasi serial tare dan filtering fluktuasi angka, lalu menampilkan pembacaan pada antarmuka web lokal.',
            highlights: [
                'Daur ulang hardware fisik untuk menekan biaya prototipe.',
                'Kalibrasi serial tare & pembandingan akurasi terhadap timbangan referensi.',
                'Pengembangan antarmuka timer & berat real-time di browser.',
            ],
            demoUrl: '',
            repoUrl: '',
        },
    ],

    // -----------------------------------------------------------------
    // 5. TEACHING & COMMUNITY EXPERIENCE
    //    (Sesuaikan angka dampak/peserta & ganti photoUrl dengan dokumentasi asli)
    // -----------------------------------------------------------------
    teaching: [
        {
            id: 'idn-mengajar-alhilal',
            period: '30 Okt 2023',
            role: 'Program IDN Mengajar',
            institution: 'SMP Islam Al-Hilal, Bekasi',
            summary:
                'Pengenalan dasar pemrograman web, logika digital, dan desain kreatif untuk siswa SMP kelas 7-9.',
            topics: ['Basic Programming', 'Logika Web', 'Google Sites', 'Desain Digital'],
            impact: '32 Peserta',
            photoLabel: 'Dokumentasi Sesi',
            detailUrl: 'https://photos.app.goo.gl/EuFP3BBkKsMYHcEg7',
            photoUrl: 'https://lh3.googleusercontent.com/pw/AP1GczM_a89NkRx2hpP8FoM86b1JAHytE8NvBC6aaLdokxvZe2QDxll9pZLCqzCvNUAyym21hw_YiqT_c-ddPXalIxLz-DN5el3lhBrSCc2D3zC45ufMGeXdBcAHn5sSPWvLzYufvwXAFXrEc_VAx3NeIjP4=w1675-h943-s-no-gm?authuser=0', // Contoh: './assets/teaching/pkbm.jpg'
        },
        {
            id: 'idn-mengajar-sdit-pluit-raya',
            period: '21–22 Agu 2024',
            role: 'Program IDN Mengajar',
            institution: 'SDIT Pluit Raya, Jakarta Utara',
            summary:
                'Pengenalan pemrograman Scratch, logika dasar, dan pembuatan game sederhana untuk siswa SD.',
            topics: ['Scratch', 'Logika', 'Pembuatan Game',],
            impact: '32 Peserta',
            photoLabel: 'Dokumentasi Sesi',
            detailUrl: 'https://photos.app.goo.gl/hQgRmc4V9k55j8gB6',
            photoUrl: 'https://lh3.googleusercontent.com/pw/AP1GczM9F0E2bz7JrEnpc6jBgiffdnfQDgj3FboxBC9s8D8TroPzudB7IXvheO8SrEyof4kjMMiEMhI77qojYcn3e9n9h5RR6j2qdKe-9KWiJliQtOXL9AjmMnTOZw1wq0nRdkcCvQrKL3jXxrlAdU_vWKor=w1910-h860-s-no-gm?authuser=1', // Contoh: './assets/teaching/pkbm.jpg'
        },
        {
            id: 'idn-mengajar-smp-pluit-raya',
            period: '23–24 Agu 2024',
            role: 'Program IDN Mengajar',
            institution: 'SMPIT Pluit Raya, Jakarta Utara',
            summary:
                'Pengenalan desain grafis menggunakan Canva untuk siswa SMP.',
            topics: ['Canva', 'Desain Grafis', 'Kolaborasi Tim',],
            impact: '26 Peserta',
            photoLabel: 'Dokumentasi Sesi',
            detailUrl: 'https://photos.app.goo.gl/1sj3HNZcwKMUJZQ79',
            photoUrl: 'https://lh3.googleusercontent.com/pw/AP1GczOoKr0cKB8lyOefKCm4_hYLX05BXQxruK3GtbCJYmw6CTXtX4bOdJduG7Q3ntKMxSlTvYD8RvyElYLVd0ilM3BlUUOFrXX9lnTPHRNtaQtlc5nOxyyaymzYalCvh5BAs_giFBSuSR_qLTA-uYnIsu8z=w1910-h860-s-no-gm?authuser=1', // Contoh: './assets/teaching/pkbm.jpg'
        },
        {
            id: 'idn-mengajar-sekolah-alam-al-giva',
            period: '12–14 Agu 2025',
            role: 'Program IDN Mengajar',
            institution: 'Sekolah Alam Al Giva, Bogor',
            summary:
                'Pengenalan desain grafis menggunakan Canva untuk siswa SD.',
            topics: ['Canva', 'Desain Grafis', 'Kolaborasi Tim',],
            impact: '40 Peserta',
            photoLabel: 'Dokumentasi Sesi',
            detailUrl: 'https://photos.app.goo.gl/GjgejwEKpAUXRgx98',
            photoUrl: 'https://lh3.googleusercontent.com/pw/AP1GczPNMCFNgw0Zfrt8xiW6x7Y4VOdoxkpSAQEgG-9hMQPvPa_lkSBBEdOrbqC50zatbkPbXccZhs5XyGX3OG0htyZoUFhj7s1gsyqVBFBQwMJCo18svq-cmmeZyvaW7z6LTQRIGq1lU6jXqCC75kTqpzEQ=w1299-h974-s-no-gm?authuser=1', // Contoh: './assets/teaching/pkbm.jpg'
        },
        {
            id: 'idn-mengajar-sma-negeri-41',
            period: '20–23 Okt 2025',
            role: 'Program IDN Mengajar',
            institution: 'SMA NEGERI 41, Jakarta Utara',
            summary:
                'Pengenalan dasar pemrograman web dan logika digital untuk siswa SMA.',
            topics: ['Web Programming', 'Digital Logic', 'HTML & CSS',],
            impact: '50 Peserta',
            photoLabel: 'Dokumentasi Sesi',
            detailUrl: 'https://photos.app.goo.gl/iPctfawWBRySMsba8',
            photoUrl: 'https://lh3.googleusercontent.com/pw/AP1GczOsTH5rU1hlQaasOJ3NbYhvwRYBgcgVlcteYvS-8IUQUaRGJMxvBjHzRtDkO-Y-OuZwVrfInCFbgGI4Zzh4-n_0Ha-ZBlF9bf7KGMVgFPP4qjCKdu8DMTiwBXh_j-8AkRG5MivADE27lNe-fOcOQD8x=w1731-h974-s-no-gm?authuser=1', // Contoh: './assets/teaching/pkbm.jpg'
        },
        {
            id: 'idn-mengajar-smp-citra-bangsa',
            period: '25–31 Okt 2025',
            role: 'Program IDN Mengajar',
            institution: 'SMP Citra Bangsa, Depok',
            summary:
                'Pengenalan dasar pemrograman web, logika digital, dan desain grafis untuk siswa SMP.',
            topics: ['Web Programming', 'Digital Logic', 'HTML & CSS', 'Figma'],
            impact: '60 Peserta',
            photoLabel: 'Dokumentasi Sesi',
            detailUrl: 'https://photos.app.goo.gl/dmwge433X6X4ULtJ9',
            photoUrl: 'https://lh3.googleusercontent.com/pw/AP1GczOEUWyMu5Vp6A0j9adxsd9HBoU6lh6I7rQRVMdQPPbPerpvzIR1krJr8v_6Ls24T-tTm0szDrs2ELkTkcWeDSNZuE_S0sI_vT5IDHQu2-OzaZxeW-f7NZehiMJGX5XRlaQmFbJr2vtjESp2Pos13lyg=w1280-h960-s-no-gm?authuser=1', // Contoh: './assets/teaching/pkbm.jpg'
        },
        {
            id: 'idn-mengajar-sma-trenmatika',
            period: '3–11 Agu 2026',
            role: 'Program IDN Mengajar',
            institution: 'SMA Trenmatika, Bekasi',
            summary:
                'Pengenalan dasar pemrograman web, logika digital, dan jaringan dasar untuk siswa SMP.',
            topics: ['Web Programming', 'Digital Logic', 'HTML & CSS', 'Networking Basics'],
            impact: '80 Peserta',
            photoLabel: 'Dokumentasi Sesi',
            detailUrl: 'https://photos.app.goo.gl/rAsAetHk5P1nAd8SA',
            photoUrl: 'https://lh3.googleusercontent.com/pw/AP1GczNTlHCHqmYRUPc6dtcP2OEsFLzwg6jpNSnUQAuFs9noDTurGDzKp6oEb_MNwnK-aWNyDebr-IyeeS9jwjhFplUbjhb19rcr3HIG9UWuWSoV5qRGg40vCeZgxFNRZVgYITxASdp2tlD3j5rmY2tBgznh=w1299-h974-s-no-gm?authuser=1', // Contoh: './assets/teaching/pkbm.jpg'
        },
    ],

    // -----------------------------------------------------------------
    // 6. Certificates & Training History
    // -----------------------------------------------------------------
    certificates: [
        {
            id: 'L4PQWQ2L4PO1',
            period: 'Sep 29, 2026',
            role: 'Belajar Prinsip Pemrograman SOLID',
            institution: 'Dicoding Indonesia',
            summary:
                'Kelas ini ditujukan bagi pemula yang ingin memahami bagaimana menuliskan kode yang baik dengan paradigma OOP (object-priented programming) dengan mengacu pada standar industri. Di akhir kelas, siswa dapat memahami kelima prinsip SOLID dan siap menerapkannya dalam mengembangkan aplikasi.',
            topics: ['Course Overview', 'Basic Programming', 'Logika Web'],
            impact: 'Peserta',
            photoLabel: 'Sertifikat',
            detailUrl: 'https://www.dicoding.com/certificates/L4PQWQ2L4PO1',
            photoUrl: './assets/certificates/dicoding-SOLID.png',
        },
        {
            id: 'E9J6SD4',
            period: '24 April 2026',
            role: 'Pengenalan Database Menggunakan MySQL',
            institution: 'CODEPOLITAN',
            summary:
                'Kelas ini memberikan pemahaman dasar tentang konsep database, struktur data, dan penggunaan MySQL untuk menyimpan, mengelola, dan mengambil data secara efisien. Peserta akan belajar membuat tabel, melakukan query, serta memahami hubungan antar tabel dalam database.',
            topics: ['Course Overview', 'Basic Programming', 'Database', 'MySQL'],
            impact: 'Peserta',
            photoLabel: 'Sertifikat',
            detailUrl: 'https://codepolitan.com/c/E9J6SD4',
            photoUrl: './assets/certificates/codepolitan-mysql.png',
        },
        {
            id: '6JOH3VS',
            period: '24 April 2026',
            role: 'Bootstrap CSS Framework',
            institution: 'CODEPOLITAN',
            summary:
                'Kelas ini memberikan pemahaman dasar tentang framework Bootstrap CSS, termasuk komponen, layout, dan desain responsif. Peserta akan belajar membuat tampilan web yang menarik dan fungsional menggunakan Bootstrap.',
            topics: ['Course Overview', 'Basic Programming', 'Bootstrap CSS Framework', 'Responsive Design'],
            impact: 'Peserta',
            photoLabel: 'Sertifikat',
            detailUrl: 'https://codepolitan.com/c/6JOH3VS',
            photoUrl: './assets/certificates/codepolitan-bootstrap.png',
        },
        {
            id: 'EVLIZBI',
            period: '24 April 2026',
            role: 'PHP untuk Pemula',
            institution: 'CODEPOLITAN',
            summary:
                'Kelas ini memberikan pemahaman dasar tentang bahasa pemrograman PHP, termasuk sintaks, struktur kontrol, fungsi, dan konsep dasar pemrograman web. Peserta akan belajar membuat aplikasi web sederhana menggunakan PHP dan memahami bagaimana PHP berinteraksi dengan HTML dan database.',
            topics: ['Course Overview', 'Basic Programming', 'PHP', 'Web Development'],
            impact: 'Peserta',
            photoLabel: 'Sertifikat',
            detailUrl: 'https://codepolitan.com/c/EVLIZBI',
            photoUrl: './assets/certificates/codepolitan-php.png',
        },
        {
            id: 'WSIDN-3381141863',
            period: '27 September 2026',
            role: 'dB vs dBm: Jangan Sampai Salah Hitung Optical Link Loss!',
            institution: 'ID Networkers',
            summary:
                'Workshop ini membahas perbedaan antara dB dan dBm dalam konteks pengukuran kehilangan sinyal optik. Peserta akan belajar bagaimana menghitung dan menginterpretasikan nilai dB dan dBm dengan benar untuk memastikan kinerja jaringan optik yang optimal.',
            topics: ['Workshop', 'Optical Link Loss', 'dB vs dBm', 'Network Measurement'],
            impact: 'Peserta',
            photoLabel: 'Sertifikat',
            detailUrl: './assets/certificates/sertifikat-WSIDN-3381141863.pdf',
            photoUrl: './assets/certificates/idn-opticallinkloss.png',
        },
        {
            id: 'WSIDN-8074879210',
            period: '26 September 2026',
            role: 'MikroTik RouterOS',
            institution: 'ID Networkers',
            summary:
                'Workshop ini membahas dasar-dasar penggunaan MikroTik RouterOS, termasuk konfigurasi jaringan, manajemen bandwidth, dan pengaturan keamanan. Peserta akan belajar bagaimana mengelola router MikroTik secara efektif untuk kebutuhan jaringan mereka.',
            topics: ['Workshop', 'MikroTik RouterOS', 'Network Configuration',],
            impact: 'Peserta',
            photoLabel: 'Sertifikat',
            detailUrl: './assets/certificates/sertifikat-WSIDN-8074879210.pdf',
            photoUrl: './assets/certificates/idn-microtik.png',
        },
        {
            id: 'WSIDN-4349632012',
            period: '11 Oktober 2026',
            role: 'PNETLab Essentials: Build & Practice Your Network Lab Virtually',
            institution: 'ID Networkers',
            summary:
                'Workshop ini membahas dasar-dasar penggunaan PNETLab untuk membangun dan mengelola laboratorium jaringan virtual. Peserta akan belajar bagaimana membuat topologi jaringan, mengkonfigurasi perangkat virtual, dan melakukan simulasi jaringan untuk tujuan pembelajaran dan pengujian.',
            topics: ['Workshop', 'PNETLab', 'Network Simulation', 'Virtual Lab'],
            impact: 'Peserta',
            photoLabel: 'Sertifikat',
            detailUrl: './assets/certificates/sertifikat-WSIDN-4349632012.pdf',
            photoUrl: './assets/certificates/idn-pnetlab.png',
        },
        {
            id: 'WSIDN-8868823752',
            period: '10 Oktober 2026',
            role: 'Membangun API Dasar Menggunakan Golang',
            institution: 'ID Networkers',
            summary:
                'Workshop ini membahas dasar-dasar pembangunan API menggunakan bahasa pemrograman Golang. Peserta akan belajar bagaimana membuat endpoint API, menangani permintaan HTTP, dan mengelola data dalam format JSON untuk membangun aplikasi web yang efisien dan scalable.',
            topics: ['Workshop', 'Golang', 'API Development', 'Web Development'],
            impact: 'Peserta',
            photoLabel: 'Sertifikat',
            detailUrl: './assets/certificates/sertifikat-WSIDN-8868823752.pdf',
            photoUrl: './assets/certificates/idn-golang.png',
        },
    ],
};