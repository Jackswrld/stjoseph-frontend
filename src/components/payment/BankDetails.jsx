import { NOT_CONFIRMED_TEXT } from '../../data/getInvolvedContent'
import { bankDetails } from '../../data/paymentDetails'

// Renders confirmed parish bank details as plain, selectable table text.
function BankDetails({ rows }) {
  return (
    <table className="payment-card__details">
      <tbody>
        {rows.map((row) => {
          const value = bankDetails[row.key]
          const isPlaceholder = value === ''

          return (
            <tr key={row.key}>
              <th scope="row">{row.label}</th>
              <td data-placeholder={isPlaceholder ? 'true' : undefined}>
                {isPlaceholder ? NOT_CONFIRMED_TEXT : value}
              </td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

export default BankDetails
