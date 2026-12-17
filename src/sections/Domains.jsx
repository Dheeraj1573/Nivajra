import { ArrowIcon } from '../components/ArrowIcon'
import { SectionHeading } from '../components/SectionHeading'
import { domains } from '../data/siteData'

export function Domains() {
  return (
    <section className="section domains-section" id="domains">
      <div className="container">
        <SectionHeading
          eyebrow="Where will you begin?"
          title={<>Explore a world of <em>possibilities.</em></>}
          copy="Choose a direction, build strong foundations and put your learning into practice."
        />
        <div className="domain-grid">
          {domains.map((domain) => (
            <article className={`domain-card domain-card--${domain.id} reveal`} key={domain.id}>
              <img src={domain.image} alt="" loading="lazy" />
              <div className="domain-overlay" />
              <div className="domain-content">
                <span className="domain-number">{domain.number} / DOMAIN</span>
                <p className="domain-kicker">{domain.kicker}</p>
                <h3>{domain.name}</h3>
                <div className="domain-topics">{domain.topics.map((topic) => <span key={topic}>{topic}</span>)}</div>
                <a className="domain-link" href="#contact" aria-label={`Enquire about ${domain.name}`}>Explore this domain <ArrowIcon /></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
