import { lazy } from 'react'
import type { Chapter } from '../types'
import { allIds } from './ids'

export const chapter1: Chapter = {
  slug: 'ch-1',
  num: 1,
  title: 'Orienting Yourself: The Use of Coordinates',
  blurb: 'Two numbers for every point: floor plans, the four quadrants, distances, mirror images and midpoints.',
  questionIds: allIds,
  sections: [
    { slug: 'story', num: '1.1–1.2', title: 'Where exactly is it?', component: lazy(() => import('./S1Story')) },
    { slug: 'axes', num: '1.3', title: 'The coordinate plane', component: lazy(() => import('./S2Axes')) },
    { slug: 'quadrants', num: '1.3', title: 'The four quadrants', component: lazy(() => import('./S3Quadrants')) },
    { slug: 'distance', num: '1.4', title: 'Distance between two points', component: lazy(() => import('./S4Distance')) },
    { slug: 'midpoints', num: '+', title: 'Midpoints and straight lines', component: lazy(() => import('./S5Midpoints')) },
    { slug: 'exercises', num: '✎', title: 'End-of-chapter exercises', component: lazy(() => import('./EndExercises')) },
    { slug: 'solutions', num: '✓', title: 'All textbook problems, solved', component: lazy(() => import('./WorkedSolutions')) },
    { slug: 'practice', num: '∞', title: 'Unlimited practice', component: lazy(() => import('./Practice')) },
    { slug: 'summary', num: '★', title: 'Chapter summary', component: lazy(() => import('./Summary')) },
  ],
}
