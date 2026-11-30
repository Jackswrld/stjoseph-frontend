import PeopleSection from './PeopleSection'

// Configures the shared people section with the parish clergy copy and API group.
function ClergyProfile() {
  return (
    <PeopleSection
      id="clergy"
      eyebrow="Shepherds of the Flock"
      title="Clergy Profile"
      text="The Church leadership and parish clergy who guide and serve St Joseph's, Gowon Estate."
      group="pastoral"
      emptyText="No clergy to display yet."
      errorText="We couldn't load the clergy right now."
    />
  )
}

export default ClergyProfile
