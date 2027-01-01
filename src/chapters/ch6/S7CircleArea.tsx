import { QuestionList } from '../../components/Question'
import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { PolygonTriangles } from './figures'
import { ex63 } from './questions'
import { ArcLab, RatioLab, SliceLab } from './Widgets'

export default function S7CircleArea() {
  return (
    <article>
      <span className="pill">Section 6.10</span>
      <h1>Area of a circle</h1>
      <p className="lead">How much grain fits into a round tower? How large is a round garden? People needed the area of a circle long before they had a formula.</p>
      <Objectives items={['explain why the area of a circle is πr²', 'find the area of a sector', 'find the area of a segment']} />

      <h2>A first idea</h2>
      <p>Take the perimeter, square it, and divide it by the area. Then change the size of the shape.</p>
      <RatioLab />
      <p>So the area of a circle must be (circumference)² divided by a fixed number. But which one?</p>
      <ul>
        <li>Babylonians, before 1500 BCE: about 12</li>
        <li>Egyptians, around 1500 BCE: area ≈ <M tex="\left(\frac{8d}{9}\right)^2 = \frac{256}{81}r^2 \approx 3.16\,r^2" />. The same rule is in Baudhāyana’s Śulbasūtra.</li>
      </ul>

      <h2>Slices</h2>
      <p>This beautiful explanation is from Nīlakaṇṭha Somayājī of Kerala, around 1500.</p>
      <SliceLab />
      <Callout kind="key" title="Area of a circle">
        <M block tex="\text{area} = \pi r^2" />
      </Callout>
      <Callout kind="first" title="From first principles: what does πr² mean?">
        r² is a square on the radius. The circle has the same area as a little more than 3 of these squares. Four of them make the square around the circle. So the area must be less than 4r².
      </Callout>

      <h3>Archimedes’ way</h3>
      <div className="grid2">
        <PolygonTriangles n={8} />
        <div>
          <p>Draw a polygon around the circle. Cut it into triangles. Each of them has the height r. So:</p>
          <p><b>area of the polygon = ½ × perimeter × r</b></p>
          <p>With more and more sides, the polygon becomes the circle, and its perimeter becomes 2πr. So the area is ½ × 2πr × r = πr².</p>
        </div>
      </div>
      <Callout kind="warn">Do not mix up <b>2πr</b> and <b>πr²</b>. A length is in cm, and an area is in cm². The formula with r × r is the area.</Callout>

      <h2>Sectors and segments</h2>
      <p>A <b>sector</b> is a slice of pizza: two radii and an arc. A <b>segment</b> lies between a chord and its arc.</p>
      <ArcLab area />
      <Callout kind="key" title="Sector and segment">
        <M block tex="\text{sector} = \pi r^2 \times \frac{\theta}{360}" />
        For an angle less than 180°: <b>segment = sector − triangle</b>.
      </Callout>
      <Callout kind="think">
        One pizza has the diameter 30 cm and costs ₹300. Two small pizzas with the diameter 20 cm cost ₹300 together. Where do you get more?
        <Reveal>Large: π × 15² = 225π. Two small ones: 2 × π × 10² = 200π. The large pizza is more.</Reveal>
      </Callout>
      <Callout kind="life">Most wells, pots and grain stores are round. With the same length of wall, a circle holds more than any other shape.</Callout>
      <Callout kind="teacher">Let the students really cut a paper circle into 16 slices, and glue them in a row. Then ask for the length and the width of the new shape before you write any formula.</Callout>

      <h2>Exercise Set 6.3</h2>
      <p className="muted">Use π ≈ 22/7, if nothing else is given.</p>
      <QuestionList qs={ex63} />
    </article>
  )
}
