# Arabe Médine · تَعَلَّمِ الْعَرَبِيَّةَ

Application web gratuite pour **apprendre l'arabe en suivant la progression des 3 tomes de Médine** (*Durûs al-lugha al-'arabiyya*).
Responsive (mobile, tablette, ordinateur), installable comme une appli (PWA) et utilisable hors ligne.

## Contenu

| Niveau | Leçons | Thèmes |
|---|---|---|
| **Niveau 0 · Alphabet** | 28 lettres + voyelles | formes des lettres, voyelles, lettres solaires et lunaires, quiz |
| **Tome 1 · Les fondations** | 23 | هٰذَا / ذٰلِكَ, article, prépositions, iḍâfa, féminin, adjectif, pronoms, passé, présent, nombres, إِنَّ, لَيْسَ |
| **Tome 2 · Consolider** | 24 | duel, impératif, défense, كَانَ et إِنَّ, élatif, relatifs, nombres 11–1000, heure, subjonctif, apocopé, couleurs |
| **Tome 3 · Maîtriser** | 25 | passif, formes II à X, participes, maṣdar, ḥâl, tamyîz, compléments, vocatif, exception, verbes faibles, conditionnel |

Au total : **72 leçons**, 360 phrases d'exemple, plus de 200 questions de grammaire, un **dictionnaire de 1 330 mots** et **4 jeux**.

## Fonctionnalités

- **Cours** : règles expliquées en français, exemples audio (synthèse vocale arabe), traduction masquable pour s'entraîner.
- **Vocabulaire** : cartes à retourner (swipe sur mobile) et liste avec audio.
- **Exercices** générés à chaque essai : grammaire, vocabulaire arabe ↔ français, écoute, remise en ordre de phrases.
- **Révision espacée** (boîtes de Leitner) : les mots des leçons validées reviennent au bon moment.
- **Dictionnaire** : 1 330 mots d'arabe littéraire hors ligne (24 thèmes + tout le vocabulaire du cours), recherche en arabe (avec ou sans voyelles) ou en français, mot du jour, ajout d'un mot à la révision. Pour **n'importe quel autre mot**, recherche en ligne dans le Wiktionnaire (définitions et traductions) + liens vers Almaany et Reverso.
- **Jeux** : Memory, Chrono 60 s, Lettres mélangées, Vrai ou faux et Quiz alphabet, avec records. Tu choisis les mots utilisés : un tome, tout le parcours, tes mots en révision ou le dictionnaire.
- XP, série de jours, étoiles par leçon, progression par tome.
- Mode sombre, option pour **masquer les voyelles** (ḥarakât), vitesse de la voix réglable.
- Export / import de la progression (stockée localement dans le navigateur, aucun compte, aucune donnée envoyée).

## Mettre l'appli en ligne avec GitHub Pages (depuis un téléphone)

Tous les fichiers sont à la racine, sans dossier.

1. Sur github.com (dans le navigateur du téléphone), crée un dépôt public, par ex. `arabe-medine`.
2. Dans le dépôt : **Add file › Upload files**, puis sélectionne **les 15 fichiers d'un coup** :
   `index.html`, `style.css`, `app.js`, `alphabet.js`, `tome1.js`, `tome2.js`, `tome3.js`, `dictionnaire.js`, `sw.js`, `manifest.webmanifest`, `icon.svg`, `icon-192.png`, `icon-512.png`, `README.md`, `LICENSE`.
   Puis **Commit changes**.
3. **Settings › Pages** → Source : *Deploy from a branch*, Branch : `main` et `/ (root)` → **Save**.
4. Une à deux minutes plus tard, l'appli est sur `https://TON-PSEUDO.github.io/arabe-medine/`.
   Sur le téléphone, menu du navigateur → « Ajouter à l'écran d'accueil » pour l'installer comme une appli.

Pour tester sur ordinateur : `python3 -m http.server` dans le dossier, puis ouvre `http://localhost:8000`.

## Fichiers

```
index.html            page unique
style.css             styles (thème clair/sombre, responsive)
app.js                logique : parcours, quiz, révision, dictionnaire, jeux, réglages
alphabet.js           lettres et voyelles
tome1.js, tome2.js, tome3.js   leçons
dictionnaire.js       dictionnaire hors ligne par thèmes (« arabe | français », une ligne par mot)
sw.js                 fonctionnement hors ligne
manifest.webmanifest  installation sur l'écran d'accueil
icon.svg, icon-192.png, icon-512.png   icônes
```

## Modifier ou ajouter une leçon

Chaque leçon est un objet dans `tomeX.js` :

```js
{
  t: "Titre en français", ar: "الْعُنْوَانُ",
  g: ["Point de grammaire avec **gras** et de l'arabe كِتَابٌ détecté automatiquement"],
  ex: [["جُمْلَةٌ عَرَبِيَّةٌ.", "Traduction."]],
  v: [["كَلِمَةٌ", "mot"]],
  q: [["Question ?", ["bonne réponse", "mauvaise", "mauvaise"]]]  // la 1re option est la bonne
}
```

Pour ajouter des mots au dictionnaire, ajoute une ligne `مِثَالٌ | exemple` dans le thème voulu de `dictionnaire.js`.

Après une modification, change `VERSION` dans `sw.js` pour que les utilisateurs reçoivent la mise à jour.

## Recherche en ligne

La recherche en ligne utilise l'API publique du [Wiktionnaire](https://fr.wiktionary.org) (contenu sous licence CC BY-SA 4.0, la source est citée sous chaque résultat). Elle a besoin d'une connexion internet ; le reste de l'appli fonctionne hors ligne.

## Audio

L'audio utilise la synthèse vocale du navigateur. Si aucune voix arabe n'est installée :
- **Android** : Paramètres › Synthèse vocale › moteur Google › installer les données vocales « Arabe ».
- **iPhone / iPad** : Réglages › Accessibilité › Contenu énoncé › Voix › Arabe.
- **Windows** : Paramètres › Heure et langue › Voix › ajouter une voix arabe.

## Avertissement

Cette application est un **compagnon d'étude non officiel**. Elle suit la progression grammaticale des manuels de Médine du Dr V. Abdur Rahim, mais les explications, exemples, listes de vocabulaire et exercices sont rédigés pour l'appli : ce n'est pas une reproduction des livres. Pour progresser sérieusement, utilise-la avec les manuels et, si possible, un enseignant. La numérotation des leçons peut différer légèrement selon les éditions.

## Licence

Code sous licence MIT (voir `LICENSE`).
