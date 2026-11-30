// Renders a reusable centered page heading with its eyebrow, divider, and intro text.
function PageHeader({ eyebrow, title, text }) {
  return (
    <header className="page-header">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <div className="divider" aria-hidden="true" />
      {text ? <p>{text}</p> : null}
    </header>
  )
}

export default PageHeader
