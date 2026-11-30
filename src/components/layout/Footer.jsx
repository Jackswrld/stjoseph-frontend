import { churchInfo } from '../../data/mockData'
import SocialLinks from '../common/SocialIcons'
import parishLogo from '../../assets/images/logo-parish.jpg'

// Displays the parish identity, approved social links, and copyright details.
function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__inner wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <img src={parishLogo} width="42" height="42" alt="St Joseph Catholic Church logo" />
            <span className="footer__brand-copy">
              <span className="footer__name">{churchInfo.name}</span>
              <span className="footer__tagline">{churchInfo.footer_tagline}</span>
            </span>
          </div>
          <SocialLinks variant="footer" links={churchInfo.social_links} />
        </div>
        <div className="footer__bottom">
          <p>© {year} {churchInfo.name}, Gowon Estate. All Rights Reserved.</p>
          <p>A Parish of the Society of African Missions — Lagos Archdiocese</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
