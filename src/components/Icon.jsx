export default function Icon({ viewBox, path }) {
  return (
    <span className="key">
      <svg viewBox={viewBox} aria-hidden="true"><path d={path} /></svg>
    </span>
  )
}
