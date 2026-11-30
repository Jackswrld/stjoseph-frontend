import { Church } from 'lucide-react'
import { Link } from 'react-router-dom'
import formatTime from '../../utils/formatTime'

// Shows the Sunday Mass times as a linked or plain-text hero chip.
function MassChip({ times, href }) {
  const content = (
    <>
      <Church size={18} aria-hidden="true" />
      <span>Sunday Masses · {times.map(formatTime).join(' · ')}</span>
    </>
  )

  return href
    ? <Link className="mass-chip" to={href}>{content}</Link>
    : <div className="mass-chip">{content}</div>
}

export default MassChip
