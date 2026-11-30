// Renders schedule display rows without depending on their data source.
function MassTimesList({ rows }) {
  return (
    <ul className="mass-times-list">
      {rows.map((row) => (
        <li key={row.id}>
          <span>{row.label}</span>
          <b data-placeholder={row.value === 'To be announced' ? 'true' : undefined}>
            {row.value}
          </b>
        </li>
      ))}
    </ul>
  )
}

export default MassTimesList
