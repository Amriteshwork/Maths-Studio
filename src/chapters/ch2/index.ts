import { lazy } from 'react'
import type { Chapter } from '../types'
import { allQuestionIds } from './questions'

export const chapter2: Chapter = {
  slug: 'ch-2',
  num: 2,
  title: 'Introduction to Linear Polynomials',
  blurb: 'Expressions and degree, linear patterns, growth and decay, linear relationships, and drawing straight-line graphs.',
  questionIds: allQuestionIds,
  sections: [
    { slug: 'expressions', num: '2.1', title: 'Algebraic expressions & polynomials', component: lazy(() => import('./S1Expressions')) },
    { slug: 'linear-polynomials', num: '2.2', title: 'Linear polynomials & equations', component: lazy(() => import('./S2Linear')) },
    { slug: 'patterns', num: '2.3', title: 'Exploring linear patterns', component: lazy(() => import('./S3Patterns')) },
    { slug: 'growth-decay', num: '2.4', title: 'Linear growth and decay', component: lazy(() => import('./S4GrowthDecay')) },
    { slug: 'relationships', num: '2.5', title: 'Linear relationships', component: lazy(() => import('./S5Relationships')) },
    { slug: 'graphs', num: '2.6', title: 'Visualising linear relationships', component: lazy(() => import('./S6Graphs')) },
    { slug: 'exercises', num: '✎', title: 'End-of-chapter exercises', component: lazy(() => import('./EndExercises')) },
    { slug: 'solutions', num: '✓', title: 'All textbook problems, solved', component: lazy(() => import('./WorkedSolutions')) },
    { slug: 'practice', num: '∞', title: 'Unlimited practice', component: lazy(() => import('./Practice')) },
    { slug: 'summary', num: '★', title: 'Chapter summary', component: lazy(() => import('./Summary')) },
  ],
}
