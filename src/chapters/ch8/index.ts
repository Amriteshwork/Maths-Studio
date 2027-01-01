import { lazy } from 'react'
import type { Chapter } from '../types'
import { allIds } from './ids'

export const chapter8: Chapter = {
  slug: 'ch-8',
  num: 8,
  title: 'Predicting What Comes Next: Exploring Sequences and Progressions',
  blurb: 'Number patterns and their rules, the Virahānka–Fibonacci sequence, arithmetic and geometric progressions, sums, and fractals.',
  questionIds: allIds,
  sections: [
    { slug: 'sequences', num: '8.1', title: 'Patterns and sequences', component: lazy(() => import('./S1Sequences')) },
    { slug: 'explicit', num: '8.2', title: 'A rule for every place', component: lazy(() => import('./S2Explicit')) },
    { slug: 'recursive', num: '8.3', title: 'From one term to the next', component: lazy(() => import('./S3Recursive')) },
    { slug: 'ap', num: '8.4', title: 'Arithmetic progressions', component: lazy(() => import('./S4AP')) },
    { slug: 'sums', num: '8.5', title: 'Adding without adding', component: lazy(() => import('./S5Sums')) },
    { slug: 'gp', num: '8.6', title: 'Geometric progressions', component: lazy(() => import('./S6GP')) },
    { slug: 'fractals', num: '8.6.1–8.6.2', title: 'Fractals, graphs and a ball', component: lazy(() => import('./S7Fractals')) },
    { slug: 'exercises', num: '✎', title: 'End-of-chapter exercises', component: lazy(() => import('./EndExercises')) },
    { slug: 'solutions', num: '✓', title: 'All textbook problems, solved', component: lazy(() => import('./WorkedSolutions')) },
    { slug: 'practice', num: '∞', title: 'Unlimited practice', component: lazy(() => import('./Practice')) },
    { slug: 'summary', num: '★', title: 'Chapter summary', component: lazy(() => import('./Summary')) },
  ],
}
