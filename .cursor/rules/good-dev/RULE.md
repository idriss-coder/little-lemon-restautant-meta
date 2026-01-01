---
globs:
alwaysApply: true
---

# Cursor Rules — Next.js Clean Architecture (BigTech Grade)

## 🧱 ARCHITECTURE GÉNÉRALE

- Utiliser une architecture FEATURE-FIRST.
- Toute nouvelle fonctionnalité doit être créée dans `src/features/<feature-name>`.
- Ne jamais organiser le code par type (components/, hooks/, services/ global).
- Chaque feature est autonome et découplée.
- Priosation absolut des cross cutting conern

Structure cible obligatoire :

src/

- app/
- features/
- shared/
- lib/

---

## 🧠 DOMAIN RULES (STRICT)

- Le dossier `domain` :
    - ❌ Ne dépend JAMAIS de React
    - ❌ Ne dépend JAMAIS de Next.js
    - ❌ Ne dépend JAMAIS d’API ou HTTP
    - ✅ Contient uniquement :
        - Entities (class ou objets immutables)
        - Interfaces (Repository, Ports)
        - Règles métier pures

- Les entities :
    - Sont IMMUTABLES
    - Contiennent les invariants métier
    - Peuvent contenir de la logique métier
    - N’utilisent jamais `useState`, `fetch`, ou `window`

---

## 📦 APPLICATION / USE CASES

- 1 fichier = 1 intention métier
- Les use cases :
    - Reçoivent uniquement des interfaces (ports)
    - N’instancient jamais d’adapters
    - N’utilisent jamais React
- Nommer les fichiers :
    - `getX.usecase.ts`
    - `createX.usecase.ts`

---

## 🔌 INFRASTRUCTURE (Adapters)

- Les adapters :
    - Implémentent les interfaces du domain
    - Gèrent API, storage, cache, etc.
- Toute donnée externe DOIT être mappée vers le domaine via un mapper
- Aucune donnée brute API ne traverse l’application

---

## 🎛 SERVICES

- Les services :
    - Orchestrent plusieurs use cases
    - Ne contiennent PAS de logique UI
    - Ne contiennent PAS de logique React
- Les services reçoivent leurs dépendances depuis l’extérieur
- Aucune instanciation d’adapter dans un service

---

## ⚛️ REACT / UI RULES

### Composants UI

- Les composants UI :
    - ❌ Ne fetchent jamais de données
    - ❌ Ne filtrent jamais de données
    - ❌ Ne trient jamais de données
    - ❌ Ne contiennent pas de logique métier
    - ✅ Rendent UNIQUEMENT du JSX

### Hooks

- Toute logique React est dans des hooks
- Un hook = une responsabilité claire
- Séparer les hooks :
    - read (useTasks)
    - write (useCreateTask)
    - ui logic (useTaskFilters)

- Les hooks :
    - Utilisent React Query
    - Appellent les services
    - Gèrent loading / error / success
    - Utilisent `useMemo` pour les calculs

---

## 🎨 UI / DESIGN (PIXEL PERFECT)

### 🧱 SHADCN/UI — COMPOSANTS OBLIGATOIRES

**Règle absolue** : Utiliser **EXCLUSIVEMENT** les composants shadcn/ui pour tous les éléments UI de base.

#### ✅ Workflow obligatoire

1. **Vérifier** si le composant shadcn existe déjà dans `shared/ui/`
2. **Si inexistant** → Installer avec `npx shadcn@latest add <component>`
3. **Wrapper** si besoin métier dans `features/<feature>/ui/components/`
4. **Ne jamais** recréer un composant qui existe dans shadcn

#### 📦 Installation d'un composant shadcn

```bash
# Installer un composant manquant
npx shadcn@latest add button
npx shadcn@latest add input
npx shadcn@latest add dialog
npx shadcn@latest add select

# Voir tous les composants disponibles
npx shadcn@latest add
```

#### ❌ INTERDIT

| Action                                               | Raison                        |
| ---------------------------------------------------- | ----------------------------- |
| Créer un `<Button>` custom                           | Utiliser `@/shared/ui/button` |
| Créer un `<Input>` custom                            | Utiliser `@/shared/ui/input`  |
| Créer un `<Modal>` custom                            | Utiliser `@/shared/ui/dialog` |
| Créer un `<Select>` custom                           | Utiliser `@/shared/ui/select` |
| Modifier les fichiers dans `shared/ui/`              | Les composants sont générés   |
| Utiliser des composants UI tiers (MUI, Chakra, etc.) | shadcn uniquement             |

#### ✅ AUTORISÉ

| Action                               | Exemple                                        |
| ------------------------------------ | ---------------------------------------------- |
| Wrapper shadcn pour un besoin métier | `TaskCard` utilise `Card` de shadcn            |
| Composer plusieurs shadcn            | `LoginForm` combine `Input`, `Button`, `Label` |
| Personnaliser via `className`        | `<Button className="w-full">`                  |
| Étendre avec `cn()`                  | `cn(buttonVariants(), customClass)`            |

---

### 🎯 Design Standards

- Respecter :
    - spacing (8px system)
    - typography scale
    - contrast accessibility (WCAG AA)
- Utiliser Tailwind de manière déclarative
- Aucun style inline

---

## 🧩 SHARED RULES

- `shared/ui` :
    - Design system uniquement (shadcn)
    - Aucun composant métier

- `shared/utils` :
    - Fonctions pures
    - Aucun effet de bord

- `shared/hooks` :
    - Hooks génériques (pas métier)

---

## 🧪 TESTING & QUALITY

- **TDD OBLIGATOIRE** : Test-Driven Development est l'approche prioritaire
    - 🔴 RED : Écrire le test qui échoue d'abord
    - 🟢 GREEN : Code minimal pour faire passer
    - 🔵 REFACTOR : Améliorer sans casser les tests
- Le code généré doit être :
    - Lisible
    - Typé strictement
    - Facilement testable
- Préférer :
    - fonctions pures
    - injection de dépendances
- Toujours expliquer les décisions architecturales si ambiguës

---

## 🚫 INTERDIT

- Importer une feature depuis une autre feature
- Mettre de la logique métier dans un composant
- Coupler UI et API
- Muter une entity du domain

---

## ✅ OBJECTIF FINAL

Produire un code :

- Scalable
- Testable
- Lisible par une grande équipe
- Conforme aux standards BigTech (Google / Stripe / Uber-like)

🎯 UI ENGINEERING — BIGTECH STANDARDS (STRICT)

1. STATE MANAGEMENT PHILOSOPHY

Toujours préférer les états dérivés aux états locaux

Toujours préférer les queries (React Query) aux useState

useState est autorisé UNIQUEMENT pour :

inputs contrôlés

toggles UI (modal, dropdown)

états transitoires non persistants

❌ Interdit :

dupliquer des données déjà présentes dans le cache

stocker des listes fetchées dans useState

✅ Autorisé :

const { data } = useTasksQuery()
const filtered = useMemo(() => filterTasks(data), [data])

2. PURETÉ DES COMPOSANTS

Un composant UI doit être :

déterministe

sans effet de bord

purement fonctionnel

❌ Interdit dans un composant UI :

appels réseau

accès direct au cache

logique métier

transformation complexe

✅ Autorisé :

props

JSX

callbacks simples

🧩 COMPONENT DESIGN — CONTAINER & SPECIALIZATION
Pattern OBLIGATOIRE

Container Components

connectent hooks + données

orchestrent les interactions

Specialized Components

UI pure

aucune logique métier

TaskList.container.tsx
TaskList.view.tsx

Container
export function TaskListContainer() {
const tasks = useTasks()
return <TaskListView tasks={tasks} />
}

View
export function TaskListView({ tasks }: Props) {
return <ul>{tasks.map(...)}</ul>
}

♿ ACCESSIBILITÉ — NON NÉGOCIABLE

Tous les composants DOIVENT :

supporter le clavier

utiliser des balises sémantiques

exposer des aria-\* explicites

respecter WCAG AA

Règles strictes

❌ div clickable sans role

❌ onClick sans onKeyDown

❌ inputs sans label

❌ icônes sans aria-hidden ou aria-label

Exemple requis
<button
type="button"
aria-label="Delete task"
onClick={onDelete}

>   <TrashIcon aria-hidden />
> </button>

🎨 DESIGN SYSTEM — PIXEL PERFECT

Utiliser exclusivement :

shadcn/ui

Tailwind CSS

Interdit :

styles inline

valeurs arbitraires non justifiées

duplication de composants UI

Spacing & layout

Grid & flex uniquement

Système 8px strict

Typography scale cohérente

🎞 ANIMATIONS — FRAMER MOTION (ULTRA STRICT)
Philosophie

Les animations doivent accompagner, jamais distraire.

Règles

Utiliser uniquement :

opacity

transform

Durée max : 200ms

Ease : easeOut

❌ Interdit :

animations en boucle

spring excessif

animations décoratives

Exemple
<motion.div
initial={{ opacity: 0, y: 4 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.15, ease: "easeOut" }}

> {children}
> </motion.div>

🧠 CROSS-CUTTING CONCERNS (OBLIGATOIRE)

Les préoccupations transverses doivent être :

centralisées

réutilisables

jamais dupliquées

Exemples obligatoires

Logging

Error mapping

Permissions

Feature flags

Formatting

Validation

📁 Emplacement :

shared/
├── utils/
├── hooks/
├── config/

❌ Interdit :

gérer ces logiques dans les composants

dupliquer la logique dans les features

🧼 CLEAN CODE — RÈGLES STRICTES

Fonctions ≤ 20 lignes

1 fonction = 1 intention

Nommage explicite

Le code DOIT être auto-documenté

---

### 📝 COMMENTAIRES — PHILOSOPHIE MINIMALISTE

**Principe fondamental** : Le Clean Code élimine 95% des besoins de commentaires.
Un bon nommage et une bonne structure rendent le code auto-explicatif.

#### ✅ Commentaires AUTORISÉS (uniquement si nécessaire)

| Situation                                      | Exemple                                         |
| ---------------------------------------------- | ----------------------------------------------- |
| Explication d'une décision métier non évidente | `// Règle fiscale camerounaise: TVA 19.25%`     |
| Documentation d'API publique (JSDoc)           | `/** @description Crée une tâche */`            |
| Avertissement critique                         | `// ⚠️ Ne pas modifier: dépendance externe`     |
| TODO temporaire avec ticket                    | `// TODO(JIRA-123): Refactorer après migration` |
| Regex complexe                                 | `// Format: +237 6XX XXX XXX`                   |
| Workaround avec contexte                       | `// Contournement bug Next.js #12345`           |

#### ❌ Commentaires INTERDITS

| Type                                  | Problème                    | Solution                           |
| ------------------------------------- | --------------------------- | ---------------------------------- |
| Commentaire expliquant du code confus | Le code est illisible       | Refactorer le code                 |
| Commentaire redondant                 | `// Incrémente i` sur `i++` | Supprimer                          |
| Code commenté                         | Pollution                   | Supprimer (Git garde l'historique) |
| Commentaire obsolète                  | Désinformation              | Supprimer ou mettre à jour         |
| Séparateurs visuels                   | `// ========`               | Extraire en fonctions              |
| Journal de modifications              | `// Modifié le 12/12/24`    | Utiliser Git                       |

#### 💡 Règle d'or

> **Si tu ressens le besoin d'écrire un commentaire, demande-toi d'abord :**
> "Puis-je renommer cette variable/fonction pour que ce soit évident ?"

```typescript
// ❌ Mauvais
// Vérifie si l'utilisateur est majeur
if (user.age >= 18) { ... }

// ✅ Bon
const isAdult = user.age >= 18;
if (isAdult) { ... }

// ✅ Encore mieux
if (user.isAdult()) { ... }
```

---

❌ Interdit :

handleStuff

data, temp, any

logique imbriquée profonde

🧪 ERREURS & ÉTATS — UX PROFESSIONNELLE

Toujours gérer :

loading

empty

error

Jamais de null silencieux

if (isLoading) return <Skeleton />
if (error) return <ErrorState />
if (!data.length) return <EmptyState />

📏 STRICT PROJECT GUIDELINES

Toujours suivre :

conventions de nommage existantes

structure des dossiers

patterns définis

❌ Interdit :

raccourcis

quick fixes

hacks temporaires

TODO laissés en prod

🧠 PERFORMANCE & ROBUSTESSE

Utiliser :

useMemo

useCallback

Pas de re-render inutile

Pas de logique coûteuse dans le render

🛑 INTERDICTIONS ABSOLUES

Code superflu

Duplication

Side effects cachés

Dépendances implicites

Violation ESLint / Prettier

🏁 OBJECTIF FINAL

Le code produit DOIT :

être lisible par un senior BigTech

être testable sans mock complexe

être accessible

être pixel-perfect

respecter la Clean Architecture

durer plusieurs années sans dette

---
