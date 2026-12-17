import { ArrowIcon } from '../components/ArrowIcon'
import { Eyebrow } from '../components/Eyebrow'
import { photos } from '../data/siteData'

export function Hero({ onOpenEnquiry }) {
  return (
    <section className="hero-section" id="home">
      <div className="hero-image" style={{ backgroundImage: `url("${photos.hero}")` }} role="img" aria-label="Learner working on a hands-on technology project" />
      <div className="hero-shade" />
      <div className="hero-grid container">
        <div className="hero-copy">
          <Eyebrow dark>Technology education, made practical</Eyebrow>
          <h1>Shape your future<br />through <span>technology.</span></h1>
          <p>Learn emerging technologies, build practical expertise and develop the skills to move forward with confidence.</p>
          <div className="hero-actions">
            <a className="button button--lime" href="#programmes">Explore programmes <ArrowIcon /></a>
            <button type="button" className="button button--outline" onClick={onOpenEnquiry}>Enquire now <ArrowIcon diagonal /></button>
          </div>
          <div className="hero-note"><span className="hero-note-line" />Learning for students, graduates & educators</div>
        </div>
        <div className="hero-side-note" aria-hidden="true"><span>LEARN</span><i /> <span>INNOVATE</span><i /> <span>GROW</span></div>
        <a className="scroll-cue" href="#about"><span className="scroll-cue-icon" />Scroll to explore</a>
        <div className="hero-index"><span>01</span><span className="hero-index-line" /><span>05</span></div>
      </div>
    </section>
  )
}
