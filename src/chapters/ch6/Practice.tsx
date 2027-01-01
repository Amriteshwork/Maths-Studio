import { PracticeRunner } from '../../components/PracticeRunner'
import { generate, type Topic } from './generate'

const TOPICS: { id: Topic; label: string }[] = [
  { id: 'around', label: 'Circles and wheels' },
  { id: 'arcs', label: 'Arcs and sectors' },
  { id: 'shapes', label: 'Composite shapes' },
  { id: 'heron', label: 'Heron’s formula' },
  { id: 'fourgon', label: 'Areas of 4-gons' },
  { id: 'circle', label: 'Area of a circle' },
]

export default function Practice() {
  return <PracticeRunner topics={TOPICS} first="around" generate={generate} />
}
