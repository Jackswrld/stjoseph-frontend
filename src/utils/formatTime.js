// Formats a 24-hour time string as a compact 12-hour time with lowercase meridiem.
export function formatTime(time) {
  if (!time) return ''
  const [hourText, minute] = time.split(':')
  const hour = Number(hourText)
  const displayHour = hour % 12 || 12
  const meridiem = hour >= 12 ? 'pm' : 'am'
  return `${displayHour}:${minute}${meridiem}`
}

export default formatTime
