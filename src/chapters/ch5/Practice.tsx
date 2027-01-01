import { PracticeRunner } from '../../components/PracticeRunner'
import { generate, type Topic } from './generate'

const TOPICS: { id: Topic; label: string }[] = [
  { id: 'chords', label: 'Chord, distance, radius' },
  { id: 'parallel', label: 'Parallel chords' },
  { id: 'arcs', label: 'Centre and circle angles' },
  { id: 'semicircle', label: 'Angles on a diameter' },
  { id: 'cyclic', label: 'Cyclic quadrilaterals' },
  { id: 'centre', label: 'Where is the centre?' },
]

export default function Practice() {
  return <PracticeRunner topics={TOPICS} first="chords" generate={generate} />
}
