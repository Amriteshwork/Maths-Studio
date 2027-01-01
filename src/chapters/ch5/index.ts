import { lazy } from 'react'
import type { Chapter } from '../types'
import { allIds } from './ids'

export const chapter5: Chapter = {
  slug: 'ch-5',
  num: 5,
  title: 'I’m Up and Down, and Round and Round',
  blurb: 'Circles: symmetry, circles through points, chords and their distance from the centre, angles in a circle, and cyclic quadrilaterals.',
  questionIds: allIds,
  sections: [
    { slug: 'circle', num: '5.1–5.2', title: 'What is a circle?', component: lazy(() => import('./S1Circle')) },
    { slug: 'through-points', num: '5.3', title: 'How many circles?', component: lazy(() => import('./S2Through')) },
    { slug: 'chords', num: '5.4', title: 'Chords and their angles', component: lazy(() => import('./S3Chords')) },
    { slug: 'midpoints', num: '5.5', title: 'The midpoint of a chord', component: lazy(() => import('./S4Midpoints')) },
    { slug: 'distance', num: '5.6', title: 'Distance from the centre', component: lazy(() => import('./S5Distance')) },
    { slug: 'arcs', num: '5.7', title: 'Angles subtended by an arc', component: lazy(() => import('./S6Arcs')) },
    { slug: 'concyclic', num: '5.8', title: 'Four points on one circle', component: lazy(() => import('./S7Concyclic')) },
    { slug: 'exercises', num: '✎', title: 'End-of-chapter exercises', component: lazy(() => import('./EndExercises')) },
    { slug: 'solutions', num: '✓', title: 'All textbook problems, solved', component: lazy(() => import('./WorkedSolutions')) },
    { slug: 'practice', num: '∞', title: 'Unlimited practice', component: lazy(() => import('./Practice')) },
    { slug: 'summary', num: '★', title: 'Chapter summary', component: lazy(() => import('./Summary')) },
  ],
}
