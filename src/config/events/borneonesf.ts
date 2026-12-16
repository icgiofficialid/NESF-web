// ================================================================
// borneonesf.ts
// Path: src/config/events/borneonesf.ts
//
// Data event Borneo National Science Fair (Borneo-NESF) 2027.
// Kompetisi sains tingkat nasional (Hybrid: Offline di Palangka Raya
// & Online via Zoom).
// ================================================================

import type { EventDetailData } from "@/config/eventDetailTypes";

const borneonesf: EventDetailData = {
  slug: "borneo-nesf-2027",

  organizers: [
    { name: "ICGI",        logo: "https://res.cloudinary.com/dwhobhexj/image/upload/v1778572483/Logo_ICGI_Bg_Transparant_1_rdvff1.png" },
    { name: "Borneo-NESF", logo: "https://res.cloudinary.com/dwhobhexj/image/upload/v1787297080/BorneoNESF_osr6mv.png" },
    { name: "IYSA",        logo: "https://res.cloudinary.com/dwhobhexj/image/upload/v1778572483/logo_IYSA_bagus_e6uai3.png" },
    { name: "CBSO",        logo: "https://res.cloudinary.com/dwhobhexj/image/upload/v1787287795/cbso_cbywxn.png" },
    { name: "FMIPA-UPR",   logo: "https://res.cloudinary.com/dwhobhexj/image/upload/v1787295792/fmipa-upr_icjami.png" },
  ],

  guidebookUrl: "https://drive.google.com/file/d/1NgrvwYV_BpRQSFqCpwFJC4ucpIyPX6fM/view?usp=drive_link",

  email:   "icgi.official.id@gmail.com",
  website: "icgi.or.id",
  venue:   "Gedung Pusat Pengembangan Iptek dan Inovasi Gambut, Universitas Palangka Raya",

  labels: {
    eventBadge:     "NESF · Borneo-NESF 2027",
    heroBadge:      "Kompetisi Nasional Hybrid · Palangka Raya",
    categoriesDesc: "Peserta dapat mendaftarkan karya riset dan inovasi ke dalam delapan bidang kompetisi berikut.",
    scheduleDesc:   "Rangkaian kegiatan Borneo-NESF 2027 berlangsung pada 25–27 Maret 2027 dalam format Offline di Palangka Raya dan Online melalui Zoom.",
  },

  stats: [
    { value: "08",     label: "Kategori Kompetisi" },
    { value: "03",     label: "Hari Kegiatan" },
    { value: "03",     label: "Jenjang Peserta" },
    { value: "Hybrid", label: "Offline & Online" },
  ],

  timeline: [
    {
      date:        "16 Februari 2027",
      shortDate:   "16 Feb",
      title:       "Deadline Pendaftaran",
      phase:       "pra-acara",
      description: "Batas akhir pengisian formulir registrasi tim, data sekolah, pembimbing, dan judul proyek.",
    },
    {
      date:        "21 Februari 2027",
      shortDate:   "21 Feb",
      title:       "Deadline Payment & Submission",
      phase:       "pra-acara",
      description: "Batas akhir penyelesaian biaya registrasi serta pengumpulan Full Paper dan poster proyek.",
    },
    {
      date:        "25 Maret 2027",
      shortDate:   "25 Mar",
      title:       "Opening & Judging",
      phase:       "kegiatan",
      description: "Upacara pembukaan resmi dan pelaksanaan sesi penjurian seluruh tim peserta.",
    },
    {
      date:        "26 Maret 2027",
      shortDate:   "26 Mar",
      title:       "Free Time",
      phase:       "kegiatan",
      description: "Waktu bebas bagi peserta untuk rehat, jejaring, dan eksplorasi Palangka Raya.",
    },
    {
      date:        "27 Maret 2027",
      shortDate:   "27 Mar",
      title:       "Awarding",
      phase:       "kegiatan",
      description: "Upacara penganugerahan medali, penghargaan resmi, dan penutupan Borneo-NESF 2027.",
    },
  ],

  regSteps: [
    "Pilih format kompetisi yang diinginkan (Online via Zoom atau Offline di Palangka Raya).",
    "Baca dan setujui Syarat & Ketentuan sesuai format kompetisi yang dipilih.",
    "Isi Formulir Pendaftaran dengan data tim, asal sekolah/universitas, pembimbing, dan detail proyek sebelum 16 Februari 2027.",
    "Selesaikan pembayaran paling lambat 21 Februari 2027 via transfer bank atau QRIS, lalu unggah bukti pembayaran dengan keterangan: BORNEONESF2027_Nama Ketua_Nama Sekolah.",
    "Unggah Full Paper (maks. 12 halaman, Arial 12, A4) dan poster sebelum 21 Februari 2027. Letter of Acceptance (LoA) dikirim ke email ketua tim dalam 3 hari kerja.",
  ],

  about: {
    welcome:
      "Borneo National Science Fair (Borneo-NESF) 2027 adalah kompetisi sains tingkat nasional yang diselenggarakan di Palangka Raya, Kalimantan Tengah, sebagai panggung bagi pelajar Indonesia untuk mempresentasikan riset, inovasi, dan rancangan rekayasa di hadapan dewan juri ahli. Rangkaian kegiatan berlangsung pada 25–27 Maret 2027 dalam format Hybrid, mencakup Opening & Judging (25 Maret), Free Time (26 Maret), serta Awarding Ceremony (27 Maret).",
    background:
      "Borneo-NESF 2027 membuka delapan kategori kompetisi: Matematika, Sains & Teknologi; Lingkungan; IoT & Robotika; Informatika & Kecerdasan Buatan; Ilmu Hayati; Ilmu Sosial & Humaniora; Fisika, Energi & Teknik; serta Kesehatan & Kedokteran. Terbuka bagi pelajar SD, SMP/SMA, hingga Perguruan Tinggi dengan komposisi maksimal 4 peserta (1 ketua & 3 anggota) dan 1 pembimbing per tim.",
    objectives: [
      "Menyediakan panggung nasional yang kredibel bagi pelajar Indonesia untuk mempresentasikan riset, penemuan, dan rancangan rekayasa orisinal.",
      "Melatih kemampuan berpikir kritis, metodologi ilmiah, dan komunikasi saintifik melalui evaluasi objektif dewan juri.",
      "Membangun jejaring akademik serta kolaborasi lintas sekolah dan perguruan tinggi dari seluruh Indonesia di jantung Kalimantan.",
    ],
  },

  divisions: [
    { level: "Sekolah Dasar",    age: "Jenjang SD / Sederajat" },
    { level: "Sekolah Menengah", age: "Jenjang SMP–SMA / Sederajat" },
    { level: "Perguruan Tinggi", age: "Jenjang Universitas / Mahasiswa" },
  ],

  categories: [
    {
      letter: "01",
      title:       "Matematika, Sains & Teknologi",
      description: "Pengembangan inovasi berbasis konsep matematika, sains fundamental, dan teknologi terapan untuk solusi praktis.",
      icon: "Cpu",
    },
    {
      letter: "02",
      title:       "Lingkungan",
      description: "Solusi atas isu lingkungan seperti perubahan iklim, konservasi ekosistem, pengelolaan sampah, dan keberlanjutan.",
      icon: "Leaf",
    },
    {
      letter: "03",
      title:       "IoT & Robotika",
      description: "Perancangan perangkat berbasis Internet of Things (IoT), sistem tertanam, dan robotika untuk otomasi dan efisiensi.",
      icon: "Cpu",
    },
    {
      letter: "04",
      title:       "Informatika & Kecerdasan Buatan",
      description: "Pengembangan perangkat lunak, sistem informasi, pemodelan data, dan penerapan kecerdasan buatan yang berdampak.",
      icon: "Cpu",
    },
    {
      letter: "05",
      title:       "Ilmu Hayati",
      description: "Riset biologi dan ilmu hayati meliputi genetika, mikrobiologi, bioteknologi, dan pemanfaatan biodiversitas.",
      icon: "HeartPulse",
    },
    {
      letter: "06",
      title:       "Ilmu Sosial & Humaniora",
      description: "Kajian fenomena sosial, budaya, pendidikan, dan humaniora untuk menjawab tantangan masyarakat secara ilmiah.",
      icon: "Users",
    },
    {
      letter: "07",
      title:       "Fisika, Energi & Teknik",
      description: "Penerapan fisika, energi terbarukan, dan rekayasa teknik untuk inovasi teknologi yang efisien dan berkelanjutan.",
      icon: "FlaskConical",
    },
    {
      letter: "08",
      title:       "Kesehatan & Kedokteran",
      description: "Inovasi dan riset kesehatan masyarakat, biomedis, serta teknologi kedokteran untuk peningkatan kualitas hidup.",
      icon: "HeartPulse",
    },
  ],

  judgingCriteria: [
    { aspect: "Orisinalitas & Inovasi",           weight: "30%" },
    { aspect: "Metodologi / Proses Rekayasa",     weight: "25%" },
    { aspect: "Dampak / Penerapan Praktis",       weight: "20%" },
    { aspect: "Presentasi & Komunikasi",          weight: "15%" },
    { aspect: "Booth / Poster / Tampilan Visual", weight: "10%" },
  ],

  awards: [
    { place: "Juara 1", medal: "Medali Emas & Sertifikat",    extra: "Skor 86–100" },
    { place: "Juara 2", medal: "Medali Perak & Sertifikat",   extra: "Skor 71–85"  },
    { place: "Juara 3", medal: "Medali Perunggu & Sertifikat", extra: "Skor 0–70"   },
  ],

  scheduleOffline: [
    {
      day: 1,
      date:  "25 Maret 2027",
      title: "Opening & Judging",
      items: [
        {
          time:        "Sesuai Rundown",
          description: "Upacara Pembukaan (Opening Ceremony) Borneo-NESF 2027",
          location:    "Gedung PPIIG, Universitas Palangka Raya",
        },
        {
          time:        "Sesuai Rundown",
          description: "Sesi Penjurian Offline — Presentasi Booth & Tanya-Jawab Dewan Juri",
          location:    "Gedung PPIIG, Universitas Palangka Raya",
        },
      ],
    },
    {
      day: 2,
      date:  "26 Maret 2027",
      title: "Free Time",
      items: [
        {
          time:        "Sepanjang Hari",
          description: "Free Time — Waktu bebas peserta, jejaring, dan eksplorasi kota Palangka Raya",
          location:    "Palangka Raya, Kalimantan Tengah",
        },
      ],
    },
    {
      day: 3,
      date:  "27 Maret 2027",
      title: "Awarding",
      items: [
        {
          time:        "Sesuai Rundown",
          description: "Upacara Penganugerahan (Awarding Ceremony) & Penutupan",
          location:    "Gedung PPIIG, Universitas Palangka Raya",
        },
      ],
    },
  ],

  scheduleOnline: [
    {
      day: 1,
      date:  "25 Maret 2027",
      title: "Opening & Judging",
      items: [
        {
          time:        "Sesuai Rundown (WIB)",
          description: "Opening Ceremony & Sesi Penjurian Online via Zoom",
          location:    "Zoom Meeting (WIB / GMT+7)",
        },
      ],
    },
    {
      day: 2,
      date:  "26 Maret 2027",
      title: "Free Time",
      items: [
        {
          time:        "Sepanjang Hari",
          description: "Free Time — Jeda kegiatan sebelum upacara penganugerahan",
          location:    "Online",
        },
      ],
    },
    {
      day: 3,
      date:  "27 Maret 2027",
      title: "Awarding",
      items: [
        {
          time:        "Sesuai Rundown (WIB)",
          description: "Awarding Ceremony & Pengumuman Pemenang Online",
          location:    "Zoom Meeting (WIB / GMT+7)",
        },
      ],
    },
  ],

  schedule: [], // dipertahankan untuk kompatibilitas tipe EventDetailData
};

export default borneonesf;
