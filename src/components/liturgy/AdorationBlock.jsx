import { liturgy_adoration_rows } from '../../data/mockData'
import { liturgyBlocks } from '../../data/liturgyContent'
import MassTimesList from './MassTimesList'

// Presents the First Friday Eucharistic Adoration information and schedule.
function AdorationBlock() {
  const content = liturgyBlocks.adoration

  return (
    <div className="liturgy-block liturgy-block--alt" id="adoration">
      <header className="liturgy-block__head">
        <span className="eyebrow">{content.eyebrow}</span>
        <h2>{content.title}</h2>
        <p>{content.text}</p>
      </header>
      <MassTimesList rows={liturgy_adoration_rows} />
    </div>
  )
}

export default AdorationBlock
