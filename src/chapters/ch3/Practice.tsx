import { PracticeRunner } from '../../components/PracticeRunner'
import { generate, type Topic } from './generate'

const TOPICS: { id: Topic; label: string }[] = [
  { id: 'integers', label: 'Fortunes and debts' },
  { id: 'fractions', label: 'Calculate with fractions' },
  { id: 'between', label: 'Numbers between' },
  { id: 'predict', label: 'Ends or repeats?' },
  { id: 'convert', label: 'Decimal to fraction' },
  { id: 'roots', label: 'Rational or irrational?' },
]

export default function Practice() {
  return <PracticeRunner topics={TOPICS} first="integers" generate={generate} />
}
