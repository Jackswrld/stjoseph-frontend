import { Link } from 'react-router-dom'
import MassTimesList from '../liturgy/MassTimesList'
import { outstation } from '../../data/mockData'
import { joinMinistry } from '../../data/getInvolvedContent'
import { isPathVisible } from '../../data/navigation'

// Introduces the outstation and parish ministry invitation in paired panels.
// Brown-deep replaces the reference's 2.4:1 cream-on-tan text with about 6:1 contrast.
function OutstationSplit() {
  const showContact = isPathVisible('/contact')

  return (
    <div className="outstation-split">
      <div className="outstation-split__panel outstation-split__panel--tan">
        <span className="eyebrow">{outstation.eyebrow}</span>
        <h3>{outstation.name}</h3>
        <p>{outstation.text}</p>
        <MassTimesList rows={outstation.mass_rows} />
      </div>
      <div className="outstation-split__panel outstation-split__panel--cream">
        <span className="eyebrow">{joinMinistry.eyebrow}</span>
        <h3>{joinMinistry.title}</h3>
        <p>{joinMinistry.text}</p>
        {showContact ? (
          <Link className="btn btn--solid" to="/contact">{joinMinistry.button_label}</Link>
        ) : null}
      </div>
    </div>
  )
}

export default OutstationSplit
