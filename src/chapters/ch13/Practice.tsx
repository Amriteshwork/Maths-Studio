import { PracticeRunner } from '../../components/PracticeRunner'
import { generate, type Topic } from './generate'

const TOPICS: { id: Topic; label: string }[] = [
  { id: 'solve', label: 'Solve a pair' },
  { id: 'check', label: 'Find solutions' },
  { id: 'slope', label: 'Slope' },
  { id: 'count', label: 'How many solutions?' },
  { id: 'word', label: 'Word problems' },
  { id: 'frame', label: 'Write the equations' },
]

export default function Practice() {
  return <PracticeRunner topics={TOPICS} first="solve" generate={generate} />
}
