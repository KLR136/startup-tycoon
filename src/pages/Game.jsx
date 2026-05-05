import { useState } from 'react'
import GameHeader from '../components/GameHeader'
import ClickButton from '../components/ClickButton'

export default function Game() {
  // State local (uniquement ici)
  const [money, setMoney] = useState(0)
  const clickValue = 1   // pour l'instant fixe (évoluera dans les prochains TP)

  const handleClick = () => {
    setMoney(prevMoney => prevMoney + clickValue)
  }

  return (
    <div className="game-page">
      <GameHeader money={money} />
      <ClickButton clickValue={clickValue} onButtonClick={handleClick} />
    </div>
  )
}