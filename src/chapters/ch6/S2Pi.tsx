import { Table } from '../../components/Table'
import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { Hexagons } from './figures'
import { PolygonPi, SeriesLab } from './Widgets'

export default function S2Pi() {
  return (
    <article>
      <span className="pill">Sections 6.2 and 6.3</span>
      <h1>The story of π</h1>
      <p className="lead">For 4000 years, people have looked for better and better values of π. One of the greatest steps was made in Kerala.</p>
      <Objectives items={['explain why π is between 3 and 3.47', 'describe the polygon method of Archimedes', 'know Mādhava’s exact formula', 'explain why 22/7 is not equal to π']} />

      <h2>More than 3</h2>
      <div className="grid2">
        <Hexagons />
        <div>
          <p>The circle has the radius 1. So its circumference is 2π.</p>
          <p>The <b>blue</b> hexagon consists of 6 equilateral triangles with the side 1. Its perimeter is 6. The circle is longer. So 2π &gt; 6, and π &gt; 3.</p>
          <p>The <b>red</b> hexagon has the perimeter <M tex="4\sqrt{3} \approx 6.93" />. The circle is shorter. So <M tex="\pi < 2\sqrt{3} \approx 3.46" />.</p>
        </div>
      </div>
      <p>With more sides, the polygons come closer to the circle. Archimedes had this idea around 250 BCE.</p>
      <PolygonPi />

      <h2>A journey through time</h2>
      <Table
        head={['when', 'who', 'value', 'as a decimal']}
        rows={[
          ['about 1900 BCE', 'Mesopotamia', '3 + 1/8', '3.125'],
          ['about 250 BCE', 'Archimedes', 'between 3 10/71 and 3 1/7', '3.1408 … 3.1429'],
          ['about 150 CE', 'Ptolemy', '377/120', '3.14167'],
          ['about 480 CE', 'Zu Chongzhi', '355/113', '3.1415929'],
          ['499 CE', 'Āryabhaṭa', '62832/20000', '3.1416'],
          ['628 CE', 'Brahmagupta', '√10', '3.1623'],
          ['about 1400', 'Mādhava', 'an exact formula', '3.14159265358…'],
        ]}
      />
      <p>Āryabhaṭa wrote that his value is <b>āsanna</b>: “coming near”. So he knew that it is not exact.</p>

      <h2>Mādhava’s great idea</h2>
      <p>No fraction is exactly π. Mādhava found something better: a sum that never ends, but gives π exactly.</p>
      <M block tex="\frac{\pi}{4} = 1 - \frac{1}{3} + \frac{1}{5} - \frac{1}{7} + \dots" />
      <SeriesLab />

      <h2>π is irrational</h2>
      <Callout kind="key" title="π is irrational">
        π cannot be written as a fraction of two whole numbers. Its decimals go on forever, and no block repeats forever. Lambert proved this in 1761.
      </Callout>
      <Callout kind="warn">
        π is <b>not</b> equal to 22/7. We write <M tex="\pi \approx \frac{22}{7}" />. The first two decimals are the same: 3.14<b>1</b>59… and 3.14<b>2</b>85….
      </Callout>
      <Callout kind="think">
        22/7 = 3.142857142857… How can you see at once that this number is not π?
        <Reveal>The block 142857 repeats forever. This happens for every fraction. But π has no such block.</Reveal>
      </Callout>
      <Callout kind="life">Count the letters: “How I wish I could recollect pi” gives 3, 1, 4, 1, 5, 9, 2. In India, 22 July (22/7) is Pi Approximation Day.</Callout>
      <Callout kind="teacher">The proof that π is irrational needs higher mathematics. Say this openly. But students can already check that 22/7, 355/113 and √10 are three different numbers, so at most one could be π.</Callout>
    </article>
  )
}
