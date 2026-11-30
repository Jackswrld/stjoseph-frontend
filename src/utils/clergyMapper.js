const ROLE_LABELS = {
  parish_priest: 'Parish Priest',
  assistant_priest: 'Associate Priest',
  catechist: 'Catechist',
}

// Provisional API mapping: badge takes priority, then role_type supplies a role label.
export function toPersonCard(person) {
  const eyebrow = person.badge || ROLE_LABELS[person.role_type] || ''
  const role = person.role || ''
  const description = role.toLocaleLowerCase() === eyebrow.toLocaleLowerCase() ? '' : role

  return {
    id: person.id,
    eyebrow,
    name: person.name,
    description,
    photo: person.photo,
    photo_alt: person.name,
  }
}

// Backwards-compatible alias for callers still using the clergy-specific name.
export const toClergyCard = toPersonCard
