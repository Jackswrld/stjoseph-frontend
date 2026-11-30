import Reveal from '../common/Reveal'
import SacramentIcon from './SacramentIcons'

// Displays one non-interactive sacrament card and its anchored section target.
function SacramentCard({ sacrament }) {
  return (
    <Reveal className="sacrament-grid__reveal">
      <article className="sacrament-card" id={sacrament.anchor}>
        <SacramentIcon name={sacrament.key} />
        <h2 className="sacrament-card__title">{sacrament.title}</h2>
        <p className="sacrament-card__text">{sacrament.text}</p>
      </article>
    </Reveal>
  )
}

export default SacramentCard
