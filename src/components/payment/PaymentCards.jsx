import BankDetails from './BankDetails'
import { bankCard, cashCard } from '../../data/paymentContent'

// Displays the Bank Transfer and Cash Offering cards for the Payment page.
function PaymentCards() {
  return (
    <div className="payment-grid">
      <article id="bank" className="payment-card">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M4 4h16v16H4z" />
          <path d="M4 9h16M9 4v16" />
        </svg>
        <h2>{bankCard.title}</h2>
        <BankDetails rows={bankCard.rows} />
      </article>

      <article id="cash" className="payment-card">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M9 12l2 2 4-4" />
        </svg>
        <h2>{cashCard.title}</h2>
        <p>{cashCard.text}</p>
      </article>
    </div>
  )
}

export default PaymentCards
