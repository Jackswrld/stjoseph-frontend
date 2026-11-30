import { Link } from 'react-router-dom'
import { home_hero, sunday_mass_times } from '../../data/mockData'
import { isPathVisible } from '../../data/navigation'
import HeroSlideshow from './HeroSlideshow'
import MassChip from './MassChip'
import Rosette from './Rosette'

// Composes the approved Home-only hero, its actions, and Sunday Mass chip.
function HomeHero() {
  const actions = [
    { label: 'Mass Times', path: '/liturgy#mass', className: 'btn btn--solid' },
    { label: 'Plan Your Visit', path: '/contact', className: 'btn btn--outline' },
  ].filter((action) => isPathVisible(action.path))
  const massHref = isPathVisible('/liturgy#mass') ? '/liturgy#mass' : null

  return (
    <section className="hero" aria-labelledby="home-title">
      <HeroSlideshow />
      <div className="hero__overlay" />
      <Rosette />
      <div className="hero__content">
        <span className="hero__eyebrow eyebrow">{home_hero.eyebrow}</span>
        <h1 id="home-title">
          {home_hero.title_lead}{' '}
          <span className="hero__accent">{home_hero.title_accent}</span>
          <br />
          {home_hero.title_tail}
        </h1>
        <p className="hero__location">
          {home_hero.location} — <strong>{home_hero.location_emphasis}</strong>
        </p>
        {actions.length > 0 && (
          <div className="hero__actions">
            {actions.map((action) => (
              <Link className={action.className} key={action.path} to={action.path}>
                {action.label}
              </Link>
            ))}
          </div>
        )}
      </div>
      <MassChip times={sunday_mass_times} href={massHref} />
    </section>
  )
}

export default HomeHero
