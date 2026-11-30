import PeopleSection from './PeopleSection'
import { churchOfficials } from '../../data/aboutContent'

// Configures the shared people section with the parish officials copy and API group.
function OfficialsProfile() {
  return <PeopleSection {...churchOfficials} id="officials" group="official" />
}

export default OfficialsProfile
