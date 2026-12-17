import { contactDetails } from '../data/siteData'

export function Brand({ footer = false }) {
  return (
    <a
      className={`brand${footer ? ' brand--footer' : ''}`}
      href="#home"
      aria-label={`${contactDetails.company} — LEARN • INNOVATE • GROW`}
    >
      <img
        className="brand-logo"
        src={footer ? '/nivajra-logo.jpg' : '/nivajra-navbar-logo.png'}
        alt=""
        width={1600}
        height={footer ? 900 : 430}
      />
    </a>
  )
}
