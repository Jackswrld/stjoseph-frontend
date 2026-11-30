import { Mail } from 'lucide-react'
import { SocialIcon } from '../common/SocialIcons'
import { churchInfo } from '../../data/mockData'
import { socialBlockHead } from '../../data/contactContent'

// Displays the social destinations from parish data followed by the parish email card.
function SocialBlock() {
  return (
    <section className="social-block" aria-labelledby="contact-social-title">
      <header className="social-block__head">
        <span className="eyebrow">{socialBlockHead.eyebrow}</span>
        <h2 id="contact-social-title">{socialBlockHead.title}</h2>
        <p>{socialBlockHead.text}</p>
      </header>
      <div className="social-cards">
        {churchInfo.social_links.map((link, index) => (
          <a
            className={`social-card social-card--${link.key}${index === 0 ? ' social-card--wide' : ''}`}
            href={link.url}
            key={link.key}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${link.label} (opens in a new tab)`}
          >
            <span className="social-card__icon" aria-hidden="true">
              <SocialIcon platform={link.key} size={24} />
            </span>
            <span className="social-card__text">
              <small>{link.label}</small>
              <strong>{link.handle}</strong>
            </span>
          </a>
        ))}
        <div className="social-card social-card--email">
          <span className="social-card__icon" aria-hidden="true"><Mail size={24} /></span>
          <span className="social-card__text">
            <small>Email</small>
            <strong>{churchInfo.email}</strong>
          </span>
        </div>
      </div>
    </section>
  )
}

export default SocialBlock
