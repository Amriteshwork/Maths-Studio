import { QuestionList } from '../../components/Question'
import { Table } from '../../components/Table'
import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { ap } from '../../lib/sequence'
import { Crosses, Plot, points } from './figures'
import { exText } from './questions'
import { APLab, CrossLab } from './Widgets'

export default function S4AP() {
  return (
    <article>
      <span className="pill">Section 8.4</span>
      <h1>Arithmetic progressions</h1>
      <p className="lead">The simplest way to grow: add the same number each time.</p>
      <Objectives items={['recognise an arithmetic progression (AP)', 'use tₙ = a + (n − 1)d', 'explain why the points of an AP lie on a straight line']} />

      <h2>A pattern of squares</h2>
      <Crosses />
      <p>1, 5, 9, 13, …. In each stage, 4 new squares come to the corners. How many squares are in stage 20?</p>
      <CrossLab />
      <Callout kind="first" title="From first principles: posts and gaps">
        A fence with 5 posts has only 4 gaps. In the same way, from the 1st term to the 5th term there are only <b>4 steps</b>. From the 1st to the nth term there are <b>n − 1</b> steps. Each step adds d.
      </Callout>
      <Callout kind="key" title="Arithmetic progression (AP)">
        In an AP, the difference between each term and the term before is always the same. It is called the <b>common difference d</b>. The first term is <b>a</b>.
        <M block tex="a,\ a + d,\ a + 2d,\ a + 3d,\ \dots" />
        <M block tex="t_n = a + (n - 1)d" />
        Recursive: <M tex="t_1 = a,\ t_n = t_{n-1} + d" /> for n ≥ 2
      </Callout>
      <p>Our pattern has a = 1 and d = 4. So tₙ = 1 + (n − 1) × 4 = 4n − 3, and stage 20 has 77 squares.</p>

      <h2>AP or not?</h2>
      <p>Check <b>all</b> differences that you can see. One wrong difference is enough for “no”.</p>
      <Table
        head={['sequence', 'differences', 'AP?']}
        rows={[
          ['1, 4, 7, 10, …', '3, 3, 3', 'yes, d = 3'],
          ['−7, −3, 1, 5, …', '4, 4, 4', 'yes, d = 4'],
          ['21, 18, 15, 12, …', '−3, −3, −3', 'yes, d = −3'],
          ['1, 4, 9, 16, …', '3, 5, 7', 'no'],
          ['1, 2, 3, 5, 8, …', '1, 1, 2, 3', 'no'],
        ]}
      />
      <Callout kind="warn">Subtract in the right order: later term − earlier term. For 21, 18, 15 we get 18 − 21 = −3, and not 3.</Callout>

      <h2>See it in a graph</h2>
      <APLab />
      <p>Multiply out: a + (n − 1)d = dn + (a − d). This has the form y = mx + c from Chapter 2. So the points lie on a straight line, and its slope is d. The other way round: each rule “number × n + number” gives an AP.</p>

      <h2>Example: a taxi</h2>
      <p>A taxi costs ₹200 to begin with, and ₹40 for each kilometre. After 1, 2, 3, … km the cost is 240, 280, 320, …. This is an AP with a = 240 and d = 40. So tₙ = 240 + (n − 1) × 40 = 200 + 40n.</p>
      <Plot title="Taxi cost after 1 to 6 km" sets={[{ pts: points(ap(240, 40, 6)), line: true }]} />
      <Callout kind="think">
        Why is a = 240, and not 200?
        <Reveal>The first term belongs to n = 1, that is 1 km. 200 would be the cost for 0 km. In the formula 200 + 40n you can see both numbers.</Reveal>
      </Callout>
      <Callout kind="life">You save ₹50 each week. A candle becomes 2 cm shorter each hour. The rows of a stadium have 3 more seats each time. These are all APs.</Callout>
      <Callout kind="teacher">Ask “how many steps?” in each exercise. To go from the 11th to the 16th term takes 5 steps. This saves many equations.</Callout>

      <h2>Exercises from this section</h2>
      <QuestionList qs={exText.slice(4, 7)} />
    </article>
  )
}
