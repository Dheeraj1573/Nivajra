export function Eyebrow({ children, dark = false }) {
  return <p className={`eyebrow${dark ? ' eyebrow--dark' : ''}`}><span />{children}</p>
}
