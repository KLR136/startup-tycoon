import { useOutletContext } from 'react-router-dom'
import GameHeader from '../components/GameHeader'
import ClickButton from '../components/ClickButton'

export default function Game() {
  const { money, setMoney, incomePerSecond } = useOutletContext()
  const clickValue = 1

  const handleClick = () => {
    setMoney(prev => prev + clickValue)
  }

  return (
    <div className="game-page">
      <GameHeader money={money} incomePerSecond={incomePerSecond} />
      <ClickButton clickValue={clickValue} onButtonClick={handleClick} />
      <div className="income-info">
        💰 Income/sec : ${incomePerSecond}
      </div>
    </div>
  )
}