import { lazy } from 'react'
import type { Chapter } from '../types'
import { allIds } from './ids'

export const chapter6: Chapter = {
  slug: 'ch-6',
  num: 6,
  title: 'Measuring Space: Perimeter and Area',
  blurb: 'The number π, arcs and athletics tracks, areas of triangles and 4-gons, the formulas of Heron and Brahmagupta, and the area of a circle.',
  questionIds: allIds,
  sections: [
    { slug: 'perimeter', num: '6.1–6.2', title: 'Around a shape', component: lazy(() => import('./S1Perimeter')) },
    { slug: 'pi', num: '6.2–6.3', title: 'The story of π', component: lazy(() => import('./S2Pi')) },
    { slug: 'arcs', num: '6.4–6.5', title: 'Arcs and athletics tracks', component: lazy(() => import('./S3Arcs')) },
    { slug: 'area', num: '6.6–6.8', title: 'Parallelograms and triangles', component: lazy(() => import('./S4Area')) },
    { slug: 'heron', num: '6.8.1', title: 'Heron and Brahmagupta', component: lazy(() => import('./S5Heron')) },
    { slug: 'squaring', num: '6.9', title: 'Squaring a rectangle', component: lazy(() => import('./S6Squaring')) },
    { slug: 'circle-area', num: '6.10', title: 'Area of a circle', component: lazy(() => import('./S7CircleArea')) },
    { slug: 'exercises', num: '✎', title: 'End-of-chapter exercises', component: lazy(() => import('./EndExercises')) },
    { slug: 'solutions', num: '✓', title: 'All textbook problems, solved', component: lazy(() => import('./WorkedSolutions')) },
    { slug: 'practice', num: '∞', title: 'Unlimited practice', component: lazy(() => import('./Practice')) },
    { slug: 'summary', num: '★', title: 'Chapter summary', component: lazy(() => import('./Summary')) },
  ],
}
