import { QuestionList } from '../../components/Question'
import { Table } from '../../components/Table'
import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { gp } from '../../lib/sequence'
import { Fractals, Plot, points, RED } from './figures'
import { ex83 } from './questions'
import { BallLab, FractalLab } from './Widgets'

export default function S7Fractals() {
  return (
    <article>
      <span className="pill">Sections 8.6.1 and 8.6.2</span>
      <h1>Fractals, graphs and a ball</h1>
      <p className="lead">Cut a hole into a triangle. Then cut holes into the smaller triangles, and go on forever. What is left?</p>
      <Objectives items={['find GPs in fractals', 'draw the graph of a GP', 'solve the problem of the bouncing ball']} />

      <h2>The Sierpiński triangle</h2>
      <Fractals kind="triangle" />
      <p>Join the midpoints of the three sides. You get 4 equal small triangles. Take away the middle one. Then do the same with each black triangle.</p>
      <FractalLab />
      <Callout kind="first" title="From first principles: two GPs in one picture">
        <b>Number:</b> each black triangle becomes 3 black triangles. So multiply by 3 each time.<br />
        <b>Area:</b> of 4 equal parts, 3 stay. So multiply by ¾ each time.
      </Callout>
      <Table
        head={['stage n', '0', '1', '2', '3', 'n']}
        rows={[
          ['black triangles', '1', '3', '9', '27', <M key="a" tex="3^n" />],
          ['black area', '1', <M key="b" tex="\frac{3}{4}" />, <M key="c" tex="\frac{9}{16}" />, <M key="d" tex="\frac{27}{64}" />, <M key="e" tex="\left(\frac{3}{4}\right)^n" />],
        ]}
      />
      <p>The number of triangles grows without end. But the area comes closer and closer to 0. The proof is in “Gaps filled”.</p>
      <Callout kind="warn">
        The stages begin with <b>0</b>. So the exponent is n here, and not n − 1. The recursive rule is <M tex="t_0 = 1,\ t_n = 3t_{n-1}" /> for n ≥ 1. The book writes <M tex="t_1 = 1" />, but this does not fit to <M tex="t_n = 3^n" />.
      </Callout>

      <h2>The graph of a GP</h2>
      <p>The points of an AP lie on a straight line. The points of a GP do not: the steps become larger and larger, or smaller and smaller.</p>
      <Plot title="Number of black triangles in stages 0 to 4" sets={[{ pts: points(gp(1, 3, 5), 0), line: true, color: RED }]} x0={-0.3} />
      <Plot title="Black area in stages 0 to 6" sets={[{ pts: points(gp(1, 0.75, 7), 0), line: true }]} x0={-0.3} />

      <h2>The bouncing ball</h2>
      <p>A ball falls from 24 feet. After each bounce it reaches ¾ of the last height. When does it stay below 4 feet?</p>
      <Plot title="Heights after 0 to 7 bounces" sets={[{ pts: points(gp(24, 0.75, 8).map((x) => +x.toFixed(2)), 0) }]} x0={-0.3} bars />
      <p>After 6 bounces it still reaches 4.27 feet. After <b>7</b> bounces it reaches only 3.20 feet. So from the seventh bounce on, it stays below 4 feet.</p>
      <BallLab />
      <Callout kind="key" title="Total distance">
        The first height is only <b>down</b>. Every other height is <b>up and down</b>: count it two times.
      </Callout>
      <Callout kind="key" title="Sum of a GP (this is missing in the book)">
        For r ≠ 1:
        <M block tex="a + ar + ar^2 + \dots + ar^{n-1} = \frac{a(1 - r^n)}{1 - r}" />
        Multiply the sum by r, and subtract. Nearly all terms cancel. The full proof is in “Gaps filled”.
      </Callout>
      <Callout kind="think">
        Will the ball ever reach the height 0 in our formula?
        <Reveal>No. A positive number times ¾ is always positive. But a real ball stops after some time. The formula is a model. It is good for the first bounces only.</Reveal>
      </Callout>
      <Callout kind="life">Broccoli, fern leaves, lightning, rivers and blood vessels look like fractals: a small part looks like the whole thing.</Callout>
      <Callout kind="teacher">Let the class draw the Sierpiński triangle on dotted paper up to stage 3. Put 3 finished triangles together on the wall, and you have stage 4. With 9 you have stage 5.</Callout>

      <h2>Exercise Set 8.3</h2>
      <QuestionList qs={ex83} />
    </article>
  )
}
