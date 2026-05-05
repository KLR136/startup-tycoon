export default function ClickButton({ clickValue, onButtonClick }) {
  return (
    <div className="click-button">
      <button onClick={onButtonClick}>
        Développer
      </button>
      <small>+{clickValue}$ / clic</small>
    </div>
  )
}