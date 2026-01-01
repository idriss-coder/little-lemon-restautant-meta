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

## 🎬 MOTION AVANCÉ — ANIMATIONS COMPLEXES (STRIKE-LIKE)

### Philosophie d'animation Premium

Les animations doivent créer une **narration visuelle fluide**. Chaque mouvement raconte une histoire et guide l'œil de l'utilisateur.

### Stack recommandée

```
motion (v12+)          → Animations déclaratives
@use-gesture/react     → Gestures avancées (drag, pinch, scroll)
lenis                  → Smooth scroll natif
```

### Installation complémentaire recommandée

```bash
pnpm add @use-gesture/react lenis
```

---

## 🎯 PATTERNS D'ANIMATION OBLIGATOIRES

### 1. Animation Variants — Structure Standard

Toujours définir les variants dans des fichiers séparés :

```
features/home/ui/animations/
├── hero.variants.ts
├── text-reveal.variants.ts
├── parallax.variants.ts
├── stagger.variants.ts
└── index.ts
```

**Exemple de variant file :**

```typescript
// hero.variants.ts
import type { Variants } from "motion/react";

export const heroContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.3,
        },
    },
};

export const heroItemVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: [0.25, 0.46, 0.45, 0.94], // easeOutQuad
        },
    },
};
```

### 2. Easing Curves — Bibliothèque Standard

Définir dans `shared/config/easing.ts` :

```typescript
export const easing = {
    // Entrées douces
    easeOutQuad: [0.25, 0.46, 0.45, 0.94],
    easeOutCubic: [0.215, 0.61, 0.355, 1],
    easeOutQuart: [0.165, 0.84, 0.44, 1],
    easeOutExpo: [0.19, 1, 0.22, 1],

    // Interactions snappy
    easeOutBack: [0.175, 0.885, 0.32, 1.275],

    // Premium smooth (Strike-like)
    smooth: [0.6, 0.01, 0.05, 0.95],
    smoothOut: [0.16, 1, 0.3, 1],

    // Spring configs
    spring: { type: "spring", stiffness: 100, damping: 15 },
    springSnappy: { type: "spring", stiffness: 400, damping: 30 },
    springBouncy: { type: "spring", stiffness: 300, damping: 20 },
} as const;
```

---

## 📜 SCROLL ANIMATIONS — PATTERNS AVANCÉS

### 1. Scroll Progress Hook

```typescript
// shared/hooks/useScrollProgress.ts
import { useScroll, useTransform, MotionValue } from "motion/react";
import { RefObject } from "react";

interface ScrollProgressOptions {
    target?: RefObject<HTMLElement>;
    offset?: [string, string];
}

export function useScrollProgress(options?: ScrollProgressOptions) {
    const { scrollYProgress } = useScroll({
        target: options?.target,
        offset: options?.offset ?? ["start end", "end start"],
    });

    return scrollYProgress;
}
```

### 2. Parallax Pattern

```typescript
// shared/hooks/useParallax.ts
import { useTransform, MotionValue } from "motion/react";

export function useParallax(scrollProgress: MotionValue<number>, distance: number = 100) {
    return useTransform(scrollProgress, [0, 1], [-distance, distance]);
}
```

**Usage dans un composant :**

```tsx
function ParallaxImage({ src, speed = 50 }: Props) {
    const ref = useRef<HTMLDivElement>(null);
    const progress = useScrollProgress({ target: ref });
    const y = useParallax(progress, speed);

    return (
        <div ref={ref} className="overflow-hidden">
            <motion.img src={src} style={{ y }} className="scale-110" />
        </div>
    );
}
```

### 3. Scroll-Triggered Reveal

```typescript
// shared/hooks/useScrollReveal.ts
import { useInView } from "motion/react";
import { useRef } from "react";

export function useScrollReveal(options?: { once?: boolean; margin?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, {
        once: options?.once ?? true,
        margin: options?.margin ?? "-100px",
    });

    return { ref, isInView };
}
```

---

## ✨ TEXT ANIMATIONS — STRIKE STYLE

### 1. Character Split Animation

```typescript
// features/home/ui/components/AnimatedText/AnimatedText.tsx
'use client'

import { motion } from 'motion/react'
import { useMemo } from 'react'
import { easing } from '@/shared/config/easing'

interface AnimatedTextProps {
  text: string
  className?: string
  delay?: number
}

export function AnimatedText({ text, className, delay = 0 }: AnimatedTextProps) {
  const characters = useMemo(() => text.split(''), [text])

  return (
    <motion.span
      initial="hidden"
      animate="visible"
      className={className}
      aria-label={text}
    >
      {characters.map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.5,
                delay: delay + i * 0.03,
                ease: easing.smoothOut,
              },
            },
          }}
          className="inline-block"
          style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
        >
          {char}
        </motion.span>
      ))}
    </motion.span>
  )
}
```

### 2. Word Split avec Mask Reveal

```typescript
// features/home/ui/components/MaskReveal/MaskReveal.tsx
'use client'

import { motion } from 'motion/react'
import { useScrollReveal } from '@/shared/hooks/useScrollReveal'

interface MaskRevealProps {
  children: string
  className?: string
}

export function MaskReveal({ children, className }: MaskRevealProps) {
  const { ref, isInView } = useScrollReveal()
  const words = children.split(' ')

  return (
    <span ref={ref} className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.25em]">
          <motion.span
            className="inline-block"
            initial={{ y: '100%' }}
            animate={isInView ? { y: 0 } : { y: '100%' }}
            transition={{
              duration: 0.6,
              delay: i * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  )
}
```

### 3. Line Reveal (Pour paragraphes)

```typescript
// features/home/ui/components/LineReveal/LineReveal.tsx
'use client'

import { motion } from 'motion/react'
import { useScrollReveal } from '@/shared/hooks/useScrollReveal'

export function LineReveal({ children }: { children: React.ReactNode }) {
  const { ref, isInView } = useScrollReveal()

  return (
    <div ref={ref} className="overflow-hidden">
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  )
}
```

---

## 🎭 STAGGER ANIMATIONS — ORCHESTRATION

### Pattern de Stagger Container

```typescript
// features/home/ui/components/StaggerContainer/StaggerContainer.tsx
'use client'

import { motion, Variants } from 'motion/react'
import { ReactNode } from 'react'

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
}

interface StaggerContainerProps {
  children: ReactNode
  className?: string
}

export function StaggerContainer({ children, className }: StaggerContainerProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className }: StaggerContainerProps) {
  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  )
}
```

---

## 🌊 SMOOTH SCROLL — LENIS INTEGRATION

### Setup obligatoire pour animations premium

```typescript
// shared/providers/SmoothScrollProvider.tsx
'use client'

import { ReactLenis } from 'lenis/react'
import { ReactNode } from 'react'

interface SmoothScrollProviderProps {
  children: ReactNode
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        duration: 1.2,
        smoothWheel: true,
        wheelMultiplier: 1,
      }}
    >
      {children}
    </ReactLenis>
  )
}
```

**Dans layout.tsx :**

```tsx
import { SmoothScrollProvider } from "@/shared/providers/SmoothScrollProvider";

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="fr">
            <body>
                <SmoothScrollProvider>{children}</SmoothScrollProvider>
            </body>
        </html>
    );
}
```

---

## 🖼 HERO SECTION — PATTERN COMPLET

### Structure de fichiers

```
features/home/ui/
├── sections/
│   └── Hero/
│       ├── Hero.container.tsx
│       ├── Hero.view.tsx
│       ├── Hero.variants.ts
│       ├── components/
│       │   ├── HeroTitle.tsx
│       │   ├── HeroSubtitle.tsx
│       │   ├── HeroMedia.tsx
│       │   └── HeroCTA.tsx
│       └── index.ts
```

### Hero Container Pattern

```typescript
// features/home/ui/sections/Hero/Hero.container.tsx
'use client'

import { useHeroAnimationState } from '@/features/home/hooks/useHeroAnimationState'
import { HeroView } from './Hero.view'

export function HeroContainer() {
  const { isLoaded, onAnimationComplete } = useHeroAnimationState()

  return (
    <HeroView
      isLoaded={isLoaded}
      onAnimationComplete={onAnimationComplete}
    />
  )
}
```

### Hero View Pattern

```typescript
// features/home/ui/sections/Hero/Hero.view.tsx
'use client'

import { motion } from 'motion/react'
import { heroContainerVariants, heroItemVariants } from './Hero.variants'
import { HeroTitle } from './components/HeroTitle'
import { HeroSubtitle } from './components/HeroSubtitle'
import { HeroCTA } from './components/HeroCTA'
import { HeroMedia } from './components/HeroMedia'

interface HeroViewProps {
  isLoaded: boolean
  onAnimationComplete?: () => void
}

export function HeroView({ isLoaded, onAnimationComplete }: HeroViewProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <motion.div
        variants={heroContainerVariants}
        initial="hidden"
        animate={isLoaded ? 'visible' : 'hidden'}
        onAnimationComplete={onAnimationComplete}
        className="container relative z-10"
      >
        <motion.div variants={heroItemVariants}>
          <HeroTitle />
        </motion.div>

        <motion.div variants={heroItemVariants}>
          <HeroSubtitle />
        </motion.div>

        <motion.div variants={heroItemVariants}>
          <HeroCTA />
        </motion.div>
      </motion.div>

      <HeroMedia />
    </section>
  )
}
```

---

## ⚡ PERFORMANCE ANIMATIONS — RÈGLES STRICTES

### ✅ Propriétés GPU-accelerated UNIQUEMENT

```typescript
// AUTORISÉ — Composited properties
transform: (translateX(), translateY(), translateZ());
transform: (scale(), rotate());
opacity;

// ❌ INTERDIT — Trigger layout/paint
(width, height);
(top, left, right, bottom);
(margin, padding);
border - radius(animation);
box - shadow(animation);
```

### will-change — Usage strict

```typescript
// Appliquer uniquement sur les éléments animés
<motion.div
  className="will-change-transform"
  animate={{ x: 100 }}
/>

// Retirer après animation si statique
```

### Lazy Animation Loading

```typescript
// Pour les sections below-the-fold
import dynamic from "next/dynamic";

const HeavyAnimatedSection = dynamic(
    () => import("./HeavyAnimatedSection").then((mod) => mod.HeavyAnimatedSection),
    { ssr: false }
);
```

### useReducedMotion — Accessibilité obligatoire

```typescript
import { useReducedMotion } from 'motion/react'

export function AnimatedComponent() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      animate={{
        y: shouldReduceMotion ? 0 : 20,
        opacity: 1
      }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.6
      }}
    />
  )
}
```

---

## 🎥 ANIMATION TIMELINE — ORCHESTRATION COMPLEXE

### Pattern pour séquences d'animations

```typescript
// features/home/hooks/useHeroTimeline.ts
import { useAnimate, stagger } from "motion/react";
import { useEffect } from "react";

export function useHeroTimeline() {
    const [scope, animate] = useAnimate();

    useEffect(() => {
        const sequence = async () => {
            // Phase 1: Background reveal
            await animate(".hero-bg", { opacity: 1 }, { duration: 0.8 });

            // Phase 2: Title characters
            await animate(
                ".hero-title span",
                { y: [40, 0], opacity: [0, 1] },
                { duration: 0.6, delay: stagger(0.03), ease: [0.16, 1, 0.3, 1] }
            );

            // Phase 3: Subtitle + CTA simultané
            animate(".hero-subtitle", { opacity: [0, 1], y: [20, 0] }, { duration: 0.5 });
            await animate(".hero-cta", { opacity: [0, 1], y: [20, 0] }, { duration: 0.5 });
        };

        sequence();
    }, [animate]);

    return scope;
}
```

---

## 🔧 DEBUGGING ANIMATIONS

### Motion DevTools

```typescript
// En développement uniquement
import { MotionConfig } from 'motion/react'

export function AnimationDebugProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
    </MotionConfig>
  )
}
```

### Console logging pour debug

```typescript
<motion.div
  onAnimationStart={() => console.log('Animation started')}
  onAnimationComplete={() => console.log('Animation complete')}
/>
```

---

## 📁 STRUCTURE FICHIERS ANIMATIONS — OBLIGATOIRE

```
features/home/
├── hooks/
│   ├── useHeroAnimationState.ts
│   ├── useHeroTimeline.ts
│   └── useSectionProgress.ts
├── ui/
│   ├── animations/
│   │   ├── variants/
│   │   │   ├── hero.variants.ts
│   │   │   ├── features.variants.ts
│   │   │   └── index.ts
│   │   └── components/
│   │       ├── AnimatedText.tsx
│   │       ├── MaskReveal.tsx
│   │       ├── ParallaxImage.tsx
│   │       └── index.ts
│   ├── sections/
│   │   ├── Hero/
│   │   ├── Features/
│   │   └── CTA/
│   └── components/
│       └── (composants spécifiques)
└── index.ts

shared/
├── config/
│   └── easing.ts
├── hooks/
│   ├── useScrollProgress.ts
│   ├── useScrollReveal.ts
│   ├── useParallax.ts
│   └── useReducedMotion.ts
└── providers/
    └── SmoothScrollProvider.tsx
```

---

## 🚫 INTERDICTIONS ANIMATIONS

- ❌ Animations > 1s sauf scroll-driven
- ❌ Spring avec stiffness < 50 (trop mou)
- ❌ Ignorer prefers-reduced-motion
- ❌ Animations auto-play sur vidéo/son
- ❌ Flash of unstyled animation (FOUA)
- ❌ Z-index wars dans les animations

---

## ✅ CHECKLIST AVANT MERGE (ANIMATIONS)

- [ ] Toutes les animations respectent prefers-reduced-motion
- [ ] Performance: uniquement transform/opacity animés
- [ ] Variants externalisées dans fichiers dédiés
- [ ] Smooth scroll fonctionnel
- [ ] Pas de layout shift (CLS = 0)
- [ ] Animations testées sur mobile
- [ ] Loading states animés
- [ ] Accessibilité clavier préservée

---

## 📦 STACK TECHNIQUE — PACKAGES & VERSIONS

### Core Framework

| Package     | Version | Description                                       |
| ----------- | ------- | ------------------------------------------------- |
| `next`      | 16.0.10 | Framework React avec SSR/SSG, App Router          |
| `react`     | 19.2.1  | Bibliothèque UI (React 19 avec Server Components) |
| `react-dom` | 19.2.1  | Rendu React pour le DOM                           |

### UI & Design System

| Package                | Version | Description                           |
| ---------------------- | ------- | ------------------------------------- |
| `@radix-ui/react-slot` | ^1.2.4  | Primitives accessibles pour shadcn/ui |
| `tailwindcss`          | ^4      | Framework CSS utilitaire              |
| `@tailwindcss/postcss` | ^4      | Plugin PostCSS pour Tailwind v4       |
| `tw-animate-css`       | ^1.4.0  | Classes d'animation Tailwind          |

### Animations

| Package  | Version   | Description                             |
| -------- | --------- | --------------------------------------- |
| `motion` | ^12.23.26 | Animations déclaratives (Framer Motion) |

### TypeScript & Typage

| Package            | Version | Description                 |
| ------------------ | ------- | --------------------------- |
| `typescript`       | ^5      | Superset typé de JavaScript |
| `@types/node`      | ^20     | Types pour Node.js          |
| `@types/react`     | ^19     | Types pour React 19         |
| `@types/react-dom` | ^19     | Types pour React DOM        |

### Linting & Formatting

| Package                            | Version | Description                                              |
| ---------------------------------- | ------- | -------------------------------------------------------- |
| `eslint`                           | ^9      | Linter JavaScript/TypeScript                             |
| `eslint-config-next`               | 16.0.10 | Config ESLint officielle Next.js                         |
| `eslint-config-prettier`           | ^10.1.8 | Désactive les règles ESLint conflictuelles avec Prettier |
| `eslint-plugin-prettier`           | ^5.5.4  | Intègre Prettier comme règle ESLint                      |
| `eslint-plugin-import`             | ^2.32.0 | Règles pour les imports ES6                              |
| `eslint-plugin-unused-imports`     | ^4.3.0  | Détecte et supprime les imports inutilisés               |
| `@typescript-eslint/eslint-plugin` | ^8.50.0 | Règles ESLint pour TypeScript                            |
| `@typescript-eslint/parser`        | ^8.50.0 | Parser TypeScript pour ESLint                            |
| `prettier`                         | ^3.7.4  | Formateur de code                                        |

### Git Hooks & Quality

| Package       | Version | Description                         |
| ------------- | ------- | ----------------------------------- |
| `husky`       | ^9.1.7  | Git hooks modernes                  |
| `lint-staged` | ^16.2.7 | Lint uniquement les fichiers stagés |

---

## ⚙️ CONFIGURATION FILES

### `tsconfig.json` — Configuration TypeScript

```json
{
    "compilerOptions": {
        "target": "ES2017",
        "strict": true,
        "moduleResolution": "bundler",
        "jsx": "react-jsx",
        "paths": {
            "@/*": ["./src/*"]
        }
    }
}
```

**Points clés :**

- `strict: true` → Typage strict obligatoire
- `@/*` → Alias pour `./src/*`
- `moduleResolution: "bundler"` → Résolution moderne pour Next.js

### `eslint.config.mjs` — Configuration ESLint

**Règles principales activées :**

| Catégorie        | Règles                                                           |
| ---------------- | ---------------------------------------------------------------- |
| **Qualité code** | `max-lines: 300`, `max-lines-per-function: 70`, `complexity: 15` |
| **Imports**      | Ordre alphabétique, groupés par type, pas de cycles              |
| **TypeScript**   | `no-explicit-any: warn`, `consistent-type-imports: error`        |
| **React**        | Hooks validés, pas de fragments inutiles, self-closing           |
| **Style**        | Prettier enforced, `prefer-const`, `no-var`                      |

**Fichiers ignorés :**

- `.next/**`, `out/**`, `build/**`, `dist/**`
- `src/components/ui/**` (shadcn généré)

### `components.json` — Configuration shadcn/ui

```json
{
    "style": "new-york",
    "rsc": true,
    "tailwind": {
        "baseColor": "neutral",
        "cssVariables": true
    },
    "aliases": {
        "ui": "@/shared/ui",
        "utils": "@/shared/utils",
        "hooks": "@/shared/hooks"
    }
}
```

**Points clés :**

- Style `new-york` (plus moderne que default)
- RSC activé (React Server Components)
- CSS variables pour le theming
- Aliases mappés vers `shared/`

### `lint-staged` — Configuration dans `package.json`

```json
{
    "lint-staged": {
        "*.{js,jsx,ts,tsx}": ["eslint --fix", "prettier --write"],
        "*.{json,md,css,scss}": ["prettier --write"]
    }
}
```

---

## 🐺 HUSKY — GIT HOOKS

### Configuration actuelle

**`pre-commit`** — Exécute avant chaque commit :

```bash
pnpm lint-staged
```

### Hooks recommandés à ajouter

#### 1. Installation des packages de test

```bash
pnpm add -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom @vitejs/plugin-react happy-dom
```

#### 2. Configuration Vitest (`vitest.config.ts`)

```typescript
import react from "@vitejs/plugin-react";
import { resolve } from "path";
import { defineConfig } from "vitest/config";

export default defineConfig({
    plugins: [react()],
    test: {
        globals: true,
        environment: "happy-dom",
        setupFiles: ["./src/test/setup.ts"],
        include: ["**/*.{test,spec}.{ts,tsx}"],
        coverage: {
            provider: "v8",
            reporter: ["text", "json", "html"],
            exclude: [
                "node_modules/",
                "src/test/",
                "**/*.d.ts",
                "src/shared/ui/**", // shadcn
            ],
        },
    },
    resolve: {
        alias: {
            "@": resolve(__dirname, "./src"),
        },
    },
});
```

#### 3. Setup file (`src/test/setup.ts`)

```typescript
import "@testing-library/jest-dom/vitest";
```

#### 4. Scripts à ajouter dans `package.json`

```json
{
    "scripts": {
        "test": "vitest",
        "test:run": "vitest run",
        "test:coverage": "vitest run --coverage",
        "test:ui": "vitest --ui",
        "test:watch": "vitest --watch"
    }
}
```

#### 5. Hook `pre-commit` amélioré

```bash
# .husky/pre-commit
pnpm lint-staged
pnpm test:run --passWithNoTests
```

#### 6. Hook `pre-push` (recommandé)

Créer `.husky/pre-push` :

```bash
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

pnpm test:run
pnpm build
```

---

## 🔴🟢🔵 TDD — TEST-DRIVEN DEVELOPMENT (PRIORITAIRE)

### Philosophie TDD — OBLIGATOIRE

Le TDD est l'approche **PRIORITAIRE** pour tout développement. Aucune feature ne doit être développée sans suivre le cycle Red-Green-Refactor.

### Le Cycle TDD (Red-Green-Refactor)

```
    ┌─────────────────────────────────────────────┐
    │                                             │
    │   🔴 RED                                    │
    │   Écrire un test qui échoue                 │
    │                                             │
    └──────────────────┬──────────────────────────┘
                       │
                       ▼
    ┌─────────────────────────────────────────────┐
    │                                             │
    │   🟢 GREEN                                  │
    │   Écrire le minimum de code pour passer     │
    │                                             │
    └──────────────────┬──────────────────────────┘
                       │
                       ▼
    ┌─────────────────────────────────────────────┐
    │                                             │
    │   🔵 REFACTOR                               │
    │   Améliorer le code sans casser les tests   │
    │                                             │
    └──────────────────┬──────────────────────────┘
                       │
                       └──────────► Répéter
```

### Règles TDD STRICTES

1. **❌ JAMAIS écrire du code de production sans test échoué d'abord**
2. **❌ JAMAIS écrire plus qu'un test échoué à la fois**
3. **❌ JAMAIS écrire plus de code que nécessaire pour faire passer le test**
4. **✅ TOUJOURS commencer par le test le plus simple**
5. **✅ TOUJOURS refactorer après le GREEN**

### Workflow TDD — Étape par Étape

#### Phase 1 : 🔴 RED — Écrire le test qui échoue

```typescript
// 1. Créer le fichier test AVANT le fichier d'implémentation
// features/tasks/domain/entities/Task.test.ts

import { describe, it, expect } from "vitest";
import { Task } from "./Task"; // ⚠️ N'existe pas encore !

describe("Task Entity", () => {
    describe("create", () => {
        it("should create a task with valid title", () => {
            // Arrange
            const title = "Ma première tâche";

            // Act
            const task = Task.create({ title });

            // Assert
            expect(task.title).toBe(title);
            expect(task.status).toBe("pending");
        });
    });
});
```

**Vérifier que le test échoue :**

```bash
pnpm test:run
# ❌ FAILED - Cannot find module './Task'
```

#### Phase 2 : 🟢 GREEN — Code minimal pour passer

```typescript
// features/tasks/domain/entities/Task.ts
// Écrire LE MINIMUM pour faire passer le test

export class Task {
    constructor(
        public readonly title: string,
        public readonly status: string = "pending"
    ) {}

    static create({ title }: { title: string }): Task {
        return new Task(title);
    }
}
```

**Vérifier que le test passe :**

```bash
pnpm test:run
# ✅ PASSED
```

#### Phase 3 : 🔵 REFACTOR — Améliorer

```typescript
// features/tasks/domain/entities/Task.ts
// Améliorer le code SANS casser les tests

type TaskStatus = "pending" | "in_progress" | "completed";

interface CreateTaskDTO {
    title: string;
    status?: TaskStatus;
}

export class Task {
    private constructor(
        public readonly title: string,
        public readonly status: TaskStatus
    ) {}

    static create({ title, status = "pending" }: CreateTaskDTO): Task {
        return new Task(title, status);
    }
}
```

**Vérifier que les tests passent toujours :**

```bash
pnpm test:run
# ✅ PASSED
```

### Ajouter les cas limites (Continuer le cycle)

#### 🔴 RED — Nouveau test

```typescript
it("should throw error for empty title", () => {
    expect(() => Task.create({ title: "" })).toThrow("Title cannot be empty");
});
```

#### 🟢 GREEN — Faire passer

```typescript
static create({ title, status = "pending" }: CreateTaskDTO): Task {
    if (!title.trim()) {
        throw new Error("Title cannot be empty");
    }
    return new Task(title, status);
}
```

#### 🔵 REFACTOR — Extraire la validation

```typescript
export class Task {
    private static validateTitle(title: string): void {
        if (!title.trim()) {
            throw new Error("Title cannot be empty");
        }
    }

    static create({ title, status = "pending" }: CreateTaskDTO): Task {
        Task.validateTitle(title);
        return new Task(title, status);
    }
}
```

---

### TDD pour les Use Cases

```typescript
// features/tasks/application/createTask.usecase.test.ts
import { describe, it, expect, vi, beforeEach } from "vitest";
import { CreateTaskUseCase } from "./createTask.usecase";
import { type TaskRepository } from "../domain/ports/TaskRepository";

describe("CreateTaskUseCase", () => {
    let useCase: CreateTaskUseCase;
    let mockRepository: TaskRepository;

    beforeEach(() => {
        // 🔴 RED: Définir le contrat attendu
        mockRepository = {
            save: vi.fn(),
            findById: vi.fn(),
            findAll: vi.fn(),
        };
        useCase = new CreateTaskUseCase(mockRepository);
    });

    it("should save task to repository", async () => {
        // Arrange
        const input = { title: "New Task" };

        // Act
        await useCase.execute(input);

        // Assert
        expect(mockRepository.save).toHaveBeenCalledTimes(1);
        expect(mockRepository.save).toHaveBeenCalledWith(
            expect.objectContaining({ title: "New Task" })
        );
    });

    it("should return created task", async () => {
        // Arrange
        const input = { title: "New Task" };

        // Act
        const result = await useCase.execute(input);

        // Assert
        expect(result.title).toBe("New Task");
        expect(result.status).toBe("pending");
    });
});
```

---

### TDD pour les Hooks React

```typescript
// features/tasks/hooks/useCreateTask.test.tsx
import { renderHook, waitFor, act } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { useCreateTask } from "./useCreateTask";
import { TestWrapper } from "@/test/utils/TestWrapper";

describe("useCreateTask", () => {
    it("should be idle initially", () => {
        const { result } = renderHook(() => useCreateTask(), {
            wrapper: TestWrapper,
        });

        expect(result.current.isPending).toBe(false);
        expect(result.current.isSuccess).toBe(false);
    });

    it("should create task on mutate", async () => {
        const { result } = renderHook(() => useCreateTask(), {
            wrapper: TestWrapper,
        });

        act(() => {
            result.current.mutate({ title: "New Task" });
        });

        await waitFor(() => {
            expect(result.current.isSuccess).toBe(true);
        });
    });
});
```

---

### TDD pour les Composants

```typescript
// features/tasks/ui/components/CreateTaskForm/CreateTaskForm.test.tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { CreateTaskForm } from "./CreateTaskForm";

describe("CreateTaskForm", () => {
    // 🔴 RED: Définir le comportement attendu
    it("should render input and submit button", () => {
        render(<CreateTaskForm onSubmit={vi.fn()} />);

        expect(screen.getByRole("textbox", { name: /title/i })).toBeInTheDocument();
        expect(screen.getByRole("button", { name: /create/i })).toBeInTheDocument();
    });

    it("should call onSubmit with title on form submission", async () => {
        const user = userEvent.setup();
        const onSubmit = vi.fn();

        render(<CreateTaskForm onSubmit={onSubmit} />);

        await user.type(screen.getByRole("textbox", { name: /title/i }), "New Task");
        await user.click(screen.getByRole("button", { name: /create/i }));

        expect(onSubmit).toHaveBeenCalledWith({ title: "New Task" });
    });

    it("should disable submit button when input is empty", () => {
        render(<CreateTaskForm onSubmit={vi.fn()} />);

        expect(screen.getByRole("button", { name: /create/i })).toBeDisabled();
    });

    it("should clear input after successful submission", async () => {
        const user = userEvent.setup();
        const onSubmit = vi.fn();

        render(<CreateTaskForm onSubmit={onSubmit} />);

        const input = screen.getByRole("textbox", { name: /title/i });
        await user.type(input, "New Task");
        await user.click(screen.getByRole("button", { name: /create/i }));

        expect(input).toHaveValue("");
    });
});
```

---

### 📋 CHECKLIST TDD OBLIGATOIRE

Avant chaque développement :

- [ ] Test écrit AVANT le code
- [ ] Test vérifié comme échoué (🔴)
- [ ] Code minimal écrit pour passer (🟢)
- [ ] Refactoring effectué (🔵)
- [ ] Cycle répété pour chaque comportement

### Commandes TDD

```bash
# Mode watch pour le cycle TDD (RECOMMANDÉ)
pnpm test:watch

# Lancer un seul fichier de test
pnpm test:watch Task.test.ts

# Voir la couverture pendant le TDD
pnpm test:coverage --watch
```

---

### ❌ ANTI-PATTERNS TDD À ÉVITER

| Anti-Pattern                     | Problème        | Solution                                     |
| -------------------------------- | --------------- | -------------------------------------------- |
| Écrire le code avant le test     | Pas de TDD      | Toujours test first                          |
| Tests trop gros                  | Cycle trop long | Un comportement = un test                    |
| Ignorer le refactoring           | Dette technique | Refactorer à chaque GREEN                    |
| Mocker tout                      | Tests fragiles  | Mocker uniquement les dépendances externes   |
| Tests couplés à l'implémentation | Tests cassants  | Tester le comportement, pas l'implémentation |

---

### ✅ BÉNÉFICES DU TDD

- **Design émergent** : Le code est naturellement découplé et testable
- **Documentation vivante** : Les tests documentent le comportement
- **Confiance** : Refactoring sans peur de régression
- **Feedback rapide** : Erreurs détectées immédiatement
- **Coverage naturel** : Pas besoin de "rattraper" les tests

---

## 🧪 TESTING STRATEGY — PYRAMIDE DE TESTS

### Pyramide de tests

```
        ╱╲
       ╱  ╲      E2E Tests (Playwright)
      ╱────╲     → Parcours utilisateur critiques
     ╱      ╲
    ╱────────╲   Integration Tests
   ╱          ╲  → Hooks + Services + API
  ╱────────────╲
 ╱              ╲ Unit Tests (Vitest)
╱────────────────╲ → Domain, Utils, Pure functions
```

### Structure des tests par feature

```
features/home/
├── domain/
│   ├── entities/
│   │   ├── Task.ts
│   │   └── Task.test.ts          ← Test unitaire entity
│   └── rules/
│       ├── taskRules.ts
│       └── taskRules.test.ts     ← Test règles métier
├── application/
│   ├── getTasks.usecase.ts
│   └── getTasks.usecase.test.ts  ← Test use case
├── hooks/
│   ├── useTasks.ts
│   └── useTasks.test.tsx         ← Test hook (integration)
└── ui/
    └── components/
        ├── TaskCard/
        │   ├── TaskCard.view.tsx
        │   └── TaskCard.test.tsx ← Test composant
```

### Types de tests et quand les utiliser

#### 1. Tests Unitaires (OBLIGATOIRES)

**Quoi tester :**

- ✅ Entities du domain
- ✅ Règles métier pures
- ✅ Fonctions utilitaires (`shared/utils`)
- ✅ Mappers
- ✅ Use cases (avec mocks des repositories)

**Exemple test entity :**

```typescript
// features/tasks/domain/entities/Task.test.ts
import { describe, it, expect } from "vitest";
import { Task } from "./Task";

describe("Task Entity", () => {
    it("should create a valid task", () => {
        const task = Task.create({ title: "Test", status: "pending" });
        expect(task.isValid()).toBe(true);
    });

    it("should not allow empty title", () => {
        expect(() => Task.create({ title: "", status: "pending" })).toThrow(
            "Title cannot be empty"
        );
    });

    it("should be immutable", () => {
        const task = Task.create({ title: "Test", status: "pending" });
        const updated = task.complete();

        expect(task.status).toBe("pending");
        expect(updated.status).toBe("completed");
    });
});
```

#### 2. Tests d'Intégration (RECOMMANDÉS)

**Quoi tester :**

- ✅ Hooks React avec React Query
- ✅ Services orchestrant plusieurs use cases
- ✅ Composants container avec leurs hooks

**Exemple test hook :**

```typescript
// features/tasks/hooks/useTasks.test.tsx
import { renderHook, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { describe, it, expect, vi } from 'vitest'
import { useTasks } from './useTasks'

const createWrapper = () => {
    const queryClient = new QueryClient({
        defaultOptions: { queries: { retry: false } },
    })
    return ({ children }) => (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    )
}

describe('useTasks', () => {
    it('should fetch tasks successfully', async () => {
        const { result } = renderHook(() => useTasks(), {
            wrapper: createWrapper(),
        })

        await waitFor(() => expect(result.current.isSuccess).toBe(true))
        expect(result.current.data).toHaveLength(3)
    })
})
```

#### 3. Tests de Composants (OBLIGATOIRES pour les composants métier)

**Quoi tester :**

- ✅ Rendu correct avec différentes props
- ✅ Comportement utilisateur (clicks, inputs)
- ✅ États (loading, error, empty)
- ✅ Accessibilité

**Exemple test composant :**

```typescript
// features/tasks/ui/components/TaskCard/TaskCard.test.tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { TaskCardView } from './TaskCard.view'

describe('TaskCardView', () => {
    const defaultProps = {
        task: { id: '1', title: 'Test Task', status: 'pending' },
        onComplete: vi.fn(),
        onDelete: vi.fn(),
    }

    it('renders task title', () => {
        render(<TaskCardView {...defaultProps} />)
        expect(screen.getByText('Test Task')).toBeInTheDocument()
    })

    it('calls onComplete when complete button is clicked', async () => {
        const user = userEvent.setup()
        render(<TaskCardView {...defaultProps} />)

        await user.click(screen.getByRole('button', { name: /complete/i }))
        expect(defaultProps.onComplete).toHaveBeenCalledWith('1')
    })

    it('is accessible', () => {
        render(<TaskCardView {...defaultProps} />)
        expect(screen.getByRole('article')).toBeInTheDocument()
        expect(screen.getByRole('button', { name: /delete/i })).toBeInTheDocument()
    })
})
```

#### 4. Tests E2E (OPTIONNELS mais recommandés)

**Installation Playwright :**

```bash
pnpm add -D @playwright/test
npx playwright install
```

**Quoi tester :**

- ✅ Parcours utilisateur critiques
- ✅ Flows d'authentification
- ✅ Checkout / paiement
- ✅ Formulaires multi-étapes

---

## 📋 CHECKLIST TESTS AVANT MERGE

### Minimum requis (TDD)

- [ ] ✅ Approche TDD respectée (test-first)
- [ ] 🔴 Tests écrits AVANT le code d'implémentation
- [ ] 🟢 Code minimal pour faire passer les tests
- [ ] 🔵 Refactoring effectué après chaque GREEN
- [ ] Tests unitaires pour toute nouvelle entity
- [ ] Tests unitaires pour toute nouvelle règle métier
- [ ] Tests pour les use cases
- [ ] Tests des hooks custom
- [ ] Coverage > 70% sur le nouveau code

### Commandes de vérification

```bash
# Vérifier que tous les tests passent
pnpm test:run

# Vérifier la couverture
pnpm test:coverage

# Lancer les tests en mode watch pendant le dev
pnpm test:watch
```

---

## 🚫 CE QU'IL NE FAUT PAS TESTER

- ❌ Composants shadcn/ui (déjà testés)
- ❌ Configuration Next.js
- ❌ Styles CSS / Tailwind
- ❌ Bibliothèques tierces
- ❌ Code généré automatiquement

---

## ✅ NAMING CONVENTIONS TESTS

| Type             | Pattern                 | Exemple                           |
| ---------------- | ----------------------- | --------------------------------- |
| Unit test        | `*.test.ts`             | `Task.test.ts`                    |
| Component test   | `*.test.tsx`            | `TaskCard.test.tsx`               |
| Integration test | `*.integration.test.ts` | `taskService.integration.test.ts` |
| E2E test         | `*.e2e.ts`              | `checkout.e2e.ts`                 |

---

## 📁 STRUCTURE FICHIERS TESTS

```
src/
├── test/
│   ├── setup.ts                    ← Setup global Vitest
│   ├── mocks/
│   │   ├── handlers.ts             ← MSW handlers
│   │   └── server.ts               ← MSW server
│   └── utils/
│       ├── renderWithProviders.tsx ← Wrapper avec tous les providers
│       └── createMockTask.ts       ← Factories pour les tests
├── features/
│   └── tasks/
│       ├── domain/
│       │   └── *.test.ts
│       ├── application/
│       │   └── *.test.ts
│       └── hooks/
│           └── *.test.tsx
└── shared/
    └── utils/
        └── *.test.ts
```
