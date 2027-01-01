import { PracticeRunner } from '../../components/PracticeRunner'
import { generate, type Topic } from './generate'

const TOPICS: { id: Topic; label: string }[] = [
  { id: 'quadrant', label: 'Where is the point?' },
  { id: 'mirror', label: 'Mirror images' },
  { id: 'distance', label: 'Distance' },
  { id: 'midpoint', label: 'Midpoint' },
  { id: 'end', label: 'Find the other end' },
  { id: 'line', label: 'On one line?' },
]

export default function Practice() {
  return <PracticeRunner topics={TOPICS} first="quadrant" generate={generate} />
}
