import { liturgy_mass_rows } from '../../data/mockData'
import { liturgyBlocks } from '../../data/liturgyContent'
import DailyReadings from './DailyReadings'
import MassTimesList from './MassTimesList'

// Presents the Mass schedule beside the interactive daily readings panel.
function MassBlock() {
  const content = liturgyBlocks.mass

  return (
    <div className="liturgy-block liturgy-block--mass" id="mass">
      <header className="liturgy-block__head">
        <span className="eyebrow">{content.eyebrow}</span>
        <h2>{content.title}</h2>
        <p>{content.text}</p>
      </header>
      <div className="liturgy-block__mass-grid">
        <MassTimesList rows={liturgy_mass_rows} />
        <DailyReadings />
      </div>
    </div>
  )
}

export default MassBlock
