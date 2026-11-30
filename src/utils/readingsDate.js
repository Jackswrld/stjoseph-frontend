// Earliest and latest selectable readings dates, stored at local noon.
export const MIN = new Date(2016, 0, 1, 12)
export const MAX = new Date(2036, 11, 31, 12)

// Returns a copy of a date at local noon to avoid date shifts from time zones.
export function atNoon(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12)
}

// Clamps a local-noon date to the supported readings range.
export function clampDate(date) {
  const value = atNoon(date)
  if (value < MIN) return atNoon(MIN)
  if (value > MAX) return atNoon(MAX)
  return value
}

// Formats a local date as the Universalis YYYYMMDD path key.
export function toKey(date) {
  const value = atNoon(date)
  const month = String(value.getMonth() + 1).padStart(2, '0')
  const day = String(value.getDate()).padStart(2, '0')
  return `${value.getFullYear()}${month}${day}`
}

// Formats a local date for a date input as YYYY-MM-DD.
export function toIso(date) {
  const value = atNoon(date)
  const month = String(value.getMonth() + 1).padStart(2, '0')
  const day = String(value.getDate()).padStart(2, '0')
  return `${value.getFullYear()}-${month}-${day}`
}

// Parses a YYYY-MM-DD input into a local-noon Date.
export function fromIso(value) {
  const [year, month, day] = value.split('-').map(Number)
  return new Date(year, month - 1, day, 12)
}

// Adds local calendar days while keeping the result at noon.
export function addDays(date, amount) {
  const value = atNoon(date)
  value.setDate(value.getDate() + amount)
  return atNoon(value)
}

// Compares two dates by their local calendar day.
export function isSameDay(first, second) {
  return toKey(first) === toKey(second)
}

// Builds the daily Mass readings URL for the selected local date.
export function readingsUrl(date) {
  return `https://universalis.com/L/africa.nigeria/${toKey(date)}/mass.htm`
}
