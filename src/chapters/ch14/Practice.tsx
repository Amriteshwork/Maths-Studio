import { PracticeRunner } from '../../components/PracticeRunner'
import { generate, type Topic } from './generate'

const TOPICS: { id: Topic; label: string }[] = [
  { id: 'cuboid', label: 'Cuboids' },
  { id: 'cylinder', label: 'Cylinders' },
  { id: 'cone', label: 'Cones' },
  { id: 'sphere', label: 'Spheres and hemispheres' },
  { id: 'scale', label: 'Growing solids' },
  { id: 'melt', label: 'Melt and recast' },
]

export default function Practice() {
  return <PracticeRunner topics={TOPICS} first="cylinder" generate={generate} />
}
