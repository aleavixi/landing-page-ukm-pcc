/**
 * Data resmi pengurus UKM PCC Politeknik Negeri Semarang (Periode 2026/2027).
 * Sumber: https://ukmpcc.org/ (diselaraskan dengan foto asli di /assets/members/).
 */

const photoPath = (filename) =>
  `/assets/members/${filename.replace(/\s+/g, '_').replace(/'/g, '')}`;

export const executiveLeaders = [
  {
    id: 'leader-1',
    fullName: 'Alfin Rozzaq Nirwana',
    shortName: 'Alfin',
    role: 'Administrator',
    unit: 'Pimpinan Inti',
    photo: photoPath('Alfin Rozzaq Nirwana.webp'),
    description:
      'Memimpin arah strategis organisasi dan mengoordinasikan seluruh divisi serta departemen UKM PCC.',
  },
  {
    id: 'leader-2',
    fullName: 'Aisy Tsabita Amru',
    shortName: 'Aisy',
    role: 'Sekretaris Umum',
    unit: 'Pimpinan Inti',
    photo: photoPath('Aisy Tsabita Amru.webp'),
    description:
      'Mengawal tata kelola kesekretariatan, sinergi program kerja, dan keberlangsungan administrasi UKM PCC.',
  },
];

export const divisions = [
  {
    id: 'sekretaris',
    name: 'Sekretaris',
    group: 'Badan Pengurus Harian',
    description:
      'Bekerja bersama Administrator dan Sekretaris Umum untuk menjalankan roda organisasi dalam hal pengembangan dan keberlanjutan UKM PCC.',
    members: [
      {
        fullName: 'Riztika Merista Indriani',
        shortName: 'Riztika',
        role: 'Sekretaris 1',
        photo: photoPath('Riztika Merista Indriani.webp'),
      },
      {
        fullName: 'Fanisa Rahmania Hardiani',
        shortName: 'Fanisa',
        role: 'Sekretaris 2',
        photo: photoPath('Fanisa Rahmania Hardiani.webp'),
      },
      {
        fullName: 'Xeny Octavia Anggrainy',
        shortName: 'Xeny',
        role: 'Sekretaris 3',
        photo: photoPath('Xeny Octavia Anggrainy.webp'),
      },
    ],
  },
  {
    id: 'bendahara',
    name: 'Bendahara',
    group: 'Badan Pengurus Harian',
    description:
      'Bertugas menjaga serta mengatur arus keuangan UKM PCC agar tetap berjalan dengan tertib dan teratur.',
    members: [
      {
        fullName: 'Benayya Nohan Admiraldo',
        shortName: 'Ben',
        role: 'Bendahara 1',
        photo: photoPath('Benayya Nohan Admiraldo.webp'),
      },
      {
        fullName: 'Hilwa Azka Amalia Kukuh',
        shortName: 'Amel',
        role: 'Bendahara 2',
        photo: photoPath('Hilwa Azka Amalia Kukuh.webp'),
      },
      {
        fullName: 'Ajrina Eka Putri',
        shortName: 'Ajrin',
        role: 'Bendahara 3',
        photo: photoPath('Ajrina Eka Putri.webp'),
      },
    ],
  },
  {
    id: 'litbang',
    name: 'Litbang',
    group: 'Penelitian & Pengembangan',
    description:
      'Penelitian dan Pengembangan (Litbang) bertanggung jawab atas riset, inovasi, dan pengembangan potensi anggota serta organisasi UKM PCC.',
    members: [
      {
        fullName: 'Akbar Hakim Muzaky',
        shortName: 'Akbar',
        role: 'Staff Litbang',
        photo: photoPath('Akbar Hakim Muzaky.webp'),
      },
      {
        fullName: 'Dwy Noor Fatimah',
        shortName: 'Dwy',
        role: 'Staff Litbang',
        photo: photoPath('Dwy Noor Fatimah.webp'),
      },
      {
        fullName: 'Feby Yuanggi Putri',
        shortName: 'Feby',
        role: 'Staff Litbang',
        photo: photoPath('Feby Yuanggi Putri.webp'),
      },
      {
        fullName: 'Hafizh Iman Wicaksono',
        shortName: 'Hafizh',
        role: 'Staff Litbang',
        photo: photoPath('Hafizh Iman Wicaksono.webp'),
      },
      {
        fullName: 'Ika Fuji Astuti',
        shortName: 'Ika',
        role: 'Staff Litbang',
        photo: photoPath('Ika Fuji Astuti.webp'),
      },
      {
        fullName: 'Muhammad Ihsan Naufal',
        shortName: 'Ihsan',
        role: 'Staff Litbang',
        photo: photoPath('Muhammad Ihsan Naufal.webp'),
      },
      {
        fullName: 'Muhammad Ilham Rijal Thaariq',
        shortName: 'Ilham',
        role: 'Staff Litbang',
        photo: photoPath('Muhammad Ilham Rijal Thaariq.webp'),
      },
      {
        fullName: 'Wahyu Prasetyo Wibowo',
        shortName: 'Bowo',
        role: 'Staff Litbang',
        photo: photoPath('Wahyu Prasetyo Wibowo.webp'),
      },
    ],
  },
  {
    id: 'divisi-hrd',
    name: 'Divisi HRD',
    group: 'Divisi',
    description:
      'Human Resource Development (HRD) berfokus pada pengembangan sumber daya manusia, pengelolaan anggota, dan peningkatan kapasitas internal organisasi.',
    members: [
      {
        fullName: 'Vanesa Mutiara A.N',
        shortName: 'Vanesa',
        role: 'Ketua Divisi HRD',
        photo: photoPath('Vanesa Mutiara A.N.webp'),
      },
      {
        fullName: 'Chelsa Bunga M',
        shortName: 'Chelsa',
        role: 'Staff HRD',
        photo: photoPath('Chelsa Bunga M.webp'),
      },
      {
        fullName: 'Noverico Dafa Putra Setiawan',
        shortName: 'Rico',
        role: 'Staff HRD',
        photo: photoPath('Noverico Dafa Putra Setiawan.webp'),
      },
      {
        fullName: 'Sevia Sentra Hati',
        shortName: 'Sevia',
        role: 'Staff HRD',
        photo: photoPath('Sevia Sentra Hati.webp'),
      },
      {
        fullName: 'Mikhael Surya Adeputra',
        shortName: 'Mikhael',
        role: 'Staff HRD',
        photo: photoPath('Mikhael Surya Adeputra.webp'),
      },
    ],
  },
  {
    id: 'divisi-humas',
    name: 'Divisi Humas',
    group: 'Divisi',
    description:
      'Hubungan Masyarakat (Humas) bertugas menjalin dan menjaga relasi yang baik antara UKM PCC dengan pihak internal kampus maupun eksternal.',
    members: [
      {
        fullName: 'Gianita Anargya Putri',
        shortName: 'Gianita',
        role: 'Ketua Divisi Humas',
        photo: photoPath('Gianita Anargya Putri.webp'),
      },
      {
        fullName: 'Ivan Priya Janitra',
        shortName: 'Ivan',
        role: 'Staff Humas',
        photo: photoPath('Ivan Priya Janitra.webp'),
      },
      {
        fullName: 'Najwa Frizky Aulia',
        shortName: 'Najwa',
        role: 'Staff Humas',
        photo: photoPath('Najwa Frizky Aulia.webp'),
      },
    ],
  },
  {
    id: 'divisi-krt',
    name: 'Divisi KRT',
    group: 'Divisi',
    description:
      'Kewirausahaan Rumah Tangga (KRT) memiliki tanggung jawab utama dalam mengelola kegiatan wirausaha, memelihara kebersihan dan tata ruang posko UKM PCC, serta mengoordinasikan sistem peminjaman dan perawatan inventaris organisasi.',
    members: [
      {
        fullName: 'Pranaja Luthfi Belian',
        shortName: 'Lian',
        role: 'Ketua Divisi KRT',
        photo: photoPath('Pranaja Luthfi Belian.webp'),
      },
      {
        fullName: 'Mita Aulya Mustafa',
        shortName: 'Mita',
        role: 'Staff KRT',
        photo: photoPath('Mita Aulya Mustafa.webp'),
      },
      {
        fullName: 'Muhammad Dzaky Afani',
        shortName: 'Dzaky',
        role: 'Staff KRT',
        photo: photoPath('Muhammad Dzaky Afani.webp'),
      },
      {
        fullName: 'Muhammad Faiq Audah',
        shortName: 'Faiq',
        role: 'Staff KRT',
        photo: photoPath('Muhammad Faiq Audah.webp'),
      },
      {
        fullName: 'Nur Aini Immawati',
        shortName: 'Imma',
        role: 'Staff KRT',
        photo: photoPath('Nur Aini Immawati.webp'),
      },
      {
        fullName: 'Satrio Adzi Priambodo',
        shortName: 'Satrio',
        role: 'Staff KRT',
        photo: photoPath('Satrio Adzi Priambodo.webp'),
      },
      {
        fullName: 'Suci Aulia Putri',
        shortName: 'Suci',
        role: 'Staff KRT',
        photo: photoPath('Suci Aulia Putri.webp'),
      },
      {
        fullName: 'Ulfan Nayaka Dipta',
        shortName: 'Ulfan',
        role: 'Staff KRT',
        photo: photoPath('Ulfan Nayaka Dipta.webp'),
      },
    ],
  },
  {
    id: 'divisi-redaksi',
    name: 'Divisi Redaksi',
    group: 'Divisi',
    description:
      'Divisi Redaksi memiliki tugas pokok untuk merancang, menyunting, dan mendistribusikan publikasi resmi UKM PCC, termasuk penerbitan artikel, rilis berita kegiatan, dan kampanye promosi.',
    members: [
      {
        fullName: 'Audy Rahmania Wahyu Aji',
        shortName: 'Audy',
        role: 'Ketua Divisi Redaksi',
        photo: photoPath('Audy Rahmania Wahyu Aji.webp'),
      },
      {
        fullName: 'Maisarrah Khairunnisa Az-Zahra',
        shortName: 'Sarah',
        role: 'Staff Redaksi',
        photo: photoPath('Maisarrah Khairunnisa Az-Zahra.webp'),
      },
      {
        fullName: 'Nazriel Farras Khairiya Putra Sisworo',
        shortName: 'Kai',
        role: 'Staff Redaksi',
        photo: photoPath('Nazriel Farras Khairiya Putra Sisworo.webp'),
      },
      {
        fullName: 'Salma Cahyaningtyas',
        shortName: 'Tyas',
        role: 'Staff Redaksi',
        photo: photoPath('Salma Cahyaningtyas.webp'),
      },
    ],
  },
  {
    id: 'divisi-workshop',
    name: 'Divisi Workshop',
    group: 'Divisi',
    description:
      'Bertanggung jawab untuk merencanakan, mengorganisir, dan melaksanakan berbagai workshop dan pelatihan yang bertujuan untuk meningkatkan keterampilan anggota UKM PCC dalam bidang teknologi dan komputer.',
    members: [
      {
        fullName: 'Abimanyu Gilar Waluyo',
        shortName: 'Abi',
        role: 'Ketua Divisi Workshop',
        photo: photoPath('Abimanyu Gilar Waluyo.webp'),
      },
      {
        fullName: 'Dimas Aji Mirza Hakim',
        shortName: 'Mirza',
        role: 'Staff Workshop',
        photo: photoPath('DIMAS AJI MIRZA HAKIM.webp'),
      },
      {
        fullName: 'Kurnia Angga Dimas Pratama',
        shortName: 'Angga',
        role: 'Staff Workshop',
        photo: photoPath('Kurnia Angga Dimas Pratama.webp'),
      },
      {
        fullName: 'Muhammad Ziddan Arrahman',
        shortName: 'Ziddan',
        role: 'Staff Workshop',
        photo: photoPath('Muhammad Ziddan Arrahman.webp'),
      },
      {
        fullName: 'Rafif Ali Fahrezi',
        shortName: 'Rafif',
        role: 'Staff Workshop',
        photo: photoPath('Rafif Ali Fahrezi.webp'),
      },
      {
        fullName: 'Rahmatul Laila Nuur Arifah',
        shortName: 'Rahma',
        role: 'Staff Workshop',
        photo: photoPath('Rahmatul Laila Nuur Arifah.webp'),
      },
    ],
  },
  {
    id: 'dept-software',
    name: 'Departemen Software',
    group: 'Departemen Teknis',
    description:
      'Di bawah naungan Divisi Workshop untuk memberikan pelatihan di bidang pengembangan software serta bertanggung jawab mengembangkan dan memelihara aplikasi internal maupun proyek perangkat lunak.',
    members: [
      {
        fullName: 'Riki Ulir Niam',
        shortName: 'Riki',
        role: 'Ketua Departemen Software',
        photo: photoPath('Riki Ulir Niam.webp'),
      },
      {
        fullName: 'Labib Fauzi Khoirul Anam',
        shortName: 'Labib',
        role: 'Staff Software',
        photo: photoPath('Labib Fauzi Khoirul Anam.webp'),
      },
      {
        fullName: 'Muhammad Bahrul Qolbi Shufi',
        shortName: 'Albi',
        role: 'Staff Software',
        photo: photoPath('Muhammad Bahrul Qolbi Shufi.webp'),
      },
      {
        fullName: 'Shafira Hasna Fauzi',
        shortName: 'Fira',
        role: 'Staff Software',
        photo: photoPath('Shafira Hasna Fauzi.webp'),
      },
    ],
  },
  {
    id: 'dept-network',
    name: 'Departemen Network',
    group: 'Departemen Teknis',
    description:
      'Departemen Network bertanggung jawab dalam perancangan, pengelolaan, dan pemeliharaan infrastruktur jaringan, serta riset terkait teknologi keamanan dan jaringan komputer.',
    members: [
      {
        fullName: 'Dyo Langgeng Saputra',
        shortName: 'Dyo',
        role: 'Ketua Departemen Network',
        photo: photoPath('Dyo Langgeng Saputra.webp'),
      },
      {
        fullName: 'Ahmad Aidan Novetra',
        shortName: 'Aidan',
        role: 'Staff Network',
        photo: photoPath('Ahmad Aidan Novetra.webp'),
      },
      {
        fullName: "Muhammad Ramzi Ro'if",
        shortName: 'Ramzi',
        role: 'Staff Network',
        photo: photoPath("Muhammad Ramzi Ro'if.webp"),
      },
      {
        fullName: 'Mukhlish Pratama Mulya',
        shortName: 'Mukhlish',
        role: 'Staff Network',
        photo: photoPath('Mukhlish Pratama Mulya.webp'),
      },
    ],
  },
  {
    id: 'dept-multimedia',
    name: 'Departemen Multimedia',
    group: 'Departemen Teknis',
    description:
      'Departemen Multimedia memfokuskan diri pada desain grafis, editing video, dan produksi konten visual kreatif untuk mendukung kegiatan UKM PCC.',
    members: [
      {
        fullName: 'Muhammad Rhafi Hairy Muslim',
        shortName: 'Rhafi',
        role: 'Ketua Departemen Multimedia',
        photo: photoPath('Muhammad Rhafi Hairy Muslim.webp'),
      },
      {
        fullName: 'Ahmad Adi Nugroho',
        shortName: 'Adi',
        role: 'Staff Multimedia',
        photo: photoPath('Ahmad Adi Nugroho.webp'),
      },
      {
        fullName: 'Ahmad Fajril Falah',
        shortName: 'Fajril',
        role: 'Staff Multimedia',
        photo: photoPath('Ahmad Fajril Falah.webp'),
      },
      {
        fullName: 'M. Radhit Ulumudin',
        shortName: 'Radhit',
        role: 'Staff Multimedia',
        photo: photoPath('M. Radhit Ulumudin.webp'),
      },
    ],
  },
];

export const totalOfficialMembers =
  executiveLeaders.length +
  divisions.reduce((sum, div) => sum + div.members.length, 0);
