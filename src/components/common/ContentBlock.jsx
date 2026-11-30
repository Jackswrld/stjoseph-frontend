// Provides the shared Liturgy-style heading and alt surface for a content block.
function ContentBlock({ id, eyebrow, title, text, className = '', variant, children }) {
  const classes = [
    'liturgy-block',
    variant === 'alt' ? 'liturgy-block--alt' : '',
    className,
  ].filter(Boolean).join(' ')

  return (
    <section className={classes} id={id}>
      <header className="liturgy-block__head">
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {text ? <p>{text}</p> : null}
      </header>
      {children}
    </section>
  )
}

export default ContentBlock
