import React, { createContext, useReducer, useContext, useEffect, useRef } from 'react'
import { CLICK, TICK, BUY_UPGRADE, RESET_GAME } from './types'
import { upgradesData } from '../data/upgrades'
import { saveGame, loadGame, clearSave } from '../services/storageService'

// --- État initial (par défaut) ---
const getInitialUpgrades = () =>
  upgradesData.map(u => ({ ...u, count: 0 }))

const defaultState = {
  money: 0,
  clickValue: 1,
  incomePerSecond: 0,
  upgrades: getInitialUpgrades(),
  totalClicks: 0,
  totalEarned: 0,
}

// --- Récupération de l'état sauvegardé ---
const loadInitialState = () => {
  const saved = loadGame()
  if (saved) {
    // Fusion : on garde les upgrades sauvegardées, mais on s'assure que la structure est complète
    const savedUpgrades = saved.upgrades
    // Mise à jour des upgrades par id
    const mergedUpgrades = getInitialUpgrades().map(defaultUp => {
      const savedUp = savedUpgrades.find(u => u.id === defaultUp.id)
      return savedUp ? { ...defaultUp, count: savedUp.count } : defaultUp
    })
    return {
      ...defaultState,
      ...saved,
      upgrades: mergedUpgrades,
    }
  }
  return defaultState
}

const initialState = loadInitialState()

// --- Reducer (identique à avant, mais sans logique de sauvegarde) ---
const gameReducer = (state, action) => {
  switch (action.type) {
    case CLICK:
      return {
        ...state,
        money: state.money + state.clickValue,
        totalClicks: state.totalClicks + 1,
      }
    case TICK:
      return {
        ...state,
        money: state.money + state.incomePerSecond,
        totalEarned: state.totalEarned + state.incomePerSecond,
      }
    case BUY_UPGRADE: {
      const { upgradeId } = action.payload
      const upgradeIndex = state.upgrades.findIndex(u => u.id === upgradeId)
      if (upgradeIndex === -1) return state

      const upgrade = state.upgrades[upgradeIndex]
      const currentCost = Math.floor(upgrade.baseCost * Math.pow(1.15, upgrade.count))
      if (state.money < currentCost) return state

      const updatedUpgrades = [...state.upgrades]
      updatedUpgrades[upgradeIndex] = {
        ...upgrade,
        count: upgrade.count + 1,
      }

      return {
        ...state,
        money: state.money - currentCost,
        incomePerSecond: state.incomePerSecond + upgrade.incomeGain,
        upgrades: updatedUpgrades,
      }
    }
    case RESET_GAME:
      return defaultState
    default:
      return state
  }
}

// --- Provider avec throttle de sauvegarde ---
export const GameProvider = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, initialState)
  const saveTimeoutRef = useRef(null)

  // Fonction de sauvegarde avec throttle (max 1 fois toutes les 2 secondes)
  const throttledSave = () => {
    if (saveTimeoutRef.current) return
    saveTimeoutRef.current = setTimeout(() => {
      saveGame(state)
      saveTimeoutRef.current = null
    }, 2000)
  }

  // Sauvegarde immédiate (pour actions critiques)
  const immediateSave = () => {
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current)
      saveTimeoutRef.current = null
    }
    saveGame(state)
  }

  // Effet pour sauvegarder automatiquement après chaque changement d'état (avec throttle)
  // mais éviter de sauvegarder si rien n'a changé (dépendance state)
  useEffect(() => {
    // Ne pas sauvegarder au tout premier render (état initial déjà chargé)
    // On compare avec l'état initial ? On peut sauvegarder, ce ne sera pas gênant.
    // Mieux : on sauvegarde immédiatement pour les actions "importantes" dans le dispatch.
    // Mais pour simplifier, on utilise le throttle pour toutes les modifications.
    throttledSave()
  }, [state])

  // Nettoyage du timeout au démontage
  useEffect(() => {
    return () => {
      if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current)
    }
  }, [])

  // Tick (inchangé)
  useEffect(() => {
    const intervalId = setInterval(() => {
      dispatch({ type: TICK })
    }, 1000)
    return () => clearInterval(intervalId)
  }, [])

  // On "augmente" le dispatch pour déclencher une sauvegarde immédiate sur certaines actions
  const enhancedDispatch = (action) => {
    dispatch(action)
    // Sauvegarde immédiate pour les actions critiques (achat, reset)
    if (action.type === BUY_UPGRADE || action.type === RESET_GAME) {
      // On doit attendre que le reducer ait mis à jour l'état.
      // Le plus simple est d'utiliser un useEffect sur state, mais on veut ici une sauvegarde synchrone ?
      // On peut utiliser un setTimeout pour laisser le temps au reducer de s'exécuter.
      setTimeout(() => saveGame(state), 0)
    }
  }

  // On fournit state et le dispatch amélioré
  const value = { state, dispatch: enhancedDispatch }

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}

const GameContext = createContext(null)

export const useGameStore = () => {
  const context = useContext(GameContext)
  if (!context) throw new Error('useGameStore must be used within GameProvider')
  return context
}