import { ArrowIcon } from '../components/ArrowIcon'
import { Eyebrow } from '../components/Eyebrow'

export function CareerDevelopment() {
  return (
    <section className="career-section" id="career-skills">
      <div className="container career-grid">
        <div className="career-heading reveal">
          <Eyebrow dark>Beyond technical skills</Eyebrow>
          <h2>Bring your ideas<br />to the <em>world.</em></h2>
          <p>Technical knowledge is powerful. Communication and professional confidence help you put it to work.</p>
          <a className="button button--lime" href="#contact">Build your skills <ArrowIcon /></a>
        </div>
        <div className="career-content reveal">
          <div className="career-skills">
            {['Spoken English', 'Public speaking', 'Group discussion', 'Interview preparation', 'Workplace communication', 'Career branding', 'Resume preparation', 'LinkedIn profile development'].map((skill, index) => (
              <div className="career-skill" key={skill}><span>0{index + 1}</span><strong>{skill}</strong><ArrowIcon diagonal /></div>
            ))}
          </div>
          <div className="career-readiness">
            <span className="career-readiness-label">CAREER READINESS</span>
            <div className="readiness-list">
              <span>Aptitude & logical reasoning</span><span>Technical assessments</span><span>Mock interviews & group discussions</span><span>Presentation practice</span><span>Career pathway guidance</span>
            </div>
            <p>Preparation and guidance—without employment or placement promises.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
