import ContentBlock from '../common/ContentBlock'
import SocietyTable from './SocietyTable'
import { getInvolvedBlocks } from '../../data/getInvolvedContent'
import { societies } from '../../data/mockData'

// Introduces the parish societies and displays their meeting information.
function SocietiesBlock() {
  const content = getInvolvedBlocks.societies

  return (
    <ContentBlock
      id="societies"
      className="get-involved__block get-involved__block--societies"
      eyebrow={content.eyebrow}
      title={content.title}
      text={content.text}
    >
      <SocietyTable societies={societies} />
    </ContentBlock>
  )
}

export default SocietiesBlock
