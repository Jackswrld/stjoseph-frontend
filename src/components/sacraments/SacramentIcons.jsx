const iconElements = {
  baptism: <path d="M12 2s6 7.5 6 12a6 6 0 0 1-12 0c0-4.5 6-12 6-12Z" />,
  eucharist: <>
    <path d="M7 3h10l-1 8a4 4 0 0 1-8 0L7 3Z" />
    <path d="M12 15v6M8 21h8" />
  </>,
  confirmation: <>
    <path d="M12 2c1 3-2 4-2 7a2 2 0 0 0 4 0c0-3-3-4-2-7Z" />
    <path d="M6 21c0-4 3-6 6-6s6 2 6 6" />
  </>,
  reconciliation: <path d="M4 4h16v12H8l-4 4V4Z" />,
  anointing: <>
    <path d="M12 21s7-6.5 7-11.5A7 7 0 0 0 5 9.5C5 14.5 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.2" />
  </>,
  'holy-orders': <path d="M4 21V9l8-6 8 6v12M4 21h16M9 21v-6h6v6" />,
  matrimony: <>
    <circle cx="9" cy="12" r="5" />
    <circle cx="15" cy="12" r="5" />
  </>,
}

// Renders the approved decorative icon associated with a sacrament card.
export function SacramentIcon({ name }) {
  const icon = iconElements[name]
  if (!icon) return null

  return (
    <svg
      className="sacraments-card__icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      focusable="false"
    >
      {icon}
    </svg>
  )
}

export default SacramentIcon
