import ContentBlock from '../common/ContentBlock'
import MassTimesList from '../liturgy/MassTimesList'
import { getInvolvedBlocks } from '../../data/getInvolvedContent'
import { harvest_rows } from '../../data/mockData'

// Presents the annual harvest information and its scheduled dates.
function HarvestBlock() {
  const content = getInvolvedBlocks.harvest

  return (
    <ContentBlock
      id="harvest"
      className="get-involved__block get-involved__block--harvest"
      variant="alt"
      eyebrow={content.eyebrow}
      title={content.title}
      text={content.text}
    >
      <MassTimesList rows={harvest_rows} />
    </ContentBlock>
  )
}

export default HarvestBlock
