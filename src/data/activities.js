/**
 * Data resmi kegiatan UKM PCC Polines.
 * Sumber: https://ukmpcc.org/
 */

export const activitiesBase = [
  {
    id: 'techcomfest',
    category: 'Kompetisi',
    title: 'Techcomfest',
    date: '20 Januari 2026',
    location: 'Politeknik Negeri Semarang',
    description:
      'Techcomfest adalah salah satu wujud misi dan peran aktif UKM Polytechnic Computer Club dalam mengikuti perkembangan teknologi dalam bidang IT.',
    image: '/assets/activities/TECHCOMFEST.webp',
    alt: 'Dokumentasi kegiatan Techcomfest UKM PCC Polines',
    featured: true,
  },
  {
    id: 'gtp',
    category: 'Edukasi',
    title: 'GTP (Goes To Public)',
    date: '11 Februari 2026',
    location: 'Masyarakat & Sekolah Mitra',
    description:
      'Goes To Public (GTP) adalah kegiatan yang diselenggarakan PCC untuk pengabdian di masyarakat melalui edukasi teknologi informasi.',
    image: '/assets/activities/GTP.webp',
    alt: 'Kegiatan pengabdian masyarakat Goes To Public UKM PCC',
    featured: true,
  },
  {
    id: 'pcc-class',
    category: 'Edukasi',
    title: 'PCC Class',
    date: '07 Maret 2026',
    location: 'Kampus Polines Semarang',
    description:
      'Salah satu program kerja UKM PCC yang bertujuan untuk berbagi ilmu pengetahuan tentang IT kepada mahasiswa Politeknik Negeri Semarang.',
    image: '/assets/activities/PCC_CLASS.webp',
    alt: 'Suasana kelas pelatihan teknologi PCC Class bersama mahasiswa',
    featured: true,
  },
  {
    id: 'regen',
    category: 'Internal',
    title: 'Regen (Regenerasi)',
    date: '12 April 2026',
    location: 'Politeknik Negeri Semarang',
    description:
      'Regenerasi (Regen) merupakan proses pemilihan umum yang dilakukan oleh seluruh anggota dan pengurus UKM PCC untuk memilih ketua umum berikutnya.',
    image: '/assets/activities/REGEN.webp',
    alt: 'Prosesi kegiatan Regenerasi anggota UKM PCC',
    featured: false,
  },
  {
    id: 'farewell',
    category: 'Internal',
    title: 'Farewell Party',
    date: '18 April 2026',
    location: 'Semarang',
    description:
      'Farewell Party adalah acara perpisahan pengurus UKM PCC Polines untuk mengapresiasi kinerja pengurus selama satu periode.',
    image: '/assets/activities/FAREWELL.webp',
    alt: 'Momen apresiasi pengurus pada acara Farewell Party UKM PCC',
    featured: false,
  },
  {
    id: 'sidum',
    category: 'Internal',
    title: 'Sidum (Sidang Umum)',
    date: '25 Juli 2026',
    location: 'Politeknik Negeri Semarang',
    description:
      'Sidang Umum (Sidum) adalah persidangan yang dilaksanakan oleh pengurus PCC baru dan lama guna membahas serta menetapkan aturan organisasi berdasarkan kesepakatan dan mufakat bersama.',
    image: '/assets/activities/SIDUM.webp',
    alt: 'Persidangan organisasi dalam Sidang Umum UKM PCC',
    featured: false,
  },
  {
    id: 'raker',
    category: 'Internal',
    title: 'Raker (Rapat Kerja)',
    date: '26 Juli 2026',
    location: 'Politeknik Negeri Semarang',
    description:
      'Rapat Kerja adalah salah satu proker PCC yang bertujuan untuk membahas dan merencanakan kegiatan UKM PCC selama satu periode kepengurusan.',
    image: '/assets/activities/RAKER.webp',
    alt: 'Diskusi perencanaan program kerja pada Rapat Kerja UKM PCC',
    featured: false,
  },
];

export const activities = activitiesBase.map((item) => ({
  ...item,
  thumb: item.image.replace('/assets/activities/', '/assets/activities/thumbs/'),
}));
