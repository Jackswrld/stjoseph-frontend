import GivingCategories from '../components/payment/GivingCategories'
import PaymentCards from '../components/payment/PaymentCards'
import PageHeader from '../components/common/PageHeader'
import Reveal from '../components/common/Reveal'
import { paymentIntro } from '../data/paymentContent'

// Renders the static parish payment information and giving categories.
function Payment() {
  return (
    <section className="page-section--soft payment-page">
      <div className="wrap">
        <Reveal><PageHeader {...paymentIntro} /></Reveal>
        <PaymentCards />
        <GivingCategories />
      </div>
    </section>
  )
}

export default Payment
