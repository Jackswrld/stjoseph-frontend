import MassTimesList from '../liturgy/MassTimesList'

// Displays the weekly schedule for one parish community.
function ProgramCard({ eyebrow, title, rows, highlight = false }) {
  return (
    <article className={`program-card${highlight ? ' program-card--highlight' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h3>{title}</h3>
      <MassTimesList rows={rows} />
    </article>
  )
}

export default ProgramCard
