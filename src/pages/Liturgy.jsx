import Reveal from '../components/common/Reveal'
import AdorationBlock from '../components/liturgy/AdorationBlock'
import HomiliesBlock from '../components/liturgy/HomiliesBlock'
import MassBlock from '../components/liturgy/MassBlock'
import PrayersBlock from '../components/liturgy/PrayersBlock'
import { churchInfo } from '../data/mockData'
import { liturgyIntro } from '../data/liturgyContent'

// Renders the static Liturgy page as Mass, adoration, prayers, and homilies blocks.
function Liturgy() {
  const youtube = churchInfo.social_links.find((link) => link.key === 'youtube')

  return (
    <section className="liturgy">
      <div className="wrap">
        <header className="liturgy__header section-head">
          <span className="eyebrow">{liturgyIntro.eyebrow}</span>
          <h1>{liturgyIntro.title}</h1>
          <div className="divider" aria-hidden="true" />
          <p>{liturgyIntro.text}</p>
        </header>

        <Reveal><MassBlock /></Reveal>
        <Reveal><AdorationBlock /></Reveal>
        <Reveal><PrayersBlock /></Reveal>
        <Reveal><HomiliesBlock youtube={youtube} /></Reveal>
      </div>
    </section>
  )
}

export default Liturgy
