import { PracticeRunner } from '../../components/PracticeRunner'
import { generate, type Topic } from './generate'

const TOPICS: { id: Topic; label: string }[] = [
  { id: 'explicit', label: 'Explicit rules' },
  { id: 'recursive', label: 'Recursive rules' },
  { id: 'ap', label: 'Arithmetic progressions' },
  { id: 'place', label: 'Is it a term?' },
  { id: 'sum', label: 'Sums' },
  { id: 'gp', label: 'Geometric progressions' },
]

export default function Practice() {
  return <PracticeRunner topics={TOPICS} first="explicit" generate={generate} />
}
