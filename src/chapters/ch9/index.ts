import { lazy } from 'react'
import type { Chapter } from '../types'
import { exerciseIds } from './ids'

export const chapter9: Chapter = {
  slug: 'ch-9',
  num: 9,
  title: 'Propositions and their Converses',
  blurb: '“If-then” statements, turning them around, finding counterexamples, and proving that a converse is true.',
  questionIds: exerciseIds,
  sections: [
    { slug: 'propositions', num: '1', title: 'Propositions and converses', component: lazy(() => import('./S1Propositions')) },
    { slug: 'counterexamples', num: '2', title: 'Counterexamples', component: lazy(() => import('./S2Counterexamples')) },
    { slug: 'both-ways', num: '3', title: 'When both directions are true', component: lazy(() => import('./S3BothWays')) },
    { slug: 'pythagoras', num: '4', title: 'Converse of Baudhāyana–Pythagoras', component: lazy(() => import('./S4Pythagoras')) },
    { slug: 'exercises', num: '✎', title: 'Exercise Set 9.1', component: lazy(() => import('./Exercises')) },
    { slug: 'solutions', num: '✓', title: 'All textbook problems, solved', component: lazy(() => import('./WorkedSolutions')) },
    { slug: 'practice', num: '∞', title: 'Unlimited practice', component: lazy(() => import('./Practice')) },
    { slug: 'summary', num: '★', title: 'Chapter summary', component: lazy(() => import('./Summary')) },
  ],
}
