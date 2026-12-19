// Data awal. Semua bisa diubah lewat tombol "Edit Portfolio" di website.
export const defaultData = {
  about: [
    'Saya menjalani dua dunia sekaligus: bekerja di lingkungan industri dan kuliah Teknik Informatika di kelas karyawan.',
    'Sekitar dua tahun sebagai Operator Produksi di PT Toyo Denso Indonesia mengajarkan saya disiplin, tanggung jawab, ketelitian, dan cara membagi waktu antara pekerjaan dan kuliah.',
    'Di kelas, saya belajar bagaimana teknologi bisa dipakai untuk menyelesaikan masalah sehari-hari, mulai dari web, software, machine learning, sampai IoT. Saya masih belajar, dan itu bagian yang paling saya nikmati.'
  ].join('\n\n'),
  experience: [
    { id: 'e1', title: 'Production Operator', org: 'PT Toyo Denso Indonesia', period: 'Sekitar 2 tahun',
      desc: 'Bekerja di lini produksi dengan mengikuti prosedur kerja, menjaga ketelitian, dan memenuhi tanggung jawab harian. Pengalaman ini sekaligus melatih manajemen waktu karena dijalani bersamaan dengan kuliah.' }
  ],
  education: [
    { id: 'd1', title: 'S1 Teknik Informatika (Kelas Karyawan)', org: 'Universitas Paramadina', period: 'Sedang berjalan',
      desc: 'Fokus pada pengembangan web dan software, dengan ketertarikan pada machine learning dan IoT.' }
  ],
  projects: [
    { id: 'p1', title: 'Mental Health Counseling Information System', category: 'Web App', status: 'Dikembangkan',
      desc: 'Sistem informasi konseling kesehatan mental karyawan berbasis web.',
      tech: 'PHP, Laravel, MySQL, Bootstrap, Python, Machine Learning', demo: '', github: '' },
    { id: 'p2', title: 'IoT Home Security Monitoring System', category: 'IoT', status: 'Konsep',
      desc: 'Konsep sistem pemantauan keamanan rumah berbasis IoT.',
      tech: 'ESP32-CAM, PIR Sensor, Servo, PHP, MySQL', demo: '', github: '' },
    { id: 'p3', title: 'Smart Business Management System', category: 'Web App', status: 'Konsep',
      desc: 'Konsep sistem manajemen bisnis berbasis web untuk mendukung pengelolaan usaha lokal.',
      tech: 'Web, Database', demo: '', github: '' },
    { id: 'p4', title: 'Web Development Projects', category: 'Web', status: 'Dikembangkan',
      desc: 'Kumpulan project latihan dan pengembangan website. Ganti dengan project pilihan kamu.',
      tech: 'HTML, CSS, JavaScript, React', demo: '', github: '' }
  ],
  contact: { email: '', linkedin: '', github: '', instagram: '' }
}
export const technicalSkills = ['HTML & CSS', 'JavaScript', 'React', 'PHP', 'Python', 'MySQL', 'Laravel', 'Git & GitHub', 'Machine Learning (fundamental)', 'IoT (fundamental)']
export const softSkills = ['Time Management', 'Teamwork', 'Adaptability', 'Problem Solving', 'Communication', 'Attention to Detail']
export const values = [
  ['Continuous Learning', 'Setiap hari ada hal baru yang bisa dipelajari, di kelas maupun di lantai produksi.'],
  ['Responsibility', 'Pekerjaan yang dipercayakan harus selesai dengan baik dan tepat waktu.'],
  ['Growth Mindset', 'Kemampuan bisa dilatih. Kesalahan adalah bahan belajar.'],
  ['Discipline', 'Konsisten menjalani rutinitas, bahkan saat sedang lelah.'],
  ['Curiosity', 'Selalu bertanya bagaimana sesuatu bekerja, lalu mencoba membuatnya sendiri.']
]
