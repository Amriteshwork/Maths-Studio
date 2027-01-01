import { Callout, Objectives, Reveal } from '../../components/ui'
import { Parts } from './figures'
import { FindCentre, SpinLab } from './Widgets'

export default function S1Circle() {
  return (
    <article>
      <span className="pill">Sections 5.1 and 5.2</span>
      <h1>What is a circle?</h1>
      <p className="lead">The full moon, a wheel, the rings in water after a raindrop: circles are everywhere.</p>
      <Objectives items={['say exactly what a circle is', 'use the words centre, radius, chord and diameter', 'explain why a circle is the most symmetrical shape', 'find the centre of a paper circle']} />

      <h2>The definition</h2>
      <Callout kind="first" title="From first principles: a goat on a rope">
        A goat is tied to a pole with a rope of 5 m. The rope is tight, and the goat walks around. At each moment it is exactly 5 m away from the pole. The path of the goat is a circle.
      </Callout>
      <Callout kind="key" title="Circle">
        A circle is the set of <b>all</b> points of the plane that have the same distance from one point. This point is the <b>centre</b>, and the distance is the <b>radius</b>.
      </Callout>
      <p>A set of all points with a certain property is also called a <b>locus</b>. So a circle is the locus of all points with a fixed distance from the centre.</p>
      <div className="grid2">
        <Parts />
        <ul>
          <li><b>Radius:</b> a segment from the centre to the circle, like OE. Its length is also called the radius.</li>
          <li><b>Chord:</b> a segment between two points of the circle, like AB.</li>
          <li><b>Diameter:</b> a chord through the centre, like CD. It is two radii long.</li>
        </ul>
      </div>
      <Callout kind="warn">The centre is not a point <b>of</b> the circle. The circle is only the curved line. The area inside is called a disc.</Callout>
      <p>In this site the centre is always called <b>O</b>. The book sometimes calls it C.</p>

      <h2>Symmetry</h2>
      <SpinLab />
      <Callout kind="key" title="Symmetry of a circle">
        <ul style={{ margin: 0 }}>
          <li>You can turn a circle around its centre by <b>any</b> angle. It looks the same.</li>
          <li>Each line through the centre is a mirror line.</li>
        </ul>
      </Callout>
      <Callout kind="life">Wheels are round because of this symmetry. The axle is the centre. It always has the same height above the road, so the ride is smooth. With square wheels you would go up and down.</Callout>

      <h2>Where is the centre?</h2>
      <p>Jamuna has a paper circle, but nobody marked the centre. What can she do?</p>
      <FindCentre />
      <Callout kind="think">
        A circle has the radius 5. How long is its longest chord? Is there a shortest chord?
        <Reveal>The longest chord is a diameter: 10. There is no shortest chord. You can always move the two ends closer together, and get a shorter one.</Reveal>
      </Callout>
      <Callout kind="teacher">Let each student cut out a circle by drawing around a plate. Then they have no mark at the centre, and the folding has a real purpose.</Callout>
    </article>
  )
}
