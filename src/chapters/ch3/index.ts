import { lazy } from 'react'
import type { Chapter } from '../types'
import { allIds } from './ids'

export const chapter3: Chapter = {
  slug: 'ch-3',
  num: 3,
  title: 'The World of Numbers',
  blurb: 'From pebbles and zero to fractions, √2 and π: how the number line was filled, and what decimals tell us.',
  questionIds: allIds,
  sections: [
    { slug: 'counting', num: '3.1', title: 'The need to count', component: lazy(() => import('./S1Counting')) },
    { slug: 'zero', num: '3.2–3.3', title: 'Zero, fortunes and debts', component: lazy(() => import('./S2Integers')) },
    { slug: 'rationals', num: '3.4', title: 'Fractions and rational numbers', component: lazy(() => import('./S3Rationals')) },
    { slug: 'line', num: '3.4', title: 'The number line and its density', component: lazy(() => import('./S4Line')) },
    { slug: 'irrationals', num: '3.5', title: 'Irrational numbers', component: lazy(() => import('./S5Irrational')) },
    { slug: 'decimals', num: '3.6', title: 'Decimals that end or repeat', component: lazy(() => import('./S6Decimals')) },
    { slug: 'cyclic', num: '3.6–3.7', title: 'Cyclic numbers and the real line', component: lazy(() => import('./S7Real')) },
    { slug: 'exercises', num: '✎', title: 'End-of-chapter exercises', component: lazy(() => import('./EndExercises')) },
    { slug: 'solutions', num: '✓', title: 'All textbook problems, solved', component: lazy(() => import('./WorkedSolutions')) },
    { slug: 'practice', num: '∞', title: 'Unlimited practice', component: lazy(() => import('./Practice')) },
    { slug: 'summary', num: '★', title: 'Chapter summary', component: lazy(() => import('./Summary')) },
  ],
}
