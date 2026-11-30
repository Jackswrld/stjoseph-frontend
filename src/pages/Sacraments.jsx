import Reveal from '../components/common/Reveal'
import PageHeader from '../components/common/PageHeader'
import SacramentGrid from '../components/sacraments/SacramentGrid'
import { sacramentsIntro } from '../data/sacramentsContent'

// Renders the soft-background Sacraments page with its intro and seven cards.
function Sacraments() {
  return (
    <section className="page-section--soft sacraments-page">
      <div className="wrap">
        <Reveal>
          <PageHeader {...sacramentsIntro} />
        </Reveal>
        <SacramentGrid />
      </div>
    </section>
  )
}

export default Sacraments
