import { lazy } from 'react'
import type { Chapter } from '../types'
import { allIds } from './ids'

export const chapter14: Chapter = {
  slug: 'ch-14',
  num: 14,
  title: 'Math of Space: Surface Area and Volume',
  blurb: 'Cuboids, cylinders, cones, pyramids and spheres: how much covers them, how much fits inside, and how to estimate.',
  questionIds: allIds,
  sections: [
    { slug: 'cuboids', num: '14.1', title: 'Cuboids and cubes', component: lazy(() => import('./S1Cuboids')) },
    { slug: 'cylinders', num: '14.2', title: 'Right circular cylinder', component: lazy(() => import('./S2Cylinders')) },
    { slug: 'cones', num: '14.3', title: 'Cones', component: lazy(() => import('./S3Cones')) },
    { slug: 'pyramids', num: '14.4', title: 'Pyramidal shapes', component: lazy(() => import('./S4Pyramids')) },
    { slug: 'spheres', num: '14.5', title: 'Spheres and hemispheres', component: lazy(() => import('./S5Spheres')) },
    { slug: 'around-us', num: '14.6', title: 'Areas and volumes around us', component: lazy(() => import('./S6Around')) },
    { slug: 'exercises', num: '✎', title: 'End-of-chapter exercises', component: lazy(() => import('./EndExercises')) },
    { slug: 'solutions', num: '✓', title: 'All textbook problems, solved', component: lazy(() => import('./WorkedSolutions')) },
    { slug: 'practice', num: '∞', title: 'Unlimited practice', component: lazy(() => import('./Practice')) },
    { slug: 'summary', num: '★', title: 'Chapter summary', component: lazy(() => import('./Summary')) },
  ],
}
