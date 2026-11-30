import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { churchInfo } from '../../data/mockData'

// Shows the current parish contact values and an address-based Google Maps embed.
function ContactInfoAndMap() {
  const addressQuery = encodeURIComponent(churchInfo.address)
  const rows = [
    { label: 'Address', value: churchInfo.address, Icon: MapPin },
    ...(churchInfo.phone ? [{ label: 'Phone', value: churchInfo.phone, Icon: Phone, href: `tel:${churchInfo.phone.replace(/\s/g, '')}` }] : []),
    { label: 'Email', value: churchInfo.email, Icon: Mail, href: `mailto:${churchInfo.email}` },
    { label: 'Office Hours', value: churchInfo.office_hours, Icon: Clock },
  ]

  return (
    <div className="contact-grid">
      <ul className="contact-list">
        {rows.map(({ label, value, Icon, href }) => (
          <li className="contact-list__item" key={label}>
            <Icon className="contact-list__icon" size={20} aria-hidden="true" />
            <div className="contact-list__copy">
              <b>{label}</b>
              {href ? <a href={href}>{value}</a> : <span>{value}</span>}
            </div>
          </li>
        ))}
      </ul>
      <div className="contact-map">
        <div className="contact-map__frame">
          {/* Google Maps embed URLs are not an official API; confirm the exact pin with the parish. */}
          <iframe
            title="Map showing the location of St Joseph Catholic Church"
            src={`https://www.google.com/maps?q=${addressQuery}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <a
          className="contact-map__link"
          href={`https://www.google.com/maps/search/?api=1&query=${addressQuery}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open in Google Maps
        </a>
      </div>
    </div>
  )
}

export default ContactInfoAndMap
