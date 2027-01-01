import { Callout, Objectives, Reveal } from '../../components/ui'
import { M } from '../../components/Tex'
import { Question, QuestionList } from '../../components/Question'
import { polyEquals, numIs } from '../../lib/checkers'
import { ex26 } from './questions'
import { LineSetGraph } from './widgets/ExerciseVisuals'
import { CoordinateGame, Families, MatchLine, PlotTwoPoints, PointChecker, SlopeExplorer } from './widgets/S6Widgets'

export default function S6Graphs() {
  return (
    <article>
      <span className="pill">Section 2.6</span>
      <h1>Visualising linear relationships</h1>
      <p className="lead">
        Every linear relationship <M>y = ax + b</M> can be drawn as a <b>straight line</b>. The picture tells you at a glance whether it grows or decays,
        how fast, and where it starts.
      </p>
      <Objectives
        items={[
          'plot points using coordinates',
          <>
            draw the graph of <M>y = ax + b</M> from two points
          </>,
          'check whether a point lies on a line',
          <>
            explain what <M>a</M> (slope) and <M>b</M> (y-intercept) do to the line
          </>,
        ]}
      />

      <h2>First, the coordinate plane</h2>
      <CoordinateGame />

      <h2>Drawing a line needs only two points</h2>
      <Callout kind="first" title="Why are two points enough?">
        Put two dots on paper. How many straight lines can you draw through both? Exactly one. So once we know two points of a linear relationship, the
        whole line is fixed. (A third point is a useful check: if it doesn't land on the line, there's a mistake somewhere.)
      </Callout>
      <PlotTwoPoints />

      <Callout kind="think">
        Complete the table for <M>y = 2x + 1</M>.
      </Callout>
      <Question
        q={{
          id: 'ch2-qc-table',
          text: (
            <>
              Find <M>y</M> for <M>x = 2, 5, 9, 12, 20</M> on the line <M>y = 2x + 1</M>.
            </>
          ),
          check: {
            kind: 'num',
            answers: [
              { label: 'x = 2:', value: 5 },
              { label: 'x = 5:', value: 11 },
              { label: 'x = 9:', value: 19 },
              { label: 'x = 12:', value: 25 },
              { label: 'x = 20:', value: 41 },
            ],
          },
          steps: [<>Double x and add 1: 5, 11, 19, 25, 41.</>],
        }}
      />

      <Callout kind="key" title="A point is on a line exactly when its coordinates satisfy the equation">
        To check whether <M>(7, 15)</M> is on <M>y = 2x + 1</M>: put <M>x = 7</M> → <M>2 \times 7 + 1 = 15</M>, which equals the y-coordinate. ✓
      </Callout>
      <PointChecker />

      <h2>Guess the rule from the points</h2>
      <Question
        q={{
          id: 'ch2-qc-ex12',
          text: (
            <>
              <b>Example 12.</b> The points <M>(-1, -3), (0, 0), (1, 3), (3, 9), (4, 12)</M> lie on a straight line. What is its equation?
            </>
          ),
          visual: <LineSetGraph lines={[]} extraPoints={[{ x: -1, y: -3 }, { x: 0, y: 0 }, { x: 1, y: 3 }, { x: 3, y: 9 }, { x: 4, y: 12 }]} />,
          check: { kind: 'custom', fields: [{ label: 'y =', placeholder: 'e.g. 5x', check: polyEquals({ 1: 3 }, 'x') }] },
          hints: ['Compare each y with its x. What do you multiply x by to get y?'],
          steps: [<>In every point, y is three times x: −3 = 3 × (−1), 9 = 3 × 3, 12 = 3 × 4.</>, <M>y = 3x</M>],
        }}
      />
      <Question
        q={{
          id: 'ch2-qc-ex13',
          text: (
            <>
              <b>Example 13.</b> The points <M>(-3, 6), (-2, 4), (0, 0), (1, -2), (2, -4), (3, -6)</M> lie on a line. What is its equation?
            </>
          ),
          visual: <LineSetGraph lines={[]} extraPoints={[{ x: -3, y: 6 }, { x: -2, y: 4 }, { x: 0, y: 0 }, { x: 1, y: -2 }, { x: 2, y: -4 }, { x: 3, y: -6 }]} />,
          check: { kind: 'custom', fields: [{ label: 'y =', check: polyEquals({ 1: -2 }, 'x') }] },
          hints: ['The signs flip: positive x gives negative y.'],
          steps: [<>Each y is −2 times x: 6 = −2 × (−3), −4 = −2 × 2.</>, <M>y = -2x</M>],
        }}
      />

      <h2>What does a do? What does b do?</h2>
      <SlopeExplorer />
      <Families />

      <Callout kind="key" title="Summary of the graphs">
        <ol style={{ margin: 0 }}>
          <li>
            In <M>y = ax + b</M>, <b>a is the slope</b> and <b>b is the y-intercept</b>.
          </li>
          <li>
            Lines <M>y = ax</M> (b = 0) always pass through the origin. If <M>a &gt; 1</M> the line is steeper than <M>y = x</M>; if <M>0 &lt; a &lt; 1</M> it is
            less steep.
          </li>
          <li>Positive slope: the line rises (linear growth). Negative slope: it falls (linear decay).</li>
          <li>Changing a (keeping b fixed) turns the line around the point (0, b).</li>
          <li>Changing b (keeping a fixed) slides the line up or down: lines with equal slopes are parallel.</li>
          <li>The slope is the constant difference of the pattern: for the tiles, 1, 3, 5, 7… has difference 2, and y = 2x − 1 has slope 2.</li>
        </ol>
      </Callout>

      <Callout kind="think">
        Differentiate between the graphs of <M>y = 3x + 1</M> and <M>y = -3x + 1</M>.
        <Reveal>
          Both cut the y-axis at (0, 1) and are equally steep. But <M>y = 3x + 1</M> rises from left to right (slope +3) while <M>y = -3x + 1</M> falls
          (slope −3). They are mirror images of each other in the y-axis. (See the last family in the widget above.)
        </Reveal>
      </Callout>

      <Question
        q={{
          id: 'ch2-qc-intercept',
          text: (
            <>
              Where does the line <M>y = 3x - 2</M> cut the y-axis?
            </>
          ),
          check: { kind: 'custom', fields: [{ label: '(0,', placeholder: 'y value', check: numIs(-2) }] },
          steps: [<>On the y-axis, x = 0. So y = 3(0) − 2 = −2. The point is (0, −2).</>],
        }}
      />

      <MatchLine />

      <Callout kind="teacher">
        On the projector, use the slope explorer and ask students to predict before moving a slider ("what happens if a becomes negative?"). The match game
        works well as a whole-class quiz: students show A/B/C/D with fingers.
      </Callout>

      <h2>Exercise Set 2.6</h2>
      <p className="muted">Draw each set on graph paper first. Then open the solution to compare your graph.</p>
      <QuestionList qs={ex26} />
    </article>
  )
}
