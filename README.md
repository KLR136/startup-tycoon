## Composants créés (TP2)

- **MoneyDisplay** : affichage pur de l’argent (reçoit `money` en props).
- **ClickButton** : bouton “Développer” (reçoit `clickValue` et un callback `onButtonClick`).
- **GameHeader** (optionnel) : structure la bannière avec titre + MoneyDisplay.

## State & flux de données

- Le **state** (`money` et `clickValue`) est situé uniquement dans `src/pages/Game.jsx`.
- L’**événement de clic** remonte via le callback `onButtonClick` → `handleClick` dans Game → `setMoney`.
- Aucun enfant ne modifie directement le state, ils ne font que notifier le parent.

## Bonus

- Formatage des grands nombres dans `src/utils/formatNumber.js` (K, M, B).