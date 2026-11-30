import Reveal from '../common/Reveal'
import { givingCategories } from '../../data/paymentContent'

// Shows the giving category names together in the design's single centered line.
function GivingCategories() {
  return (
    <Reveal>
      <div className="giving-categories">
        <span className="eyebrow">{givingCategories.eyebrow}</span>
        <p>{givingCategories.items.join(' · ')}</p>
      </div>
    </Reveal>
  )
}

export default GivingCategories
