import ContentBlock from '../common/ContentBlock'
import ProgramCard from './ProgramCard'
import { getInvolvedBlocks, programCards, programNote } from '../../data/getInvolvedContent'
import { children_mass_rows, liturgy_mass_rows, outstation } from '../../data/mockData'

// Presents parish, outstation, and children's Mass schedules with the approved note.
function ProgramBlock() {
  const content = getInvolvedBlocks.program
  const schedules = [
    liturgy_mass_rows.filter((row) => row.category === 'mass'),
    [...outstation.mass_rows, outstation.weekday_row],
    children_mass_rows,
  ]

  return (
    <ContentBlock
      id="program"
      className="get-involved__block get-involved__block--program"
      eyebrow={content.eyebrow}
      title={content.title}
      text={content.text}
    >
      <div className="get-involved__program-grid">
        {programCards.map((card, index) => (
          <ProgramCard key={card.key} {...card} rows={schedules[index]} />
        ))}
      </div>
      <p className="get-involved__program-note">{programNote}</p>
    </ContentBlock>
  )
}

export default ProgramBlock
