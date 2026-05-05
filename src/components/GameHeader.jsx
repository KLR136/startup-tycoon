import MoneyDisplay from './MoneyDisplay'

export default function GameHeader({ money }) {
  return (
    <header className="game-header">
      <h1>🚀 Startup Tycoon</h1>
      <MoneyDisplay money={money} />
      <div className="income-placeholder">💡 upcoming: passive income</div>
    </header>
  )
}