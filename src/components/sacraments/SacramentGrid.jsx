import { sacraments } from '../../data/sacramentsContent'
import SacramentCard from './SacramentCard'

// Arranges cards responsively; one narrow-screen column improves reading on phones compared with the prototype.
function SacramentGrid() {
  return (
    <div className="sacrament-grid">
      {sacraments.map((sacrament) => (
        <SacramentCard key={sacrament.key} sacrament={sacrament} />
      ))}
    </div>
  )
}

export default SacramentGrid
