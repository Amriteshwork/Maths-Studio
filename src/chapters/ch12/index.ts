import { lazy } from 'react'
import type { Chapter } from '../types'
import { allIds } from './ids'

export const chapter12: Chapter = {
  slug: 'ch-12',
  num: 12,
  title: 'Quadrilaterals',
  blurb: 'What a quadrilateral is, tests for parallelograms, the Midpoint and Centroid Theorems, and tiling the plane with any quadrilateral.',
  questionIds: allIds,
  sections: [
    { slug: 'what-is-it', num: '12.1', title: 'What exactly is a quadrilateral?', component: lazy(() => import('./S1What')) },
    { slug: 'parallelograms', num: '12.2', title: 'Parallelograms', component: lazy(() => import('./S2Parallelograms')) },
    { slug: 'midpoint-theorem', num: '12.3.1', title: 'The Midpoint Theorem', component: lazy(() => import('./S3Midpoint')) },
    { slug: 'medians', num: '12.3.2', title: 'Medians and a hidden parallelogram', component: lazy(() => import('./S4Medians')) },
    { slug: 'tiling', num: '12.4', title: 'Tiling with any quadrilateral', component: lazy(() => import('./S5Tiling')) },
    { slug: 'exercises', num: '✎', title: 'End-of-chapter exercises', component: lazy(() => import('./EndExercises')) },
    { slug: 'solutions', num: '✓', title: 'All textbook problems, solved', component: lazy(() => import('./WorkedSolutions')) },
    { slug: 'practice', num: '∞', title: 'Unlimited practice', component: lazy(() => import('./Practice')) },
    { slug: 'summary', num: '★', title: 'Chapter summary', component: lazy(() => import('./Summary')) },
  ],
}
