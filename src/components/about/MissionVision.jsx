import { missionVision } from '../../data/aboutContent'

// Shows the parish mission and vision statements in paired cards.
function MissionVision() {
  return (
    <div className="mission-vision" id="mission-vision">
      {missionVision.map((item) => (
        <article className="mission-vision__card" key={item.key}>
          {item.key === 'mission' ? (
            <svg className="mission-vision__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M12 2 3 8l9 5 9-5-9-5Z" />
              <path d="M3 8v8l9 5 9-5V8" />
            </svg>
          ) : (
            <svg className="mission-vision__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <circle cx="12" cy="12" r="3.5" />
              <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z" />
            </svg>
          )}
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </article>
      ))}
    </div>
  )
}

export default MissionVision
