import { useRef, useState } from 'react'
import { Mail, MessageCircle } from 'lucide-react'
import { churchInfo } from '../../data/mockData'
import { enquiryFields, enquiryFormHead, enquiryNotes, enquiryPurposes } from '../../data/contactContent'

// Builds email or WhatsApp drafts locally; the page does not submit or store form data.
function EnquiryForm() {
  const [values, setValues] = useState({ name: '', contact: '', purpose: enquiryPurposes[0], message: '' })
  const [showValidationError, setShowValidationError] = useState(false)
  const nameRef = useRef(null)
  const contactRef = useRef(null)
  const hasWhatsApp = Boolean(churchInfo.whatsapp_number)
  const nameMissing = !values.name.trim()
  const contactMissing = !values.contact.trim()

  function updateField(field, value) {
    const next = { ...values, [field]: value }
    setValues(next)
    if (next.name.trim() && next.contact.trim()) setShowValidationError(false)
  }

  function validate() {
    const missingName = !values.name.trim()
    const missingContact = !values.contact.trim()
    if (missingName || missingContact) {
      setShowValidationError(true)
      if (missingName) nameRef.current?.focus()
      else contactRef.current?.focus()
      return false
    }
    setShowValidationError(false)
    return true
  }

  function buildMessage() {
    return 'New message from the parish website\n\nName: ' + (values.name || '(not given)') + '\nContact: ' +
      (values.contact || '(not given)') + '\nPurpose: ' + values.purpose + '\n\nMessage:\n' +
      (values.message || '(no additional details)')
  }

  function sendEmail() {
    if (!validate()) return
    window.location.href = 'mailto:' + churchInfo.email + '?subject=' +
      encodeURIComponent('Parish Website: ' + values.purpose) + '&body=' + encodeURIComponent(buildMessage())
  }

  function sendWhatsApp() {
    if (!validate()) return
    window.open('https://wa.me/' + churchInfo.whatsapp_number + '?text=' + encodeURIComponent(buildMessage()), '_blank', 'noopener')
  }

  return (
    <section className="contact-form-block" aria-labelledby="contact-form-title">
      <header className="contact-form-block__head">
        <span className="eyebrow">{enquiryFormHead.eyebrow}</span>
        <h2 id="contact-form-title">{enquiryFormHead.title}</h2>
        <p>{hasWhatsApp ? enquiryFormHead.text : enquiryFormHead.text_email_only}</p>
      </header>
      <form className="contact-form" noValidate onSubmit={(event) => event.preventDefault()}>
        <div className="contact-form__row">
          <div className="contact-form__field">
            <label htmlFor="contact-name">{enquiryFields.name.label}</label>
            <input
              ref={nameRef}
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder={enquiryFields.name.placeholder}
              value={values.name}
              onChange={(event) => updateField('name', event.target.value)}
              aria-required="true"
              aria-invalid={showValidationError && nameMissing ? 'true' : undefined}
            />
          </div>
          <div className="contact-form__field">
            <label htmlFor="contact-reach">{enquiryFields.contact.label}</label>
            <input
              ref={contactRef}
              id="contact-reach"
              name="contact"
              type="text"
              autoComplete="off"
              placeholder={enquiryFields.contact.placeholder}
              value={values.contact}
              onChange={(event) => updateField('contact', event.target.value)}
              aria-required="true"
              aria-invalid={showValidationError && contactMissing ? 'true' : undefined}
            />
          </div>
        </div>
        <div className="contact-form__field">
          <label htmlFor="contact-purpose">{enquiryFields.purpose.label}</label>
          <select id="contact-purpose" name="purpose" value={values.purpose} onChange={(event) => updateField('purpose', event.target.value)}>
            {enquiryPurposes.map((purpose) => <option key={purpose} value={purpose}>{purpose}</option>)}
          </select>
        </div>
        <div className="contact-form__field">
          <label htmlFor="contact-message">{enquiryFields.message.label}</label>
          {/* The limit keeps the mailto: link short enough for mail apps. */}
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            maxLength={1200}
            placeholder={enquiryFields.message.placeholder}
            value={values.message}
            onChange={(event) => updateField('message', event.target.value)}
          />
        </div>
        <div className="contact-form__actions">
          <button className="btn btn--solid" type="button" onClick={sendEmail}>
            <Mail size={16} aria-hidden="true" /> Send via Email
          </button>
          {hasWhatsApp ? (
            <button className="btn btn--outline" type="button" onClick={sendWhatsApp}>
              <MessageCircle size={16} aria-hidden="true" /> Send via WhatsApp
            </button>
          ) : null}
        </div>
        {showValidationError ? <p className="contact-form__error" role="alert">Please fill in your name and a way to reach you before sending.</p> : null}
        <p className="contact-form__note">{hasWhatsApp ? enquiryNotes.note : enquiryNotes.note_email_only}</p>
      </form>
    </section>
  )
}

export default EnquiryForm
