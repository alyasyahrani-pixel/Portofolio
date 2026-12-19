import { ArrowDown, Mail, Download } from 'lucide-react'
export default function Hero({ files }) {
  const photo = files.photo || '/images/profil.jpeg'
  const cv = files.cv || '/CV_ATS_Nur_Alya_Syahrani.docx'
  return (
    <section id="home" className="hero">
      <div className="wrap hero-grid">
        <div>
          <h1>Hi, I'm Nur Alya Syahrani.</h1>
          <p className="lead">Building ideas, exploring technology, and growing through every experience.</p>
          <p className="muted">Mahasiswa Teknik Informatika dengan pengalaman kerja di industri manufaktur dan ketertarikan pada web, software, machine learning, serta IoT.</p>
          <div className="btns">
            <a className="btn primary" href="#projects"><ArrowDown size={16} /> Explore My Work</a>
            <a className="btn ghost" href="#contact"><Mail size={16} /> Contact Me</a>
            <a
              className="btn ghost"
              href={cv}
              download={files.cv ? 'CV-Nur-Alya-Syahrani.pdf' : 'CV_ATS_Nur_Alya_Syahrani.docx'}
            >
              <Download size={16} /> Download CV
            </a>
          </div>
        </div>
        <figure className="badge" aria-label="Kartu identitas">
          <span className="slot" />
          <div className="badge-photo">
            <img src={photo} alt="Foto Nur Alya Syahrani" />
          </div>
          <figcaption>
            <strong>Nur Alya Syahrani</strong>
            <span>Teknik Informatika · Kelas Karyawan</span>
            <span>Production Operator, PT Toyo Denso Indonesia</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
