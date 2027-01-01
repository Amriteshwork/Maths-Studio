import { Callout, Objectives, Reveal } from '../../components/ui'
import { M } from '../../components/Tex'
import { Question, QuestionList } from '../../components/Question'
import { ex21 } from './questions'
import { DegreeBuilder, GardenCost, PowerZero, RajuShop, TermAnatomy, WireRectangle } from './widgets/S1Widgets'

export default function S1Expressions() {
  return (
    <article>
      <span className="pill">Section 2.1</span>
      <h1>Algebraic expressions and polynomials</h1>
      <p className="lead">Before we meet linear polynomials, let's make sure we understand the building blocks: variables, terms, coefficients and powers.</p>

      <Objectives
        items={[
          'say what a variable, a term, a coefficient and a constant are',
          'tell the difference between expressions in one variable and in two variables',
          'find the degree of a polynomial and name it (constant, linear, quadratic, cubic)',
        ]}
      />

      <Callout kind="first" title="From first principles: what is a variable?">
        <p>
          Imagine a box with a label <b>x</b> on it. You don't know what number is inside, but you can still talk about it: "double the box", "the box plus
          3". A <b>variable</b> is exactly that: a letter that stands for a number that can change. Earlier you called these <i>letter-numbers</i>.
        </p>
        <p style={{ marginBottom: 0 }}>
          When we write <M>4x</M>, we mean <M>4 \times x</M>: "4 groups of x". If <M>x = 3</M>, then <M>4x = 4 + 4 + 4 = 12</M>.
        </p>
      </Callout>

      <h2>Example 1: Raju's shop</h2>
      <p>
        Red boxes have 4 pens each. Blue boxes have 5 pencils each. Raju buys <M>x</M> red boxes and <M>y</M> blue boxes, and gets 3 extra pens free. How
        many items does he get? Move the sliders and see the expression come alive.
      </p>
      <RajuShop />
      <p>
        In <M>4x + 5y + 3</M>:
      </p>
      <ul>
        <li>
          <b>Terms</b> are the parts joined by + or −: <M>4x</M>, <M>5y</M> and <M>3</M>.
        </li>
        <li>
          <b>Variables</b> are the letters: <M>x</M> and <M>y</M>.
        </li>
        <li>
          <b>Coefficients</b> are the numbers multiplying the variables: 4 is the coefficient of <M>x</M>, 5 is the coefficient of <M>y</M>.
        </li>
        <li>
          A <b>constant</b> is a term with no variable: <M>3</M>. It stays 3 whatever Raju buys.
        </li>
      </ul>

      <TermAnatomy />

      <h2>Example 2: Fencing a garden</h2>
      <p>
        A garden is <M>l</M> metres long and <M>w</M> metres wide. Wire fencing along both lengths costs ₹100 per metre, wooden fencing along both widths costs
        ₹80 per metre, and seeds cost ₹50 per square metre of area.
      </p>
      <GardenCost />
      <Callout kind="think">
        <ol style={{ margin: 0 }}>
          <li>Can you identify the terms, variables and coefficients of 200l + 160w + 50lw?</li>
          <li>How is it different from the expression in Example 1?</li>
        </ol>
        <Reveal>
          <p>
            Terms: <M>200l</M>, <M>160w</M>, <M>50lw</M>. Variables: <M>l</M> and <M>w</M>. Coefficients: 200, 160 and 50. There is no constant term.
          </p>
          <p>
            Difference: the term <M>50lw</M> has <b>two variables multiplied together</b>. In Raju's expression each term has at most one variable, and
            there is a constant.
          </p>
        </Reveal>
      </Callout>

      <h2>Example 3: Bending a wire</h2>
      <p>
        A 20 cm wire is bent to make rectangles. If the length is <M>x</M> cm, the length and width together use half the wire (10 cm), so the width is{' '}
        <M>(10 - x)</M> cm. The area is <M>x(10 - x) = 10x - x^2</M>.
      </p>
      <WireRectangle />
      <Callout kind="think">
        <ol style={{ margin: 0 }}>
          <li>Identify the terms, variables and coefficients of 10x − x².</li>
          <li>What is similar or different compared with Example 1?</li>
        </ol>
        <Reveal>
          <p>
            Terms: <M>10x</M> and <M>-x^2</M>. Variable: only <M>x</M>. Coefficients: 10 (of <M>x</M>) and −1 (of <M>x^2</M>).
          </p>
          <p>
            Examples 1 and 2 use <b>two</b> variables. Example 3 uses only <b>one</b> variable, but that variable appears with a power (<M>x^2</M>).
          </p>
        </Reveal>
      </Callout>

      <h2>Polynomials in one variable</h2>
      <p>
        Expressions such as <M>4x</M>, <M>x^2 + 1</M>, <M>2y - 5</M>, <M>5y^3 + y^2 + 2y - 1</M> and <M>3z + 7</M> involve only <b>one</b> variable and its
        whole-number powers. They are called <b>one-variable (univariate) polynomials</b>, or just <b>polynomials</b>.
      </p>
      <Callout kind="key" title="Degree">
        The <b>degree</b> of a polynomial is the <b>highest power</b> of the variable in it.
        <table className="data" style={{ marginTop: 10 }}>
          <thead>
            <tr>
              <th>Polynomial</th>
              <th>Highest power</th>
              <th>Degree</th>
              <th>Name</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <M>5y^3 + y^2 + 2y - 1</M>
              </td>
              <td>
                <M>y^3</M>
              </td>
              <td>3</td>
              <td>cubic</td>
            </tr>
            <tr>
              <td>
                <M>x^2 + 5x + 1</M>
              </td>
              <td>
                <M>x^2</M>
              </td>
              <td>2</td>
              <td>quadratic</td>
            </tr>
            <tr>
              <td>
                <M>3z + 7</M>
              </td>
              <td>
                <M>z^1</M>
              </td>
              <td>1</td>
              <td>
                <b>linear</b>
              </td>
            </tr>
            <tr>
              <td>
                <M>8</M>
              </td>
              <td>
                <M>x^0</M>
              </td>
              <td>0</td>
              <td>constant</td>
            </tr>
          </tbody>
        </table>
      </Callout>

      <DegreeBuilder />
      <PowerZero />

      <Callout kind="warn" title="Common mistakes">
        <ul style={{ margin: 0 }}>
          <li>
            <b>Degree is not the first power you see.</b> In <M>3 + 2x - x^3</M> the degree is 3, even though <M>x^3</M> is written last.
          </li>
          <li>
            <b>The sign belongs to the coefficient.</b> In <M>x^4 - 3x^3</M>, the coefficient of <M>x^3</M> is −3, not 3.
          </li>
          <li>
            <b>Invisible 1.</b> In <M>y^2</M> the coefficient is 1.
          </li>
          <li>
            <b>Missing term means coefficient 0.</b> In <M>4z^3 + 5z^2 - 11</M>, there is no <M>z</M> term, so the coefficient of <M>z</M> is 0.
          </li>
        </ul>
      </Callout>

      <h3>Quick check</h3>
      <Question
        q={{
          id: 'ch2-qc-1',
          text: (
            <>
              Which of these is a <b>linear</b> polynomial?
            </>
          ),
          check: {
            kind: 'mcq',
            options: [<M>x^2 + 1</M>, <M>7 - 4y</M>, <M>9</M>, <M>2x^3 + x</M>],
            correct: 1,
            why: [
              'The highest power here is 2: that makes it quadratic.',
              'Yes! 7 − 4y = −4y + 7. The highest power of y is 1.',
              '9 = 9x⁰ has degree 0: it is a constant polynomial.',
              'The highest power is 3: cubic.',
            ],
          },
          steps: [<>A linear polynomial has degree 1: the variable appears, but never squared or cubed.</>],
        }}
      />

      <Callout kind="teacher">
        Start with the shop widget on the projector: let students call out values for x and y, then ask them to predict the total before revealing it.
        Use "Count them" to show that 4x is repeated addition. For weaker students, spend time on the "invisible 1" and "missing term = 0" ideas: these
        cause most mistakes in Exercise 2.1.
      </Callout>

      <h2>Exercise Set 2.1</h2>
      <QuestionList qs={ex21} />
    </article>
  )
}
