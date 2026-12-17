import { ArrowIcon } from '../components/ArrowIcon'
import { Eyebrow } from '../components/Eyebrow'

export function Internships() {
  return (
    <section className="internship-section" id="internships">
      <div className="internship-photo" role="img" aria-label="A close-up view of modern electronic hardware" />
      <div className="internship-shade" />
      <div className="container internship-inner">
        <div className="internship-copy reveal">
          <Eyebrow dark>Learn by doing</Eyebrow>
          <h2>Go beyond theory.<br /><em>Build what you learn.</em></h2>
          <p>Domain-focused internships combine real-world use cases with guided project work, mentor interaction and meaningful feedback along the way.</p>
          <a className="button button--lime" href="#contact">Talk to our team <ArrowIcon /></a>
        </div>
        <div className="internship-details reveal">
          <span className="detail-label">A considered learning experience</span>
          <ul>
            <li><span>01</span>Structured learning milestones</li>
            <li><span>02</span>Guided projects & mentor interaction</li>
            <li><span>03</span>Periodic evaluation and feedback</li>
            <li><span>04</span>Certificate and programme report, subject to requirements</li>
          </ul>
          <div className="delivery-options"><span>DELIVERY</span><b>Online</b><i /> <b>On campus</b><i /> <b>Hybrid</b></div>
          <div className="delivery-options"><span>DURATION</span><b>45 days</b><i /> <b>4 months</b><i /> <b>Customised</b></div>
        </div>
      </div>
    </section>
  )
}
