import { ArrowDown, Mail, Download, UserRound } from 'lucide-react'
export default function Hero({ files }) {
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
            {files.cv
              ? <a className="btn ghost" href={files.cv} download="CV-Nur-Alya-Syahrani.pdf"><Download size={16} /> Download CV</a>
              : <button className="btn ghost" disabled title="Upload CV lewat Edit Portfolio"><Download size={16} /> CV belum diunggah</button>}
          </div>
        </div>
        <figure className="badge" aria-label="Kartu identitas">
          <span className="slot" />
          <div className="badge-photo">
            {files.photo ? <img src={files.photo} alt="Foto Nur Alya Syahrani" /> : <div className="ph"><UserRound size={64} /><small>Upload foto lewat Edit Portfolio</small></div>}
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
