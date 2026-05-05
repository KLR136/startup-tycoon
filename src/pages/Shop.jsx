import { useOutletContext } from 'react-router-dom'
import UpgradeCard from '../components/UpgradeCard'

export default function Shop() {
  const { money, incomePerSecond, upgrades, buyUpgrade } = useOutletContext()

  return (
    <div className="shop-page">
      <h1>🛒 Shop</h1>
      <div className="stats">
        <p>💰 Argent : ${money}</p>
        <p>⚡ Income/sec : ${incomePerSecond}</p>
      </div>
      <div className="upgrades-list">
        {upgrades.map(upgrade => {
          const currentCost = Math.floor(upgrade.baseCost * Math.pow(1.15, upgrade.count))
          const canBuy = money >= currentCost
          return (
            <UpgradeCard
              key={upgrade.id}
              name={upgrade.name}
              description={upgrade.description}
              count={upgrade.count}
              currentCost={currentCost}
              incomeGain={upgrade.incomeGain}
              canBuy={canBuy}
              onBuy={() => buyUpgrade(upgrade.id)}
            />
          )
        })}
      </div>
    </div>
  )
}