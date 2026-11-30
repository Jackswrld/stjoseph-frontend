import { liturgyBlocks, prayers } from '../../data/liturgyContent'

// Presents the traditional prayers in keyboard-accessible native accordions.
function PrayersBlock() {
  const content = liturgyBlocks.prayers

  return (
    <div className="liturgy-block" id="prayers">
      <header className="liturgy-block__head">
        <span className="eyebrow">{content.eyebrow}</span>
        <h2>{content.title}</h2>
        <p>{content.text}</p>
      </header>
      <div className="liturgy-block__accordion">
        {prayers.map((prayer) => (
          <details key={prayer.id}>
            <summary>{prayer.title}</summary>
            <div className="liturgy-block__prayer-text">{prayer.text}</div>
          </details>
        ))}
      </div>
    </div>
  )
}

export default PrayersBlock
