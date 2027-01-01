import { PracticeRunner } from '../../components/PracticeRunner'
import { generate, type Topic } from './generate'

const TOPICS: { id: Topic; label: string }[] = [
  { id: 'combine', label: 'Combine averages' },
  { id: 'mix', label: 'Mixtures' },
  { id: 'weights', label: 'Weighted marks' },
  { id: 'update', label: 'Add a value' },
  { id: 'share', label: 'Find the share' },
  { id: 'infer', label: 'What can we infer?' },
]

export default function Practice() {
  return <PracticeRunner topics={TOPICS} first="combine" generate={generate} />
}
