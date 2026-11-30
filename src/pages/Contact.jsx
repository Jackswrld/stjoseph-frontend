import PageHeader from '../components/common/PageHeader'
import Reveal from '../components/common/Reveal'
import ContactInfoAndMap from '../components/contact/ContactInfoAndMap'
import SocialBlock from '../components/contact/SocialBlock'
import EnquiryForm from '../components/contact/EnquiryForm'
import { contactPageHeader } from '../data/contactContent'

// Presents the parish contact details, social cards, and static enquiry form.
function Contact() {
  return (
    <section className="page-section--soft contact-page">
      <div className="wrap">
        <Reveal><PageHeader {...contactPageHeader} /></Reveal>
        <Reveal><ContactInfoAndMap /></Reveal>
        <Reveal><SocialBlock /></Reveal>
        <Reveal><EnquiryForm /></Reveal>
      </div>
    </section>
  )
}

export default Contact
