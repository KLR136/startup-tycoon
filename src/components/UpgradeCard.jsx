export default function UpgradeCard({ name, description, count, currentCost, incomeGain, canBuy, onBuy }) {
  return (
    <div className="upgrade-card">
      <h3>{name} (x{count})</h3>
      <p className="description">{description}</p>
      <p>💰 Coût : ${currentCost}</p>
      <p>📈 Gain : +{incomeGain}$/sec</p>
      <button onClick={onBuy} disabled={!canBuy}>
        {canBuy ? 'Acheter' : 'Pas assez d’argent'}
      </button>
    </div>
  )
}