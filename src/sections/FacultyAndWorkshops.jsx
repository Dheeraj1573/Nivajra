import { ArrowIcon } from '../components/ArrowIcon'
import { Eyebrow } from '../components/Eyebrow'
import { photos } from '../data/siteData'

export function FacultyAndWorkshops() {
  return (
    <>
      <section className="section faculty-section" id="faculty">
        <div className="container faculty-grid">
          <div className="faculty-copy reveal">
            <Eyebrow>For faculty</Eyebrow>
            <h2>Empower the people<br />who <em>inspire learning.</em></h2>
            <p>Faculty development that connects teaching practice with evolving technologies and industry expectations.</p>
            <div className="faculty-list">
              {['Technical upskilling & practical demonstrations', 'Curriculum-connected sessions', 'Foundation and advanced learning', 'Knowledge sharing & industry conversations'].map((item, index) => (
                <div key={item}><span>0{index + 1}</span><p>{item}</p><ArrowIcon diagonal /></div>
              ))}
            </div>
            <p className="faculty-note">Programmes can be tailored to faculty backgrounds, department priorities and available resources.</p>
            <a className="text-link" href="#contact">Plan faculty development <ArrowIcon /></a>
          </div>
          <div className="faculty-visual reveal">
            <img src={photos.faculty} alt="Faculty and learners collaborating in a development session" loading="lazy" />
            <div className="faculty-caption"><span>LEARNING TOGETHER</span><strong>Grow knowledge.<br />Share possibility.</strong></div>
          </div>
        </div>
      </section>
      <section className="workshop-section section" id="workshops">
        <div className="container workshop-grid">
          <div className="workshop-image reveal"><img src={photos.workshops} alt="A learner testing a technical prototype" loading="lazy" /><span>SHORT FORMAT.<br />REAL CURIOSITY.</span></div>
          <div className="workshop-copy reveal">
            <Eyebrow>Focused learning</Eyebrow>
            <h2>Make room for<br /><em>experimentation.</em></h2>
            <p>Short-format workshops create space to explore, ask questions and get hands-on with emerging ideas.</p>
            <div className="workshop-tags"><span>VLSI & Semiconductor</span><span>Programming</span><span>AI & Data</span><span>Electronics & Robotics</span></div>
            <div className="workshop-format"><span>01—05 DAYS</span><i /><span>INTERACTIVE SESSIONS</span><i /><span>GUIDED ACTIVITIES</span></div>
            <a className="text-link" href="#contact">Create a workshop <ArrowIcon /></a>
          </div>
        </div>
      </section>
    </>
  )
}
