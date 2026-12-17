import { ArrowIcon } from '../components/ArrowIcon'
import { SectionHeading } from '../components/SectionHeading'

export function Collaboration() {
  const models = [
    { letter: 'A', title: 'Campus internship', copy: 'Short-term or semester-based internships with student or institution-funded options, plus a project and assessment framework.' },
    { letter: 'B', title: 'Annual partnership', copy: 'An annual skill development calendar spanning technical domains, workshops and communication modules.' },
    { letter: 'C', title: 'Strategic MoU', copy: 'A long-term institutional association for multi-department engagement and faculty and student initiatives.' },
  ]

  return (
    <section className="collaboration-section section" id="collaboration">
      <div className="container">
        <div className="collaboration-top">
          <SectionHeading
            eyebrow="For colleges & institutions"
            title={<>Industry meets<br /><em>academic ambition.</em></>}
            copy="Build a learning partnership that fits your campus, your students and your academic calendar."
            light
          />
          <div className="collaboration-aside reveal">
            <span className="collaboration-aside-mark">N<span>×</span>I</span>
            <p>Thoughtful collaboration.<br />Practical student development.</p>
          </div>
        </div>
        <div className="collaboration-offers">
          {['Institutional MoU', 'Annual training calendar', 'Faculty engagement', 'Continuous internships', 'Technical events', 'Student skill development'].map((item, index) => (
            <div className="collaboration-offer reveal" key={item}><span>0{index + 1}</span>{item}</div>
          ))}
        </div>
        <p className="models-label">THREE WAYS TO WORK TOGETHER</p>
        <div className="model-grid">
          {models.map((model) => (
            <article className="model-card reveal" key={model.letter}>
              <span className="model-letter">{model.letter}</span>
              <h3>{model.title}</h3>
              <p>{model.copy}</p>
              <a href="#contact" aria-label={`Enquire about ${model.title}`}>Explore partnership <ArrowIcon /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
