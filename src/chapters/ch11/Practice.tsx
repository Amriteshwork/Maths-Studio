import { PracticeRunner } from '../../components/PracticeRunner'
import { generate, type Topic } from './generate'

const TOPICS: { id: Topic; label: string }[] = [
  { id: 'divide', label: 'gcd by division' },
  { id: 'subtract', label: 'gcd by subtraction' },
  { id: 'mod', label: 'm mod n' },
  { id: 'divisors', label: 'List the divisors' },
  { id: 'factorise', label: 'Prime factorisation' },
  { id: 'carry', label: 'Addition and carry' },
]

export default function Practice() {
  return <PracticeRunner topics={TOPICS} first="divide" generate={generate} />
}
