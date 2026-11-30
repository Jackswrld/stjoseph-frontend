// Draws the decorative parish rosette behind the Home hero content.
function Rosette() {
  const spokes = Array.from({ length: 16 }, (_, index) => {
    const angle = (index / 16) * Math.PI * 2
    return {
      x1: 300 + 80 * Math.cos(angle),
      y1: 300 + 80 * Math.sin(angle),
      x2: 300 + 280 * Math.cos(angle),
      y2: 300 + 280 * Math.sin(angle),
    }
  })

  return (
    <svg className="rosette" viewBox="0 0 600 600" aria-hidden="true" focusable="false">
      <g className="rosette__circles">
        {[280, 230, 180, 130, 80].map((radius) => (
          <circle key={radius} cx="300" cy="300" r={radius} />
        ))}
      </g>
      <g className="rosette__spokes">
        {spokes.map((spoke, index) => <line key={index} {...spoke} />)}
      </g>
      <g className="rosette__cross">
        <line x1="300" y1="20" x2="300" y2="580" />
        <line x1="20" y1="300" x2="580" y2="300" />
        <line x1="88" y1="88" x2="512" y2="512" />
        <line x1="512" y1="88" x2="88" y2="512" />
      </g>
    </svg>
  )
}

export default Rosette
