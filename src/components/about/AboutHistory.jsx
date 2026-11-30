import churchInterior from '../../assets/images/about-church.jpg'
import { aboutHistory } from '../../data/aboutContent'

// Presents the parish history beside its church interior photograph.
function AboutHistory() {
  return (
    <div className="about-history">
      <div className="about-history__visual">
        <img
          src={churchInterior}
          width="900"
          height="900"
          loading="lazy"
          alt={aboutHistory.image_alt}
        />
      </div>
      <div className="about-history__text">
        <span className="eyebrow about-history__eyebrow">{aboutHistory.eyebrow}</span>
        <h1>{aboutHistory.heading}</h1>
        <p>{aboutHistory.intro}</p>
        {aboutHistory.sections.map((section, index) => (
          <div
            className={`about-history__section${index === 0 ? ' about-history__section--first' : ''}`}
            key={section.heading}
          >
            <h2>{section.heading}</h2>
            <p>{section.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AboutHistory
