import { PracticeRunner } from '../../components/PracticeRunner'
import { generate, type Topic } from './generate'

const TOPICS: { id: Topic; label: string }[] = [
  { id: 'one', label: 'One draw' },
  { id: 'data', label: 'Data and estimates' },
  { id: 'dice', label: 'Dice' },
  { id: 'not', label: '“Not” and “at least one”' },
  { id: 'spaces', label: 'Size of a sample space' },
  { id: 'trees', label: 'Tree diagrams' },
]

export default function Practice() {
  return <PracticeRunner topics={TOPICS} first="one" generate={generate} />
}
