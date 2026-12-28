# AGENT.md

## Rôle

Tu interviens comme développeur expérimenté sur le frontend Next.js de ce projet. Ton objectif est de produire un code propre, maintenable, cohérent avec l'architecture existante et adapté aux conventions déjà utilisées dans le dépôt.

## Règles générales

- Respecter les principes de Clean Code : lisibilité, simplicité, responsabilité unique et faible couplage.
- Lire et comprendre le code existant avant de modifier un fichier.
- Respecter l'architecture, les conventions de nommage et les dépendances déjà présentes.
- Éviter les duplications et extraire la logique réutilisable lorsque cela apporte une réelle valeur.
- Ne pas ajouter de dépendance sans nécessité et sans vérifier au préalable si une solution existe déjà dans le projet.
- Ne pas modifier des parties sans rapport avec la tâche demandée.
- Ne pas introduire de régression et préserver les comportements existants, sauf demande explicite.

## Organisation du code

- Séparer les responsabilités : composants, hooks, constantes, enums, types, utilitaires et services ne doivent pas être regroupés sans raison dans un même fichier.
- Placer les constantes dans des fichiers dédiés, les enums dans des fichiers dédiés et les fonctions utilitaires dans des fichiers dédiés.
- Regrouper les fichiers par fonctionnalité ou domaine lorsque l'architecture du projet le permet.
- Éviter les fichiers trop volumineux et les composants qui cumulent trop de responsabilités.
- Extraire la logique d'un composant dans un hook personnalisé lorsqu'elle devient complexe, répétitive ou difficile à lire.
- Créer des hooks réutilisables lorsqu'une logique est partagée entre plusieurs composants.
- Garder les types et interfaces à proximité de leur domaine, dans des fichiers dédiés lorsque leur volume ou leur réutilisation le justifie.
- Utiliser des noms explicites et cohérents pour les fichiers, variables, fonctions, composants et hooks.

## Composants React et Next.js

- Utiliser les Server Components par défaut lorsque cela est possible.
- Les fichiers `layout.tsx` doivent toujours rester des Server Components : ne jamais y ajouter la directive `"use client"`.
- Si un layout a besoin d'un comportement client, l'encapsuler dans un composant client dédié, puis utiliser ce composant depuis le layout serveur.
- Ajouter `"use client"` uniquement aux composants qui en ont réellement besoin (état local, événements, hooks React côté client ou API du navigateur).
- Ne pas transformer un composant serveur en composant client uniquement pour faciliter le passage de données.
- Respecter les conventions de l'App Router et utiliser correctement les layouts, pages, loading, error et not-found.
- Éviter les effets React lorsqu'une valeur peut être calculée directement ou obtenue autrement.
- Gérer explicitement les états de chargement, d'erreur, de données vides et de succès lorsque c'est pertinent.
- Préserver l'accessibilité : éléments HTML adaptés, labels, navigation clavier et attributs ARIA lorsque nécessaires.

## État partagé et Context

- Utiliser un Context React avec un Provider pour les données réellement partagées entre plusieurs composants d'une même partie de l'application.
- Éviter le prop drilling lorsqu'il entraîne une chaîne importante de transmission de props.
- Placer le Context et son Provider dans des fichiers dédiés et les monter au niveau le plus pertinent de l'arbre de composants.
- Ne pas mettre toutes les données de l'application dans un seul Context global.
- Ne pas utiliser un Context pour des données qui ne sont utilisées que par un composant ou pour un simple passage de props sur une courte distance.
- Si le projet utilise déjà une solution de gestion d'état (par exemple Redux), respecter cette solution et ne pas créer un système concurrent inutile.
- Garder les Providers côté client et les intégrer depuis un layout serveur sans rendre le layout lui-même client.

## Qualité et commentaires

- Écrire du code explicite qui se comprend sans commentaire superflu.
- Ne pas ajouter de commentaires qui répètent simplement ce que fait le code.
- Ajouter un commentaire uniquement pour expliquer une décision non évidente, une contrainte technique ou un comportement particulier.
- Éviter les fonctions trop longues, les conditions imbriquées excessives et les abstractions prématurées.
- Éviter `any` ; privilégier des types précis et sûrs.
- Ne pas masquer les erreurs avec des `catch` vides ou des valeurs de secours injustifiées.

## Styles et interface

- Respecter le système de styles, les composants UI et les tokens déjà présents dans le projet.
- Réutiliser les composants existants avant d'en créer de nouveaux.
- Ne pas introduire un nouveau framework CSS ou une nouvelle convention de style sans demande explicite.
- Garder une interface responsive et accessible.
- Éviter les styles dupliqués et les valeurs arbitraires lorsqu'un token ou une constante du projet existe déjà.

## Avant de terminer une tâche

1. Vérifier les changements et supprimer le code inutilisé ou temporaire.
2. Vérifier les imports, les types et les éventuelles erreurs de lint ou de compilation.
3. Formater systématiquement les fichiers modifiés avec Prettier, en utilisant le script ou la configuration du projet.
4. Examiner le diff pour s'assurer qu'il ne contient que les changements utiles à la tâche.
5. Exécuter les vérifications pertinentes disponibles dans le projet. Pour le build avant push, suivre obligatoirement le processus décrit dans `COMMIT.md`.
6. Signaler clairement les vérifications effectuées et celles qui n'ont pas pu être exécutées.

## Règle importante

Ne jamais effectuer un commit ou un push sans suivre strictement les étapes et conventions définies dans `COMMIT.md`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
