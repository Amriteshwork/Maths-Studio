import { Callout, Objectives, Reveal } from '../../components/ui'
import { QuestionList } from '../../components/Question'
import { ex122 } from './questions'
import { QuadInspector, TestProofs } from './Widgets'

export default function S2Parallelograms() {
  return (
    <article>
      <span className="pill">Section 12.2</span>
      <h1>Parallelograms and how to recognise them</h1>
      <p className="lead">You know many properties of parallelograms. Which of them are strong enough to prove that a shape is a parallelogram?</p>
      <Objectives items={['recall three properties of parallelograms', 'write the converse of each property', 'use four tests for a parallelogram, and explain why they work']} />

      <Callout kind="key" title="Theorem 1: properties of a parallelogram">
        If a quadrilateral is a parallelogram, then
        <ul style={{ margin: 0 }}>
          <li>its opposite sides are equal,</li>
          <li>its opposite angles are equal,</li>
          <li>its diagonals bisect each other.</li>
        </ul>
      </Callout>
      <Callout kind="first" title="Property or test?">
        <p>
          A <b>property</b> starts with a parallelogram: “if it is a parallelogram, then …”. A <b>test</b> ends with one: “if …, then it is a parallelogram”. A test is the <b>converse</b> of a property.
        </p>
        <p style={{ marginBottom: 0 }}>A converse can be false, so each test needs its own proof. You know this from the chapter on propositions.</p>
      </Callout>

      <h2>Experiment first</h2>
      <QuadInspector />
      <Callout kind="think">
        Look at the first five lines of the list. What do you notice?
        <Reveal>They are always all true or all false together. This suggests that each of them is a test for a parallelogram.</Reveal>
      </Callout>

      <h2>Now prove it</h2>
      <p>Choose a test, and follow its proof step by step.</p>
      <TestProofs />

      <Callout kind="key" title="Four tests for a parallelogram">
        A quadrilateral is a parallelogram if <b>any one</b> of these is true:
        <ol style={{ margin: 0 }}>
          <li>Both pairs of opposite sides are equal. (Theorem 2)</li>
          <li>Both pairs of opposite angles are equal. (Theorem 3)</li>
          <li>The diagonals bisect each other. (Theorem 4)</li>
          <li>One pair of opposite sides is equal <b>and</b> parallel. (Theorem 5)</li>
        </ol>
      </Callout>
      <Callout kind="warn">
        “One pair is parallel, and the <b>other</b> pair is equal” is not a test. The isosceles trapezium in the inspector has this property, but it is not a parallelogram.
      </Callout>
      <Callout kind="think">
        Fill in the blank: “If each pair of adjacent angles in a quadrilateral …, then it is a parallelogram.”
        <Reveal>“adds up to 180°”. Then ∠A = 180° − ∠B = ∠C, so the opposite angles are equal.</Reveal>
      </Callout>
      <Callout kind="life">
        The arms of a desk lamp, a folding gate and the lift of a garage are made of parallelograms with pins at the corners. The sides never change their length, so the shape stays a parallelogram, and the lamp head always stays level.
      </Callout>
      <Callout kind="teacher">
        Give groups two long and two short straws. Whatever convex shape they make with equal straws opposite each other, it is a parallelogram: Theorem 2. Then put the equal straws next to each other to get a kite.
      </Callout>

      <h2>Exercise Set 12.2</h2>
      <QuestionList qs={ex122} />
    </article>
  )
}
