import { ArrowIcon } from '../components/ArrowIcon'
import { SectionHeading } from '../components/SectionHeading'
import { programmes } from '../data/siteData'

export function Programmes() {
  return (
    <section className="section programmes-section" id="programmes">
      <div className="container">
        <div className="programmes-heading reveal">
          <SectionHeading
            eyebrow="Learning, with purpose"
            title={<>Programmes built around<br />how people <em>actually learn.</em></>}
            copy="From focused technical training to faculty development, every experience is shaped around practical progress."
          />
          <a className="text-link" href="#domains">Explore learning domains <ArrowIcon /></a>
        </div>
        <div className="programme-grid">
          {programmes.map((item) => (
            <a className="programme-card reveal" href={item.href} key={item.number}>
              <div className="programme-image"><img src={item.image} alt={item.alt} loading="lazy" /><span className="programme-number">{item.number}</span></div>
              <div className="programme-card-copy">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="programme-link">Explore <ArrowIcon diagonal /></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
