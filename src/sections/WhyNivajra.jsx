import { ArrowIcon } from '../components/ArrowIcon'
import { Eyebrow } from '../components/Eyebrow'

export function WhyNivajra() {
  const reasons = [
    'Industry-oriented, practical learning',
    'Guided projects and hands-on training',
    'Multiple technology domains',
    'Faculty and student development',
    'Communication and career preparation',
    'Flexible delivery and institutional collaboration',
  ]

  return (
    <section className="section why-section">
      <div className="container why-grid">
        <div className="why-heading reveal">
          <Eyebrow>Why NIVAJRA TECHNOLOGIES PVT. LTD.</Eyebrow>
          <h2>Learning designed<br />for <em>what comes next.</em></h2>
        </div>
        <div className="why-list reveal">
          {reasons.map((reason, index) => (
            <div key={reason}><span>0{index + 1}</span><p>{reason}</p><ArrowIcon diagonal /></div>
          ))}
        </div>
      </div>
    </section>
  )
}
