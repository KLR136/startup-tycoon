import { useState, useEffect } from 'react'
import { useGameStore } from '../store/gameStore'
import { RESET_GAME } from '../store/types'
import { getLastSavedTimestamp, clearSave } from '../services/storageService'

export default function Settings() {
  const { dispatch } = useGameStore()
  const [lastSaved, setLastSaved] = useState(null)

  useEffect(() => {
    const updateLastSaved = () => {
      const ts = getLastSavedTimestamp()
      setLastSaved(ts ? new Date(ts).toLocaleString() : 'Aucune sauvegarde')
    }
    updateLastSaved()
    // Option : écouter les changements de localStorage (événement storage)
    window.addEventListener('storage', updateLastSaved)
    return () => window.removeEventListener('storage', updateLastSaved)
  }, [])

  const handleReset = () => {
    const confirmed = window.confirm('⚠️ Voulez-vous vraiment réinitialiser toute votre progression ? Cette action est irréversible.')
    if (confirmed) {
      clearSave()
      dispatch({ type: RESET_GAME })
      // La sauvegarde sera effacée et le state reset, le throttle sauvegardera le nouvel état
      setLastSaved('Réinitialisé')
    }
  }

  return (
    <div className="settings-page">
      <h1>⚙️ Settings</h1>
      <div className="save-info">
        <h2>Persistance</h2>
        <p>💾 Dernière sauvegarde : <strong>{lastSaved}</strong></p>
        <button onClick={handleReset} className="reset-btn">
          🗑️ Reset Save (efface tout)
        </button>
      </div>
      <hr />
      <div className="about">
        <h2>À propos</h2>
        <p>Startup Tycoon – version 1.0</p>
        <p>Jeu idle avec sauvegarde automatique (localStorage).</p>
      </div>
    </div>
  )
}