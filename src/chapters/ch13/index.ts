import { lazy } from 'react'
import type { Chapter } from '../types'
import { allIds } from './ids'

export const chapter13: Chapter = {
  slug: 'ch-13',
  num: 13,
  title: 'Two Variables, One Line',
  blurb: 'Linear equations in two variables, slope, and solving pairs of equations by substitution, elimination and graphs.',
  questionIds: allIds,
  sections: [
    { slug: 'equations', num: '13.1', title: 'Linear equations in two variables', component: lazy(() => import('./S1Equations')) },
    { slug: 'solutions-graph', num: '13.2', title: 'Solutions and their graph', component: lazy(() => import('./S2Solutions')) },
    { slug: 'slope', num: '13.3', title: 'Slope of a line', component: lazy(() => import('./S3Slope')) },
    { slug: 'solving-pairs', num: '13.5', title: 'Solving a pair of equations', component: lazy(() => import('./S4Pairs')) },
    { slug: 'how-many', num: '13.6', title: 'How many solutions?', component: lazy(() => import('./S5Graphs')) },
    { slug: 'exercises', num: '✎', title: 'End-of-chapter exercises', component: lazy(() => import('./EndExercises')) },
    { slug: 'solutions', num: '✓', title: 'All textbook problems, solved', component: lazy(() => import('./WorkedSolutions')) },
    { slug: 'practice', num: '∞', title: 'Unlimited practice', component: lazy(() => import('./Practice')) },
    { slug: 'summary', num: '★', title: 'Chapter summary', component: lazy(() => import('./Summary')) },
  ],
}
