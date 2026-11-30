import SacramentIcon from './SacramentIcons'

// Displays one non-interactive sacrament card with its existing anchor and static content.
function SacramentCard({ sacrament }) {
  return (
    <article className="sacrament-card" id={sacrament.anchor}>
      <div className="sacrament-card__icon-wrap">
        <SacramentIcon name={sacrament.key} />
      </div>
      <div className="sacrament-card__content">
        <h2 className="sacrament-card__title">{sacrament.title}</h2>
        <p className="sacrament-card__text">{sacrament.text}</p>
      </div>
    </article>
  )
}

export default SacramentCard
