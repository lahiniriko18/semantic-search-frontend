# COMMIT.md

## Langue et format

- Tous les messages de commit doivent être rédigés en anglais.
- Utiliser le format Conventional Commits suivant :

  `type(scope): description`

- La description doit être courte, claire et décrire précisément le changement.
- Ne pas mentionner Claude, un agent, une IA ou l'outil ayant réalisé la modification.
- Ne pas ajouter de texte inutile dans le message de commit.

### Types autorisés

- `feat` : nouvelle fonctionnalité.
- `fix` : correction d'un bug.
- `refactor` : restructuration du code sans changement fonctionnel attendu.
- `style` : changements de formatage ou de style sans impact fonctionnel.
- `docs` : documentation.
- `test` : ajout ou modification de tests.
- `chore` : maintenance, configuration ou tâches diverses.
- `perf` : amélioration des performances.

### Exemples

- `feat(chat): add conversation search`
- `fix(auth): handle expired sessions`
- `refactor(workspace): extract member hooks`
- `style(profile): format profile components`
- `docs(setup): update development instructions`

## Regroupement des commits

- Regrouper dans un même commit les fichiers qui participent à une même modification fonctionnelle ou technique.
- Ne pas créer un commit séparé pour chaque fichier modifié.
- Si plusieurs changements indépendants sont présents, les séparer en commits cohérents par fonctionnalité ou sujet.
- Avant de committer, examiner `git status` et `git diff` pour identifier précisément les fichiers concernés.
- Ne jamais inclure des fichiers temporaires, secrets, fichiers `.env` ou changements sans rapport avec la tâche.
- Ne pas inclure automatiquement tous les fichiers avec `git add .` si cela risque d'ajouter des changements non liés.

## Processus obligatoire avant le push

Suivre les étapes dans cet ordre. Ne pas sauter d'étape.

### 1. Vérifier l'état du dépôt

- Vérifier la branche actuelle avec `git branch --show-current`.
- Vérifier les fichiers modifiés avec `git status` et examiner le diff.
- Vérifier que les changements sont terminés et cohérents.
- Formater les fichiers modifiés avec Prettier avant le commit.

### 2. Créer une nouvelle branche

- Toujours créer une nouvelle branche avant de faire un commit.
- Ne jamais committer directement sur `main`, `develop` ou une branche de référence.
- Le nom de branche doit toujours être en anglais, en minuscules, avec des mots séparés par des tirets.
- Choisir un préfixe adapté : `feat/`, `fix/`, `refactor/`, `docs/`, `chore/` ou `test/`.
- Le nom doit décrire brièvement le sujet de la modification.

Exemples :
- `feat/chat-search`
- `fix/login-redirect`
- `refactor/workspace-context`
- `chore/update-dependencies`

Créer la branche depuis la branche de travail appropriée, après avoir vérifié la situation du dépôt. Ne pas écraser ni supprimer une branche existante.

### 3. Créer le commit

- Ajouter uniquement les fichiers liés à la modification concernée.
- Regrouper les fichiers par changement cohérent, et non fichier par fichier.
- Vérifier une dernière fois le contenu staged avec `git diff --cached`.
- Créer le commit en respectant le format `type(scope): description`.
- Vérifier le résultat avec `git status` et `git log -1 --oneline`.

### 4. Récupérer et intégrer les dernières modifications de main

Après le commit, récupérer les dernières modifications distantes de `main` et les intégrer à la branche de travail.

- Utiliser `git fetch origin`.
- Intégrer `origin/main` dans la branche courante avec la stratégie adaptée au dépôt (merge ou rebase).
- Ne jamais exécuter cette opération directement sur `main` pour y déposer les changements de la tâche.
- En cas de conflit, les résoudre soigneusement, vérifier les fichiers concernés et ne pas abandonner silencieusement des changements.
- Si l'intégration modifie le contenu du commit ou nécessite un nouveau commit, respecter les mêmes conventions de message.

### 5. Lancer le build

- Exécuter obligatoirement `npm run build` depuis la racine du frontend.
- Ne pas poursuivre vers le push si le build échoue.
- En cas d'échec, analyser et corriger les erreurs liées aux changements, reformater si nécessaire, puis relancer le build.
- Ne pas prétendre que le build est réussi si la commande n'a pas été exécutée avec succès.

### 6. Pousser la branche

- Pousser uniquement la branche de travail, jamais directement `main`.
- Pour une nouvelle branche distante, utiliser :

  `git push -u origin <branch-name>`

- Vérifier le résultat du push et communiquer le nom de la branche ainsi que le commit créé.

## Précautions

- Ne jamais utiliser `git push --force` ou `git reset --hard` sans demande explicite.
- Ne jamais supprimer ou écraser le travail non committé de l'utilisateur.
- Ne pas contourner un hook Git ou une vérification qui échoue.
- Si une étape est bloquée (conflit, build en échec, accès distant indisponible, etc.), s'arrêter avant le push et expliquer précisément le problème.
- Ne jamais effectuer le push sans avoir terminé avec succès l'intégration de `main` et `npm run build`.
- Demander confirmation avant toute opération destructive ou toute action dont les conséquences ne sont pas claires.