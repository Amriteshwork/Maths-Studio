import { lazy } from 'react'
import type { Chapter } from '../types'
import { allIds } from './ids'

export const chapter10: Chapter = {
  slug: 'ch-10',
  num: 10,
  title: 'How Quantities Combine: Understanding Data',
  blurb: 'Combining averages, mixtures and ratings with the weighted mean, and reading stacked and 100% stacked bar charts.',
  questionIds: allIds,
  sections: [
    { slug: 'average-of-averages', num: '10.1.1', title: 'Average of averages', component: lazy(() => import('./S1Averages')) },
    { slug: 'mixtures', num: '10.1.2', title: 'Mixtures and the weighted mean', component: lazy(() => import('./S2Mixtures')) },
    { slug: 'custom-weights', num: '10.1.3', title: 'Choosing your own weights', component: lazy(() => import('./S3Weights')) },
    { slug: 'stacked-bars', num: '10.2.1', title: 'Stacked bar charts', component: lazy(() => import('./S4Stacked')) },
    { slug: 'percent-bars', num: '10.2.2', title: '100% stacked bar charts', component: lazy(() => import('./S5Percent')) },
    { slug: 'exercises', num: '✎', title: 'End-of-chapter exercises', component: lazy(() => import('./EndExercises')) },
    { slug: 'solutions', num: '✓', title: 'All textbook problems, solved', component: lazy(() => import('./WorkedSolutions')) },
    { slug: 'practice', num: '∞', title: 'Unlimited practice', component: lazy(() => import('./Practice')) },
    { slug: 'summary', num: '★', title: 'Chapter summary', component: lazy(() => import('./Summary')) },
  ],
}
