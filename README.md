## TP6 – Persistance localStorage

### Format de sauvegarde
Clé : `startup-tycoon-save`  
Contenu JSON :

```json
{
  "version": 1,
  "savedAt": 1700000000000,
  "state": {
    "money": 120,
    "incomePerSecond": 4,
    "clickValue": 1,
    "upgrades": [ ... ],
    "totalClicks": 42,
    "totalEarned": 999
  }
}