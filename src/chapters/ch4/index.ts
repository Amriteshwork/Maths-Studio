import { lazy } from 'react'
import type { Chapter } from '../types'
import { allIds } from './ids'

export const chapter4: Chapter = {
  slug: 'ch-4',
  num: 4,
  title: 'Exploring Algebraic Identities',
  blurb: 'Squares and cubes that you can see, algebra tiles, factorising step by step, and fast mental arithmetic.',
  questionIds: allIds,
  sections: [
    { slug: 'squares', num: '4.1–4.2', title: 'Patterns and the square of a sum', component: lazy(() => import('./S1Squares')) },
    { slug: 'factorising', num: '4.3', title: 'Factorising with identities', component: lazy(() => import('./S2Factor')) },
    { slug: 'more', num: '4.4', title: 'More identities', component: lazy(() => import('./S3More')) },
    { slug: 'tiles', num: '4.5', title: 'Algebra tiles', component: lazy(() => import('./S4Tiles')) },
    { slug: 'splitting', num: '4.6', title: 'Splitting the middle term', component: lazy(() => import('./S5Split')) },
    { slug: 'cubes', num: '4.7', title: 'Cubes and new identities', component: lazy(() => import('./S6Cubes')) },
    { slug: 'fractions', num: '4.8', title: 'Simplifying rational expressions', component: lazy(() => import('./S7Rational')) },
    { slug: 'exercises', num: '✎', title: 'End-of-chapter exercises', component: lazy(() => import('./EndExercises')) },
    { slug: 'solutions', num: '✓', title: 'All textbook problems, solved', component: lazy(() => import('./WorkedSolutions')) },
    { slug: 'practice', num: '∞', title: 'Unlimited practice', component: lazy(() => import('./Practice')) },
    { slug: 'summary', num: '★', title: 'Chapter summary', component: lazy(() => import('./Summary')) },
  ],
}
