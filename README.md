## TP4 – Problème du partage de state

### Où vivent `money` et `incomePerSecond` ?
Ils vivent dans le composant `App.jsx`, car c’est l’ancêtre commun aux pages `Game` et `Shop`.

### Shop et Game ont-ils besoin des mêmes données ?
Oui, tous deux ont besoin de `money` et `incomePerSecond` (Game pour les afficher et les modifier via clic, Shop pour vérifier les achats). Shop a également besoin de la liste des upgrades et de la fonction `buyUpgrade`.

### Comment partager sans store global ?
Nous avons utilisé le **context implicite d’Outlet** de React Router : `useOutletContext()`. Cela évite de passer manuellement les props à chaque niveau, mais reste un mécanisme de **prop drilling déguisé**. Une autre approche aurait été de remonter tout l’état dans `Layout` et de le passer en props aux pages, ce qui aurait été très verbeux.

### Quelle fragilité dans cette solution ?
- **Risque de re-rendus inutiles** : toute modification de `money` ou `incomePerSecond` entraîne le re-rendu de `App` entier, donc de **toutes les pages** même si elles ne sont pas visibles.
- **Difficulté d’ajout de nouvelles fonctionnalités** : si on veut ajouter `totalClicks`, `prestige`, etc., il faudra les remonter aussi dans `App` et les passer partout.
- **Effet domino** : chaque nouvelle page qui a besoin de ces données devra être connectée via `useOutletContext`, ce qui crée un couplage fort.
- **Absence de séparation des préoccupations** : la logique de tick, de clic et d’achat se retrouve mélangée dans `App`.

👉 Ce TP nous fait **ressentir le besoin** d’un **store global** (Context API, Redux, Zustand) qui permettrait de :
- isoler chaque slice de state (argent, upgrades, revenu)
- ne re-render que les composants concernés
- centraliser les actions (achat, clic, tick) sans les passer en props.

### Conclusion
Sans store global, le code devient rapidement fragile et difficile à maintenir. Le prochain TP introduira une solution propre.