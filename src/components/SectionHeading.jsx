import { Eyebrow } from './Eyebrow'

export function SectionHeading({ eyebrow, title, copy, light = false, centered = false }) {
  return (
    <div className={`section-heading${light ? ' section-heading--light' : ''}${centered ? ' section-heading--center' : ''}`}>
      <Eyebrow dark={light}>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {copy && <p className="section-lede">{copy}</p>}
    </div>
  )
}
