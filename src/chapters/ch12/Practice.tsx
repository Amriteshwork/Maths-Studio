import { PracticeRunner } from '../../components/PracticeRunner'
import { generate, type Topic } from './generate'

const TOPICS: { id: Topic; label: string }[] = [
  { id: 'sides', label: 'Sides and diagonals' },
  { id: 'angles', label: 'Angles of a parallelogram' },
  { id: 'must', label: 'Must it be a parallelogram?' },
  { id: 'midpoint', label: 'Midpoint Theorem' },
  { id: 'centroid', label: 'Centroid' },
  { id: 'trapezium', label: 'Trapezium' },
  { id: 'polygon', label: 'Polygons' },
]

export default function Practice() {
  return <PracticeRunner topics={TOPICS} first="sides" generate={generate} />
}
