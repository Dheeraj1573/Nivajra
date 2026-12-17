import { SectionHeading } from '../components/SectionHeading'
import { journey } from '../data/siteData'

export function StudentJourney() {
  return (
    <section className="section journey-section" id="student-journey">
      <div className="container">
        <SectionHeading
          eyebrow="The learning journey"
          title={<>A clear path from curiosity<br />to <em>career readiness.</em></>}
          copy="A flexible progression that helps students build confidence one step at a time."
        />
        <div className="journey-track">
          {journey.map(([number, title, description]) => (
            <article className="journey-step reveal" key={number}>
              <div className="journey-marker"><span>{number}</span><i /></div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <div className="journey-footnote"><span>THE NIVAJRA APPROACH</span><p>Learn with purpose. Practise with guidance. Grow at your pace.</p></div>
      </div>
    </section>
  )
}
