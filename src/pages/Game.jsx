import { useState, useEffect } from 'react'
import GameHeader from '../components/GameHeader'
import ClickButton from '../components/ClickButton'

export default function Game() {
  const [money, setMoney] = useState(0)
  const [incomePerSecond, setIncomePerSecond] = useState(0)
  const clickValue = 1

  // Gestion du clic manuel
  const handleClick = () => {
    setMoney(prev => prev + clickValue)
  }

  // Gestion du tick automatique (toutes les secondes)
  useEffect(() => {
    const intervalId = setInterval(() => {
      if (incomePerSecond > 0) {
        setMoney(prev => prev + incomePerSecond)
        // Log temporaire pour preuve (à retirer plus tard)
        console.log(`Tick: +${incomePerSecond}$, total = ${money + incomePerSecond}`)
      }
    }, 1000)

    // Nettoyage obligatoire : évite les fuites et doublons
    return () => clearInterval(intervalId)
  }, [incomePerSecond]) // ← re-crée l’interval si incomePerSecond change

  // Boutons de test
  const increaseIncome = () => {
    setIncomePerSecond(prev => prev + 1)
  }

  const resetIncome = () => {
    setIncomePerSecond(0)
  }

  return (
    <div className="game-page">
      <GameHeader money={money} />
      <div className="income-info">
        <strong>💰 Income/sec :</strong> ${incomePerSecond}
      </div>
      <ClickButton clickValue={clickValue} onButtonClick={handleClick} />

      {/* Boutons de test temporaires (seront supprimés quand le shop sera prêt) */}
      <div className="test-buttons">
        <button onClick={increaseIncome}>+1 income/sec</button>
        <button onClick={resetIncome}>Reset income/sec</button>
      </div>
    </div>
  )
}