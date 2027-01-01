import { Callout, Objectives, Reveal } from '../../components/ui'
import { M } from '../../components/Tex'
import { QuestionList } from '../../components/Question'
import { Plot } from './Plot'
import { ex132 } from './questions'
import { SolutionFinder } from './Widgets'

export default function S2Solutions() {
  return (
    <article>
      <span className="pill">Section 13.2</span>
      <h1>Solutions and their graph</h1>
      <p className="lead">An equation with one variable usually has one solution. With two variables there are infinitely many, and together they make a picture.</p>
      <Objectives items={['check whether an ordered pair is a solution', 'find as many solutions as you like', 'draw the graph of a linear equation from two points']} />

      <Callout kind="key" title="Solution">
        A <b>solution</b> of an equation in <M>x</M> and <M>y</M> is a pair of values that makes it true. We write it as an <b>ordered pair</b> <M>(x, y)</M>: the x-value always comes first.
      </Callout>
      <SolutionFinder />

      <h2>How to find solutions</h2>
      <Callout kind="first" title="From first principles: choose one, work out the other">
        <p>
          Choose any number for <M>x</M>. Then the equation has only one unknown, <M>y</M>, and you know how to solve it.
        </p>
        <p style={{ marginBottom: 0 }}>
          For <M>3x + 2y = 12</M> choose <M>x = 2</M>: <M>6 + 2y = 12</M>, so <M>2y = 6</M> and <M>y = 3</M>. The pair is <M>(2, 3)</M>. Every choice of <M>x</M> gives another solution, so there are infinitely many.
        </p>
      </Callout>

      <h2>The graph</h2>
      <p>
        If we solve <M>3x + 2y = 12</M> for <M>y</M>, we get <M tex="y = -\frac{3}{2}x + 6" />. You know from Chapter 2 that such an equation gives a straight line.
      </p>
      <Callout kind="key" title="Line and equation">
        Every solution is a point on the line, and every point on the line is a solution.
      </Callout>
      <p>Two points are enough to draw it. The easiest are often the points on the axes:</p>
      <div className="grid2">
        <Plot eqs={[[4, 3, 12]]} pts={[{ x: 0, y: 4 }, { x: 3, y: 0 }]} box={[-3, 6, -3, 6]} step={1} h={360} />
        <ul>
          <li>Put <M>x = 0</M>: <M>3y = 12</M>, so <M>y = 4</M>. The line cuts the y-axis at <M>(0, 4)</M>.</li>
          <li>Put <M>y = 0</M>: <M>4x = 12</M>, so <M>x = 3</M>. The line cuts the x-axis at <M>(3, 0)</M>.</li>
          <li>Join the two points, and extend the line in both directions.</li>
          <li>Find a third point to check your work.</li>
        </ul>
      </div>
      <Callout kind="warn">
        For <M>2x + 5y = 0</M> both choices give the same point, <M>(0, 0)</M>. Then choose another value, such as <M>x = 5</M>, which gives <M>(5, -2)</M>.
      </Callout>
      <Callout kind="think" title="A gap in the textbook, filled">
        Four friends look at examples and conclude: if <M>c = 0</M>, the line <M>ax + by + c = 0</M> passes through the origin. Examples are not a proof. Can you prove it?
        <Reveal>
          At the origin <M>x = 0</M> and <M>y = 0</M>, so the left side is <M tex="a \times 0 + b \times 0 + c = c" />. The origin lies on the line exactly when this is 0. So the line passes through the origin <b>if and only if</b> <M>c = 0</M>.
        </Reveal>
      </Callout>
      <Callout kind="teacher">
        Give every student a different x-value for 3x + 2y = 12. Each works out y and puts a dot on a large grid on the board. The line appears in front of the class. A dot that is off the line shows a calculation mistake.
      </Callout>

      <h2>Exercise Set 13.2</h2>
      <QuestionList qs={ex132} />
    </article>
  )
}
