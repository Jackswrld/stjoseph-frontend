import { useState } from 'react'
import { CalendarDays } from 'lucide-react'
import { READINGS_EMBED_ENABLED, readingsCredit } from '../../data/liturgyContent'
import {
  addDays,
  atNoon,
  clampDate,
  fromIso,
  isSameDay,
  MAX,
  MIN,
  readingsUrl,
  toIso,
} from '../../utils/readingsDate'

// Shows daily Mass readings with a date picker, date navigation, and Universalis attribution.
function DailyReadings() {
  const [date, setDate] = useState(() => clampDate(atNoon(new Date())))
  const today = clampDate(atNoon(new Date()))
  const longDate = date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
  const dateUrl = readingsUrl(date)

  function changeDate(value) {
    if (!value) return
    const selected = fromIso(value)
    if (Number.isNaN(selected.getTime()) || toIso(selected) !== value) return
    if (selected < MIN || selected > MAX) return
    setDate(selected)
  }

  return (
    <div className="daily-readings">
      <div className="daily-readings__date" aria-live="polite">
        <CalendarDays size={16} aria-hidden="true" />
        <span>
          {'Mass readings · '}{longDate}{isSameDay(date, today) ? ' · Today' : ''}
        </span>
      </div>
      <div className="daily-readings__body">
        <div className="daily-readings__controls">
          <button type="button" aria-label="Previous day" disabled={isSameDay(date, MIN)} onClick={() => setDate(clampDate(addDays(date, -1)))}>
            ‹ Previous
          </button>
          <button type="button" aria-label="Next day" disabled={isSameDay(date, MAX)} onClick={() => setDate(clampDate(addDays(date, 1)))}>
            Next ›
          </button>
          <button type="button" aria-label="Today" onClick={() => setDate(today)}>
            Today
          </button>
          <input
            type="date"
            min={toIso(MIN)}
            max={toIso(MAX)}
            value={toIso(date)}
            aria-label="Choose a date"
            onChange={(event) => changeDate(event.target.value)}
          />
        </div>

        {READINGS_EMBED_ENABLED ? (
          <div className="daily-readings__frame">
            {/* Crop and position the Universalis page to align its readings panel; a licensing check is pending. */}
            <iframe src={dateUrl} title={`Mass readings for ${longDate}`} loading="lazy" />
          </div>
        ) : null}

        <p className="daily-readings__credit">
          {readingsCredit.before}
          <a href={readingsCredit.universalis_url} target="_blank" rel="noopener">{readingsCredit.universalis_label}</a>
          {readingsCredit.middle}
          <a href={dateUrl} target="_blank" rel="noopener">{readingsCredit.open_label}</a>.
        </p>

        <div className="daily-readings__calendar">
          <span>See the whole year, with Nigeria’s feasts and seasons:</span>
          <a className="btn btn--outline" href="https://universalis.com/africa.nigeria/calendar.htm" target="_blank" rel="noopener">
            Open the Nigeria Liturgical Calendar ↗
          </a>
        </div>
      </div>
    </div>
  )
}

export default DailyReadings
