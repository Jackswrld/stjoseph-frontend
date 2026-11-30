// Lists the parish's past clergy when parish records are available.
function PastClergyPanel({ entries, isOpen }) {
  return (
    <div className="clergy-profile__past-panel" id="past-clergy-panel" hidden={!isOpen}>
      <ul>
        {entries.map((entry) => (
          <li key={entry.id}>
            <b>{entry.name}</b> — {entry.role}, {entry.years_of_service}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default PastClergyPanel
