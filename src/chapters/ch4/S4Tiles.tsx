import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { TileProduct, TileSplit } from './Widgets'

export default function S4Tiles() {
  return (
    <article>
      <span className="pill">Section 4.5</span>
      <h1>Algebra tiles</h1>
      <p className="lead">Put tiles together to a rectangle. Its sides are the factors.</p>
      <Objectives items={['show a product like (x + 3)(x + 4) with tiles', 'find factors by building a rectangle', 'multiply (px + a)(qx + b)']} />

      <h2>Three kinds of tiles</h2>
      <Callout kind="first" title="From first principles: the tiles">
        <ul style={{ margin: 0 }}>
          <li>A big square with the side x. Its area is <M tex="x^2" />.</li>
          <li>A strip with the sides x and 1. Its area is x.</li>
          <li>A small square with the side 1. Its area is 1.</li>
        </ul>
        We do not know how long x is. That is why we cannot replace a strip by small squares.
      </Callout>

      <h2>From the product to the sum</h2>
      <p>A rectangle has the sides x + 3 and x + 4. Count the tiles: one big square, 3 + 4 = 7 strips and 3 × 4 = 12 small squares.</p>
      <M block tex="(x + 3)(x + 4) = x^2 + 7x + 12" />
      <TileProduct />
      <Callout kind="key" title="The pattern">
        <M block tex="(x + a)(x + b) = x^2 + (a + b)x + ab" />
        <M block tex="(px + a)(qx + b) = pqx^2 + (pb + aq)x + ab" />
      </Callout>

      <h2>From the sum to the product</h2>
      <p>Now the other way round. You get the tiles, and you look for the rectangle.</p>
      <TileSplit />
      <Callout kind="think">
        Why does 7x = 2x + 5x not work for <M tex="x^2 + 7x + 12" />?
        <Reveal>Then the corner has 2 × 5 = 10 places. But there are 12 small squares, so two are left over. Only 3 + 4 gives 3 × 4 = 12 places.</Reveal>
      </Callout>
      <Callout kind="warn">The number of strips is the <b>sum</b> a + b. The number of small squares is the <b>product</b> ab. Do not mix them up.</Callout>
      <Callout kind="life">Floor tiles work in the same way. You can only cover a rectangular floor without gaps if the rows and the columns are full.</Callout>
      <Callout kind="teacher">Cut tiles from cardboard. Choose a length for x that is not a whole number of units, for example 5.3 cm with units of 1 cm. Then nobody can replace x by small squares.</Callout>
      <p>The textbook has no exercise set here. Go on to the next lesson: there we find the factors without tiles.</p>
    </article>
  )
}
