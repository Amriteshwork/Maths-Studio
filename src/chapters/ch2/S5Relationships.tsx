import { Callout, Objectives, Reveal } from '../../components/ui'
import { M } from '../../components/Tex'
import { QuestionList } from '../../components/Question'
import { ex25 } from './questions'
import { FindAB, Thermometer } from './widgets/S5Widgets'

export default function S5Relationships() {
  return (
    <article>
      <span className="pill">Section 2.5</span>
      <h1>Linear relationships</h1>
      <p className="lead">
        A <b>linear relationship</b> between two quantities <M>x</M> and <M>y</M> can be written as <M>y = ax + b</M>. Every example so far fits this form.
      </p>
      <Objectives
        items={[
          <>
            write a situation in the form <M>y = ax + b</M>
          </>,
          <>
            find <M>a</M> and <M>b</M> from two known pairs of values
          </>,
          <>
            explain what <M>a</M> and <M>b</M> mean in real life
          </>,
        ]}
      />

      <table className="data">
        <thead>
          <tr>
            <th>Situation</th>
            <th>Relationship</th>
            <th>a (change per step)</th>
            <th>b (starting value)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Tile pattern</td>
            <td>
              <M>y = 2x - 1</M>
            </td>
            <td>2</td>
            <td>−1</td>
          </tr>
          <tr>
            <td>Chess club</td>
            <td>
              <M>y = 50x + 200</M>
            </td>
            <td>50</td>
            <td>200</td>
          </tr>
          <tr>
            <td>Journey cost</td>
            <td>
              <M>y = 60x + 100</M>
            </td>
            <td>60</td>
            <td>100</td>
          </tr>
          <tr>
            <td>Water tank</td>
            <td>
              <M>y = -0.5x + 3</M>
            </td>
            <td>−0.5</td>
            <td>3</td>
          </tr>
        </tbody>
      </table>

      <h2>Example 11: Working backwards from a bill</h2>
      <p>
        A telecom company charges a fixed monthly fee plus a cost per GB. A student used 10 GB and paid ₹350. Another month she used 20 GB and paid ₹550.
        Find <M>a</M> and <M>b</M> in <M>y = ax + b</M>.
      </p>
      <FindAB />

      <Callout kind="first" title="Why does 'two facts' always work?">
        A linear relationship has only two unknown numbers, <M>a</M> and <M>b</M>. Each fact gives one equation. Two facts give two equations: just enough
        to find both. (On a graph: two points are enough to fix a straight line, as you'll see in the next section.)
      </Callout>

      <Callout kind="think">
        What do the numbers 20 and 150 in <M>y = 20x + 150</M> represent?
        <Reveal>
          <b>20</b> is the cost of each GB (₹20 per GB): it's how much the bill goes up for every extra GB. <b>150</b> is the fixed monthly fee: what you
          pay even if you use 0 GB.
        </Reveal>
      </Callout>

      <Thermometer />

      <Callout kind="warn" title="Common mistakes">
        <ul style={{ margin: 0 }}>
          <li>
            Dividing the bill by the GB (350 ÷ 10 = 35) does <b>not</b> give the cost per GB, because part of the bill is the fixed fee.
          </li>
          <li>
            Always <b>check</b> your <M>a</M> and <M>b</M> with <i>both</i> facts.
          </li>
        </ul>
      </Callout>

      <Callout kind="teacher">
        Many students find the "differences" method far easier than substitution, and it builds the idea of slope for the next section. Show both: use
        the method buttons in the widget.
      </Callout>

      <h2>Exercise Set 2.5</h2>
      <QuestionList qs={ex25} />
    </article>
  )
}
