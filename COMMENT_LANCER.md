# SyndicApp — Comment lancer le projet

## Prérequis (à installer une seule fois)
1. **Node.js 18+** → https://nodejs.org (télécharger LTS)
2. **Application Expo Go** sur votre téléphone Android ou iOS
   - Android : https://play.google.com/store/apps/details?id=host.exp.exponent
   - iPhone : https://apps.apple.com/app/expo-go/id982107779

## Lancer le projet (3 commandes)

Ouvrez CMD ou Terminal et tapez :

```
cd syndicexpo
npm install
npx expo start
```

Un QR code apparaît dans le terminal.

## Voir l'app sur votre téléphone

- **Android** : ouvrez l'app Expo Go → scannez le QR code
- **iPhone** : ouvrez l'appareil photo → scannez le QR code

L'app SyndicApp s'ouvre immédiatement sur votre téléphone !

## Voir l'app sur un émulateur Android

Après `npx expo start`, appuyez sur la touche `a` dans le terminal.

## Comptes de test

- **Résident** : entrez n'importe quel email + mot de passe, choisissez "Résident"
- **Admin Syndic** : entrez n'importe quel email + mot de passe, choisissez "Admin Syndic"
  → Le tableau de bord Admin sera accessible dans l'onglet Profil

## Pages disponibles
- Authentification (connexion + création de compte)
- Tableau de bord
- Finances & Charges (avec bouton Payer fonctionnel)
- Réclamations (avec formulaire de soumission)
- Résidence & Espaces communs
- Sondages & Votes
- Profil
- Tableau de bord Admin (si connecté en Admin Syndic)
