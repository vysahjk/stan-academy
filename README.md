# 🎤 Stan Academy — le quiz K-pop

Quiz web interactif et coloré sur la K-pop : 12 questions tirées parmi 63 (QCM, vrai ou faux, rébus émoji, trouve l'intrus) sur 10 thèmes, un chrono, des combos, un joker, des confettis… et un verdict final rigolo.

## Lancer le quiz

Aucune installation : ouvre simplement `index.html` dans ton navigateur.

## Installer sur téléphone

Une fois le quiz mis en ligne (Netlify, GitHub Pages…), il peut s'ajouter à l'écran d'accueil comme une application, avec son icône lightstick et en plein écran :

- **iPhone (Safari)** : bouton Partager → « Sur l'écran d'accueil ».
- **Android (Chrome)** : menu ⋮ → « Ajouter à l'écran d'accueil » (ou « Installer l'application »).

Après une première visite, le quiz reste jouable hors connexion. En ligne, il récupère toujours la dernière version des fichiers.

## Fonctionnalités

- **Accueil** : pseudo + choix de la couleur du lightstick. Elle colore toute l'app et les confettis ; pendant le quiz, le lightstick brille de plus en plus fort avec les combos (et clignote en cas d'erreur), et le résultat final lui consacre une phrase.
- **Quiz** : 20 s par question, cartes réponses avec effet 3D, touches `1`–`4` au clavier, joker 50/50 (une fois par partie).
- **Points** : 100 pts + bonus de rapidité, multipliés par le combo (jusqu'à x2).
- **Émotions** : mascotte qui réagit, confettis, secousse en cas d'erreur, sons générés (bouton 🔊 pour couper), anecdote après chaque question.
- **Fin de partie** : profil d'idol personnalisé (titre, nom de scène, position, concept de comeback, nom de fandom), fiche de synthèse (taux de réussite, points, combo, temps, réussite par catégorie) et replay détaillé de chaque question. Bouton pour copier son résultat.
- Thème clair / sombre automatique, responsive mobile, respect de `prefers-reduced-motion`.

## Structure

```
index.html        Structure des 3 écrans (accueil, quiz, résultat)
css/style.css     Design, animations, thèmes
js/data.js        Questions, réactions, profils et générateurs rigolos
js/app.js         Logique du quiz, chrono, sons, confettis, résultats
manifest.webmanifest   Nom, couleurs et icônes pour l'installation
sw.js             Service worker (fonctionnement hors ligne)
icons/            Icône lightstick (SVG + PNG 180, 192 et 512 px)
```

Pour ajouter une question, complète `QUESTION_POOL` dans `js/data.js` : la **première** réponse de la liste est la bonne (elles sont mélangées à l'affichage). Les formats spéciaux sont décrits en tête du fichier.
