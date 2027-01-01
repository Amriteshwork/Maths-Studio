import { lazy } from 'react'
import type { Chapter } from '../types'
import { allIds } from './ids'

export const chapter11: Chapter = {
  slug: 'ch-11',
  num: 11,
  title: 'The World of Algorithms',
  blurb: 'What an algorithm is, running one step by step, and making it faster: from adding digits to Euclid’s and Āryabhaṭa’s gcd.',
  questionIds: allIds,
  sections: [
    { slug: 'adding', num: '11.1', title: 'Adding numbers', component: lazy(() => import('./S1Adding')) },
    { slug: 'gcd-lists', num: '11.2', title: 'Greatest common divisor, using lists', component: lazy(() => import('./S2Lists')) },
    { slug: 'improving', num: '11.3', title: 'Making an algorithm better', component: lazy(() => import('./S3Improving')) },
    { slug: 'euclid', num: '11.3.3', title: 'Euclid’s subtraction algorithm', component: lazy(() => import('./S4Euclid')) },
    { slug: 'aryabhata', num: '11.3.4', title: 'Āryabhaṭa’s division algorithm', component: lazy(() => import('./S5Aryabhata')) },
    { slug: 'exercises', num: '✎', title: 'End-of-chapter exercises', component: lazy(() => import('./EndExercises')) },
    { slug: 'solutions', num: '✓', title: 'All textbook problems, solved', component: lazy(() => import('./WorkedSolutions')) },
    { slug: 'practice', num: '∞', title: 'Unlimited practice', component: lazy(() => import('./Practice')) },
    { slug: 'summary', num: '★', title: 'Chapter summary', component: lazy(() => import('./Summary')) },
  ],
}
