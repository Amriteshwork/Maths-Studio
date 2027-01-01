import { Callout, Objectives, Reveal } from '../../components/ui'
import { M } from '../../components/Tex'
import { Question, QuestionList } from '../../components/Question'
import { ex22 } from './questions'
import { BalanceScale, ChessClub, IOMachine, SquarePerimeter } from './widgets/S2Widgets'

export default function S2Linear() {
  return (
    <article>
      <span className="pill">Section 2.2</span>
      <h1>Linear polynomials and linear equations</h1>
      <p className="lead">
        A <b>linear polynomial</b> has degree 1, like <M>4x</M>, <M>200 + 50m</M> or <M>2x + 3</M>. In this section we see where they show up, how to
        find their values, and how to solve equations made from them.
      </p>
      <Objectives
        items={[
          'recognise linear polynomials in real situations',
          'spot the "constant difference" pattern that every linear polynomial has',
          'find the value of a polynomial by substituting',
          'turn a word problem into a linear equation and solve it, step by step',
        ]}
      />

      <h2>Example 4: Perimeter of a square</h2>
      <p>
        A square has 4 equal sides. If each side is <M>x</M>, the perimeter is <M>x + x + x + x = 4x</M>, a linear polynomial in <M>x</M>.
      </p>
      <SquarePerimeter />
      <Callout kind="think">
        Find the perimeters of squares with sides 1, 1.5, 2, 2.5 and 3 cm. What happens to the perimeter when the side increases by 0.5 cm?
        <Reveal>Perimeters: 4, 6, 8, 10, 12 cm. Each time the side grows by 0.5 cm, the perimeter grows by 4 × 0.5 = 2 cm.</Reveal>
      </Callout>

      <h2>Example 5: The chess club</h2>
      <ChessClub />
      <table className="data">
        <tbody>
          <tr>
            <th>Matches played</th>
            <td>1</td>
            <td>2</td>
            <td>3</td>
            <td>4</td>
            <td>5</td>
            <td>…</td>
            <td>
              <M>m</M>
            </td>
          </tr>
          <tr>
            <th>Amount paid (₹)</th>
            <td>250</td>
            <td>300</td>
            <td>350</td>
            <td>400</td>
            <td>450</td>
            <td>…</td>
            <td>
              <M>200 + 50m</M>
            </td>
          </tr>
        </tbody>
      </table>
      <Callout kind="think">
        If a player paid ₹750, how many matches did they play?
        <Reveal>
          <M>200 + 50m = 750</M> → <M>50m = 550</M> → <M>m = 11</M> matches. (Try it in the "work backwards" box above.)
        </Reveal>
      </Callout>

      <Callout kind="key" title="The signature of a linear polynomial">
        When the input goes up in equal steps, the output goes up (or down) by the <b>same amount every time</b>. Perimeter: +2 each step. Chess fees: +₹50
        each match. Such patterns are called <b>linear patterns</b>.
      </Callout>

      <h2>From a polynomial to an equation</h2>
      <p>
        When we set a linear polynomial <b>equal to a number</b>, we get a <b>linear equation</b>. For example, <M>200 + 50m</M> is a polynomial, but{' '}
        <M>200 + 50m = 750</M> is an equation: it is a question ("which <M>m</M> makes this true?") with an answer.
      </p>

      <h3>Example 6: Two numbers</h3>
      <p>
        The sum of two numbers is 64. One number is 10 more than the other. Let the smaller number be <M>x</M>. Then the larger is <M>x + 10</M>, and{' '}
        <M>x + (x + 10) = 64</M>.
      </p>

      <Callout kind="first" title="From first principles: why can we 'do the same to both sides'?">
        An equation is like a balanced scale: the left side weighs exactly the same as the right side. If you take the same amount off both pans, it stays
        balanced. If you change only one side, it tips over. Every step of solving an equation is just a way of keeping the scale balanced while we
        unwrap <M>x</M>.
      </Callout>
      <BalanceScale />

      <Callout kind="life" title="How to turn words into an equation (a recipe)">
        <ol style={{ margin: 0 }}>
          <li>
            <b>Name</b> the unknown: "Let the smaller number be <M>x</M>."
          </li>
          <li>
            <b>Describe</b> everything else using <M>x</M>: "the larger is <M>x + 10</M>."
          </li>
          <li>
            <b>Find the sentence with "is", "total", "sum", "equals"</b>: that becomes the = sign.
          </li>
          <li>
            <b>Solve</b> using the balance idea.
          </li>
          <li>
            <b>Check</b> by putting the answer back into the words of the problem.
          </li>
        </ol>
      </Callout>

      <h2>Polynomials as input–output machines</h2>
      <p>
        For every value of <M>x</M>, the polynomial <M>2x + 3</M> gives one value. Put in 4, get <M>2 \times 4 + 3 = 11</M>. Put in −6, get{' '}
        <M>2 \times (-6) + 3 = -9</M>. This is called <b>substitution</b>, and the rule is called a <b>function</b> of <M>x</M>.
      </p>
      <IOMachine />
      <Callout kind="think">
        In Example 3 the area of the rectangle is <M>10x - x^2</M>. Can you see it as an input–output machine? What is the output when <M>x = 6</M>?
        <Reveal>
          Yes: input the length <M>x</M>, output the area. At <M>x = 6</M>: <M>10 \times 6 - 6^2 = 60 - 36 = 24</M> cm². Note that <M>2x + 3</M> is a
          linear function, but <M>10x - x^2</M> is a quadratic function.
        </Reveal>
      </Callout>

      <Callout kind="warn" title="Common mistakes when substituting">
        <ul style={{ margin: 0 }}>
          <li>
            Always put negative numbers in brackets: <M>5 \times (-1) - 3 = -8</M>, not <M>5 - 1 - 3</M>.
          </li>
          <li>
            Square before multiplying: <M>7(-3)^2 = 7 \times 9 = 63</M>. And <M>(-3)^2 = +9</M>.
          </li>
          <li>When ages change "after 5 years", everyone gets 5 years older, not just one person.</li>
        </ul>
      </Callout>

      <h3>Quick check</h3>
      <Question
        q={{
          id: 'ch2-qc-2',
          text: (
            <>
              What is the value of <M>2x + 3</M> when <M>x = -6</M>?
            </>
          ),
          check: { kind: 'num', answers: [{ value: -9 }] },
          hints: [<M>2 \times (-6) + 3</M>],
          steps: [<M>2 \times (-6) + 3 = -12 + 3 = -9</M>],
        }}
      />

      <Callout kind="teacher">
        The balance scale is the most important picture in this section. Use "What if I change only one side?" to show why both sides must change
        together. For word problems, insist on step 1 of the recipe (writing "Let … be x") before any calculation.
      </Callout>

      <h2>Exercise Set 2.2</h2>
      <QuestionList qs={ex22} />
    </article>
  )
}
