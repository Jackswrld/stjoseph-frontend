import { useEffect, useState } from 'react'
import usePeople from '../../hooks/usePeople'
import { toPersonCard } from '../../utils/clergyMapper'
import ClergyCard from './ClergyCard'
import ClergySkeleton from './ClergySkeleton'

// Renders a shared API-backed people section with the existing clergy card states and layout.
function PeopleSection({ id, eyebrow, title, text, group, emptyText, errorText }) {
  const { people, status, retry } = usePeople({ group })
  const [showSlowMessage, setShowSlowMessage] = useState(false)

  useEffect(() => {
    if (status !== 'loading') return undefined

    const timeout = window.setTimeout(() => setShowSlowMessage(true), 6000)
    return () => window.clearTimeout(timeout)
  }, [status])

  // The official endpoint currently also returns society leaders; keep this block to officials only.
  const sectionPeople = group === 'official'
    ? people.filter((person) => person.category === 'official')
    : people
  const cards = sectionPeople.map(toPersonCard)

  function handleRetry() {
    setShowSlowMessage(false)
    retry()
  }

  return (
    <div className="clergy-profile" id={id}>
      <header className="clergy-profile__header">
        <span className="eyebrow">{eyebrow}</span>
        <h3>{title}</h3>
        <p>{text}</p>
      </header>

      {status === 'loading' ? (
        <>
          <div className="clergy-profile__grid" aria-busy="true" aria-label={group === 'pastoral' ? 'Loading clergy' : 'Loading church officials'}>
            {Array.from({ length: 4 }, (_, index) => <ClergySkeleton key={index} />)}
          </div>
          {showSlowMessage ? <p className="clergy-profile__message">Still loading. The server may be waking up.</p> : null}
        </>
      ) : null}

      {status === 'error' ? (
        <div className="clergy-profile__message" role="alert">
          <p>{errorText}</p>
          <button className="btn btn--outline" type="button" onClick={handleRetry}>Try again</button>
        </div>
      ) : null}

      {status === 'success' && cards.length === 0 ? (
        <p className="clergy-profile__message">{emptyText}</p>
      ) : null}

      {status === 'success' && cards.length > 0 ? (
        <div className="clergy-profile__grid">
          {cards.map((member) => <ClergyCard key={member.id} member={member} />)}
        </div>
      ) : null}
    </div>
  )
}

export default PeopleSection
