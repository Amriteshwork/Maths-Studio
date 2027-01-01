import { lazy } from 'react'
import type { Chapter } from '../types'
import { allIds } from './ids'

export const chapter7: Chapter = {
  slug: 'ch-7',
  num: 7,
  title: 'The Mathematics of Maybe: Introduction to Probability',
  blurb: 'Chance on a scale from 0 to 1, experiments with coins and dice, samples, the Law of Large Numbers, sample spaces and tree diagrams.',
  questionIds: allIds,
  sections: [
    { slug: 'chance', num: '7.1', title: 'Chance and its scale', component: lazy(() => import('./S1Chance')) },
    { slug: 'experiments', num: '7.2.1', title: 'Experimental probability', component: lazy(() => import('./S2Experiments')) },
    { slug: 'theory', num: '7.2.2', title: 'Theoretical probability', component: lazy(() => import('./S3Theory')) },
    { slug: 'samples', num: '7.2.3', title: 'Learning from a sample', component: lazy(() => import('./S4Samples')) },
    { slug: 'long-run', num: '7.2.3', title: 'The long run', component: lazy(() => import('./S5LongRun')) },
    { slug: 'sample-spaces', num: '7.3', title: 'Sample spaces and events', component: lazy(() => import('./S6Spaces')) },
    { slug: 'trees', num: '7.4', title: 'Tree diagrams', component: lazy(() => import('./S7Trees')) },
    { slug: 'exercises', num: '✎', title: 'End-of-chapter exercises', component: lazy(() => import('./EndExercises')) },
    { slug: 'solutions', num: '✓', title: 'All textbook problems, solved', component: lazy(() => import('./WorkedSolutions')) },
    { slug: 'practice', num: '∞', title: 'Unlimited practice', component: lazy(() => import('./Practice')) },
    { slug: 'summary', num: '★', title: 'Chapter summary', component: lazy(() => import('./Summary')) },
  ],
}
