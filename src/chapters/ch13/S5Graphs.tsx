import { Callout, Objectives, Reveal } from '../../components/ui'
import { M } from '../../components/Tex'
import { QuestionList } from '../../components/Question'
import { Table } from './figures'
import { Plot } from './Plot'
import { ex135 } from './questions'
import { PairLab } from './Widgets'

export default function S5Graphs() {
  return (
    <article>
      <span className="pill">Sections 13.5 and 13.6</span>
      <h1>How many solutions? Two lines tell you</h1>
      <p className="lead">Each equation is a line. A solution of the pair is a point on both lines.</p>
      <Objectives items={['solve a pair of equations by drawing', 'say when there is one solution, none, or infinitely many', 'decide this from the coefficients, without drawing']} />

      <h2>Solving with a graph</h2>
      <p>
        For <M>x + 3y = 6</M> and <M>2x - 3y = 12</M>, find two points on each line, and draw both lines on the same axes.
      </p>
      <Plot eqs={[[1, 3, 6], [2, -3, 12]]} dashSecond={false} pts={[{ x: 0, y: 2 }, { x: 0, y: -4 }, { x: 3, y: -2 }, { x: 6, y: 0, color: '#e11d48' }]} box={[-2, 8, -5, 4]} step={1} h={360} />
      <p>
        The lines cross at <M>(6, 0)</M>. This point satisfies both equations: <M>6 + 0 = 6</M> and <M>12 - 0 = 12</M>. So the solution is <M>x = 6</M>, <M>y = 0</M>.
      </p>
      <Callout kind="warn">A drawing is only as exact as your pencil. Always check the point in both equations. For fractions, use an algebraic method.</Callout>

      <h2>Three things can happen</h2>
      <PairLab />
      <Callout kind="key" title="The three cases">
        For <M tex="a_1x + b_1y + c_1 = 0" /> and <M tex="a_2x + b_2y + c_2 = 0" />:
        <Table
          head={['Ratios', 'Lines', 'Solutions']}
          rows={[
            [<M key="1" tex="\frac{a_1}{a_2} \neq \frac{b_1}{b_2}" />, 'cross in one point', 'exactly one'],
            [<M key="2" tex="\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}" />, 'coincide', 'infinitely many'],
            [<M key="3" tex="\frac{a_1}{a_2} = \frac{b_1}{b_2} \neq \frac{c_1}{c_2}" />, 'are parallel', 'none'],
          ]}
        />
      </Callout>
      <Callout kind="first" title="From first principles: why these rules?">
        The ratio of the coefficients of <M>x</M> and <M>y</M> fixes the <b>slope</b> <M tex="-\frac{a}{b}" />. Different slopes: the lines must cross. Equal slopes: they have the same direction, and only the constant decides whether they are the same line or two parallel ones.
      </Callout>

      <h2>Gaps in the textbook, filled</h2>
      <Callout kind="think" title="What if one of the numbers is 0?">
        We cannot divide by 0, so a ratio such as <M tex="\frac{b_1}{b_2}" /> may not exist. What can we do?
        <Reveal>
          Compare products instead: <M tex="a_1b_2" /> and <M tex="a_2b_1" />. If they are different, there is one solution. If they are equal, the lines coincide (one equation is a multiple of the other) or are parallel. This always works, and the widget above uses it.
        </Reveal>
      </Callout>
      <Callout kind="think" title="Are the converses true?">
        If a pair has no solution, must the third condition hold?
        <Reveal>Yes. For every pair exactly one of the three conditions holds. If the first or the second held, there would be a solution. So it must be the third. The same argument works for the other two converses.</Reveal>
      </Callout>
      <Callout kind="think" title="Are lines with equal slopes always parallel?">
        Take <M tex="y = mx + d_1" /> and <M tex="y = mx + d_2" />, and suppose they meet.
        <Reveal>
          At a common point <M tex="mx + d_1 = mx + d_2" />, so <M tex="d_1 = d_2" />, and they are the same line. So two different lines with equal slopes never meet: they are parallel.
        </Reveal>
      </Callout>
      <p>The complete written proofs are in “All textbook problems, solved”, under “Gaps filled”.</p>
      <Callout kind="teacher">
        Hold two rulers in front of the class: crossing, parallel, one on top of the other. Students show 1, 0, or “many” with their fingers. Then write pairs of equations, and let them answer before anything is drawn.
      </Callout>

      <h2>Exercise Set 13.5</h2>
      <QuestionList qs={ex135} />
    </article>
  )
}
