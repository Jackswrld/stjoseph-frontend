import { sacraments } from '../../data/sacramentsContent'
import { joinMinistry } from '../../data/getInvolvedContent'
import { isPathVisible } from '../../data/navigation'
import { Link } from 'react-router-dom'
import Reveal from '../common/Reveal'
import SacramentCard from './SacramentCard'

// Arranges the seven sacrament anchors and conditionally shows the parish-office next step.
function SacramentGrid() {
  return (
    <>
      <ul className="sacrament-grid" role="list">
        {sacraments.map((sacrament) => (
          <li className="sacrament-grid__item" key={sacrament.key}>
            <Reveal className="sacrament-grid__reveal">
              <SacramentCard sacrament={sacrament} />
            </Reveal>
          </li>
        ))}
      </ul>
      {isPathVisible('/contact') ? (
        // Next step for visitors: registration is arranged with the parish office.
        <Reveal>
          <div className="sacrament-grid__next-step">
            <Link className="btn btn--solid" to="/contact">{joinMinistry.button_label}</Link>
          </div>
        </Reveal>
      ) : null}
    </>
  )
}

export default SacramentGrid
