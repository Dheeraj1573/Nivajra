import { ArrowIcon } from '../components/ArrowIcon'
import { Eyebrow } from '../components/Eyebrow'
import { photos } from '../data/siteData'

export function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-grid">
        <div className="about-visual reveal">
          <img src={photos.about} alt="Students sharing ideas and learning together" loading="lazy" />
          <div className="about-image-note"><span className="note-symbol">N.</span><span>Curiosity into<br />capability.</span></div>
          <span className="image-coordinate">LEARN · INNOVATE · GROW</span>
        </div>
        <div className="about-copy reveal">
          <Eyebrow>About NIVAJRA TECHNOLOGIES PVT. LTD.</Eyebrow>
          <h2>Knowledge that moves<br />beyond the classroom.</h2>
          <p className="about-lede"><strong>NIVAJRA TECHNOLOGIES PVT. LTD.</strong> works with educational institutions to connect academic learning with practical, industry-oriented skill development.</p>
          <p>We bring technical training, internships and professional development together—delivered online, on campus or through a customised institutional programme.</p>
          <div className="about-values">
            <div>
              <span className="value-index">01 / VISION</span>
              <p>Help students turn academic knowledge into practical capability, innovation and career confidence.</p>
            </div>
            <div>
              <span className="value-index">02 / MISSION</span>
              <p>Deliver hands-on learning across emerging technologies, supported by expert guidance and lasting partnerships.</p>
            </div>
          </div>
          <a className="text-link" href="#collaboration">Discover our approach <ArrowIcon /></a>
        </div>
      </div>
    </section>
  )
}
