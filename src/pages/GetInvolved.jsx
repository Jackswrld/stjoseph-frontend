import Reveal from '../components/common/Reveal'
import PageHeader from '../components/common/PageHeader'
import EventsBlock from '../components/getInvolved/EventsBlock'
import HarvestBlock from '../components/getInvolved/HarvestBlock'
import OutstationSplit from '../components/getInvolved/OutstationSplit'
import ProgramBlock from '../components/getInvolved/ProgramBlock'
import SocietiesBlock from '../components/getInvolved/SocietiesBlock'
import { getInvolvedIntro } from '../data/getInvolvedContent'

// Renders the Get Involved page's static parish information and live Events block.
function GetInvolved() {
  return (
    <section className="page-section--soft get-involved-page">
      <div className="wrap">
        <Reveal><PageHeader {...getInvolvedIntro} /></Reveal>
        <Reveal><OutstationSplit /></Reveal>
        <Reveal><SocietiesBlock /></Reveal>
        <Reveal><HarvestBlock /></Reveal>
        <Reveal><ProgramBlock /></Reveal>
        <Reveal><EventsBlock /></Reveal>
      </div>
    </section>
  )
}

export default GetInvolved
