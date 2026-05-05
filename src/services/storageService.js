const SAVE_KEY = 'startup-tycoon-save'
const SAVE_VERSION = 1

/**
 * Sauvegarde l'état dans localStorage
 * @param {Object} state - L'état du store
 * @returns {void}
 */
export const saveGame = (state) => {
  try {
    const saveData = {
      version: SAVE_VERSION,
      savedAt: Date.now(),
      state: {
        money: state.money,
        clickValue: state.clickValue,
        incomePerSecond: state.incomePerSecond,
        upgrades: state.upgrades,
        totalClicks: state.totalClicks,
        totalEarned: state.totalEarned,
      }
    }
    localStorage.setItem(SAVE_KEY, JSON.stringify(saveData))
  } catch (error) {
    console.error('[Storage] Impossible de sauvegarder :', error)
  }
}

/**
 * Charge et valide la sauvegarde
 * @returns {Object|null} L'état restauré ou null si invalide
 */
export const loadGame = () => {
  try {
    const raw = localStorage.getItem(SAVE_KEY)
    if (!raw) return null

    const parsed = JSON.parse(raw)

    // Validation basique
    if (typeof parsed !== 'object' || parsed === null) throw new Error('Format invalide')
    if (parsed.version !== SAVE_VERSION) throw new Error('Version incompatible')
    if (typeof parsed.state !== 'object') throw new Error('State manquant')

    const s = parsed.state
    // Validation des champs critiques
    if (typeof s.money !== 'number') throw new Error('money invalide')
    if (typeof s.incomePerSecond !== 'number') throw new Error('incomePerSecond invalide')
    if (!Array.isArray(s.upgrades)) throw new Error('upgrades invalide')

    // Retourner l'état restauré (les upgrades doivent être complets, mais on garde ce qu'on a)
    return s
  } catch (error) {
    console.warn('[Storage] Échec du chargement :', error.message)
    // Option : effacer la sauvegarde corrompue
    localStorage.removeItem(SAVE_KEY)
    return null
  }
}

/**
 * Efface la sauvegarde
 */
export const clearSave = () => {
  localStorage.removeItem(SAVE_KEY)
}

/**
 * Récupère la date de dernière sauvegarde (timestamp)
 */
export const getLastSavedTimestamp = () => {
  try {
    const raw = localStorage.getItem(SAVE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return parsed.savedAt || null
  } catch {
    return null
  }
}