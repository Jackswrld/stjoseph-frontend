import { liturgyBlocks } from '../../data/liturgyContent'
import { SocialIcon } from '../common/SocialIcons'

// Links parishioners to the official YouTube channel and identifies its handle.
function HomiliesBlock({ youtube }) {
  const content = liturgyBlocks.homilies

  return (
    <div className="liturgy-block liturgy-block--alt liturgy-block--homilies" id="homilies">
      <header className="liturgy-block__head">
        <span className="eyebrow">{content.eyebrow}</span>
        <h2>{content.title}</h2>
        <p>{content.text}</p>
      </header>
      <a className="btn btn--solid" href={youtube.url} target="_blank" rel="noopener noreferrer">
        <SocialIcon platform="youtube" size={18} />
        Watch on YouTube
      </a>
      <p className="liturgy-block__channel">Channel: {youtube.handle}</p>
    </div>
  )
}

export default HomiliesBlock
