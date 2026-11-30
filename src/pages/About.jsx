import Reveal from '../components/common/Reveal'
import AboutHistory from '../components/about/AboutHistory'
import MissionVision from '../components/about/MissionVision'
import ClergyProfile from '../components/about/ClergyProfile'
import OfficialsProfile from '../components/about/OfficialsProfile'

// Renders the approved About page as history, mission and vision, and clergy blocks.
function About() {
  return (
    <section className="about">
      <div className="about__inner wrap">
        <Reveal>
          <AboutHistory />
        </Reveal>
        <Reveal>
          <MissionVision />
        </Reveal>
        <Reveal>
          <ClergyProfile />
        </Reveal>
        <Reveal>
          <OfficialsProfile />
        </Reveal>
      </div>
    </section>
  )
}

export default About
