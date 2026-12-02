import { useLocation } from 'react-router-dom'
import SacramentIcon from './SacramentIcons'

// Displays one non-interactive sacrament card with its existing anchor and static content.
function SacramentCard({ sacrament }) {
  const location = useLocation()
  const isTarget = location.hash === `#${sacrament.anchor}`

  return (
    <article className={`sacraments-card${isTarget ? ' sacraments-card--target' : ''}`} id={sacrament.anchor}>
      <div className="sacraments-card__icon-wrap">
        <SacramentIcon name={sacrament.key} />
      </div>
      <div className="sacraments-card__content">
        <h2 className="sacraments-card__title">{sacrament.title}</h2>
        <p className="sacraments-card__text">{sacrament.text}</p>
      </div>
    </article>
  )
}

export default SacramentCard
