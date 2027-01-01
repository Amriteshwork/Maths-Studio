import { PracticeRunner } from '../../components/PracticeRunner'
import { generate, type Topic } from './generate'

const TOPICS: { id: Topic; label: string }[] = [
  { id: 'squares', label: 'Expand squares' },
  { id: 'factor', label: 'Factorise with squares' },
  { id: 'mental', label: 'Fast calculation' },
  { id: 'split', label: 'Split the middle term' },
  { id: 'cubes', label: 'Cubes' },
  { id: 'fractions', label: 'Simplify fractions' },
]

export default function Practice() {
  return <PracticeRunner topics={TOPICS} first="squares" generate={generate} />
}
