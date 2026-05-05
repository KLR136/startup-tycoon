import { formatNumber } from '../utils/formatNumber'

export default function MoneyDisplay({ money }) {
  return (
    <div className="money-display">
      <strong>Money:</strong> ${formatNumber(money)}
    </div>
  )
}