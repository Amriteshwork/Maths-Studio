import { Callout, Objectives, Reveal } from '../../components/ui'
import { M } from '../../components/Tex'
import { Question, QuestionList } from '../../components/Question'
import { numIs } from '../../lib/checkers'
import { ex134 } from './questions'
import { LineSolver, ShapesGame } from './Widgets'

export default function S4Pairs() {
  return (
    <article>
      <span className="pill">Sections 13.4 and 13.5</span>
      <h1>Solving a pair of equations</h1>
      <p className="lead">One equation has infinitely many solutions. A second equation can pick out the one that we want.</p>
      <Objectives items={['write a pair of equations for a word problem', 'solve a pair by substitution', 'solve a pair by elimination', 'choose the method that is easier']} />

      <h2>Two facts, two equations</h2>
      <p>
        “I have thought of two numbers. Their sum is 25 and their difference is 11.” With <M>x</M> and <M>y</M> this becomes <M>x + y = 25</M> and <M>x - y = 11</M>.
      </p>
      <Callout kind="key" title="Solution of a pair">
        A solution of a pair of equations is an ordered pair that satisfies <b>both</b> equations.
      </Callout>
      <Callout kind="life" title="Recipe for word problems">
        <ol style={{ margin: 0 }}>
          <li>Write “Let x be …” and “Let y be …”, with units.</li>
          <li>Find two facts. Each fact gives one equation.</li>
          <li>Solve the pair.</li>
          <li>Check the answer in the words of the problem.</li>
        </ol>
      </Callout>

      <h2>Exercise Set 13.4</h2>
      <p className="muted">Here you only write the equations. Type them like 2x + 3y = 850.</p>
      <QuestionList qs={ex134} />

      <h2>A puzzle to start with</h2>
      <p>Each shape stands for a number. The numbers outside are the sums of the rows and columns.</p>
      <ShapesGame />

      <h2>The idea behind both methods</h2>
      <Callout kind="first" title="From first principles: get rid of one variable">
        You can already solve an equation with <b>one</b> unknown. So we turn two equations with two unknowns into one equation with one unknown. There are two ways to do this.
      </Callout>
      <div className="grid2">
        <div className="card" style={{ margin: 0 }}>
          <h3 style={{ marginTop: 0 }}>Substitution</h3>
          <p>
            If <M>x = 3 - 2y</M>, we may write <M>3 - 2y</M> wherever <M>x</M> stands.
          </p>
          <p style={{ marginBottom: 0 }}>Best if a variable has the coefficient 1 or −1.</p>
        </div>
        <div className="card" style={{ margin: 0 }}>
          <h3 style={{ marginTop: 0 }}>Elimination</h3>
          <p>Make the coefficients of one variable equal in size. Then add or subtract the equations, and that variable disappears.</p>
          <p style={{ marginBottom: 0 }}>Best if all the coefficients are larger numbers.</p>
        </div>
      </div>
      <Callout kind="think">
        Why may we subtract one equation from another?
        <Reveal>In each equation both sides are equal. If we take equal amounts away from equal amounts, the results are equal. It is the balance idea again.</Reveal>
      </Callout>
      <LineSolver />
      <Callout kind="warn" title="Common mistakes">
        <ul style={{ margin: 0 }}>
          <li>When you multiply an equation, multiply <b>every</b> term, also the right side.</li>
          <li>When you subtract, change <b>all</b> the signs: <M>-12y - (-12y) = 0</M>.</li>
          <li>Do not stop after finding <M>x</M>. The solution is a pair.</li>
        </ul>
      </Callout>
      <Callout kind="life" title="Nearly 2000 years old">
        The Chinese book “Nine Chapters on the Mathematical Art” solved such systems by arranging counting rods in columns and cancelling: this is elimination. Āryabhaṭa (499 CE) and Brahmagupta (628 CE) used similar methods in India.
      </Callout>

      <h3>Quick check</h3>
      <Question
        q={{
          id: 'ch13-qc-4',
          text: (
            <>
              Solve <M>2x + y = 11</M> and <M>3x - y = 4</M>.
            </>
          ),
          check: { kind: 'parts', parts: [{ type: 'text', label: 'x =', check: numIs(3) }, { type: 'text', label: 'y =', check: numIs(5) }] },
          hints: ['The coefficients of y are 1 and −1. Add the equations.'],
          steps: ['Add: 5x = 15, so x = 3.', 'Put x = 3 into the first equation: 6 + y = 11, so y = 5.', 'Check: 3 × 3 − 5 = 4 ✓'],
        }}
      />
      <Callout kind="teacher">
        Use two pan balances for elimination: if 2 apples and 3 pears balance 600 g, and 2 apples and 1 pear balance 400 g, take the second away from the first. More exercises follow in the next lesson.
      </Callout>
    </article>
  )
}
