import { NOT_CONFIRMED_TEXT } from '../../data/getInvolvedContent'
import DevPlaceholderBanner from './DevPlaceholderBanner'

// Renders the society directory as an accessible, horizontally scrollable table.
function SocietyTable({ societies }) {
  const unfinishedCount = societies.filter((society) => !society.meeting_time || !society.venue).length

  return (
    <>
      {import.meta.env.DEV && (
        <DevPlaceholderBanner count={unfinishedCount} total={societies.length} />
      )}
      <div
        className="society-table-wrap"
        tabIndex={0}
        role="region"
        aria-label="Societies and organisations (scrollable)"
      >
        <table className="society-table">
          <thead>
            <tr>
              <th scope="col">S/N</th>
              <th scope="col">Society / Organisation</th>
              <th scope="col">Day &amp; Time of Meeting</th>
              <th scope="col">Meeting Venue / Room</th>
            </tr>
          </thead>
          <tbody>
            {societies.map((society, index) => (
              <tr key={society.id}>
                <td className="society-table__number">{index + 1}</td>
                <td className="society-table__name">{society.name}</td>
                <td data-placeholder={!society.meeting_time ? 'true' : undefined}>
                  {society.meeting_time || NOT_CONFIRMED_TEXT}
                </td>
                <td data-placeholder={!society.venue ? 'true' : undefined}>
                  {society.venue || NOT_CONFIRMED_TEXT}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

export default SocietyTable
