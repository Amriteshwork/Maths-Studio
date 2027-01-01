import { Callout, Objectives } from '../../components/ui'
import { M } from '../../components/Tex'
import { Question } from '../../components/Question'
import { PythagorasProof, ThreeSides } from './widgets/Widgets'

export default function S4Pythagoras() {
  return (
    <article>
      <span className="pill">Lesson 4</span>
      <h1>The converse of the Baudhāyana–Pythagoras theorem</h1>
      <p className="lead">You know that right-angled triangles satisfy a² + b² = c². Does a² + b² = c² guarantee a right angle?</p>
      <Objectives items={['write the converse of a theorem that has more than one sentence', 'follow the proof of the converse', 'use the converse to test whether a triangle is right-angled']} />

      <h2>Example 5: writing the converse</h2>
      <div className="grid2">
        <div className="card" style={{ margin: 0 }}>
          <b>Theorem</b>
          <p style={{ marginBottom: 0 }}>
            <span className="muted">Let a, b, c be the sidelengths of a triangle.</span> If <b className="c1">the triangle is right-angled</b>, then <b className="c4">a² + b² = c²</b>.
          </p>
        </div>
        <div className="card" style={{ margin: 0 }}>
          <b>Converse</b>
          <p style={{ marginBottom: 0 }}>
            <span className="muted">Let a, b, c be the sidelengths of a triangle.</span> If <b className="c4">a² + b² = c²</b>, then <b className="c1">the triangle is right-angled</b>.
          </p>
        </div>
      </div>
      <p>
        The first sentence only sets the scene, so it stays the same. We swap the two parts of the “if-then” sentence. Here <M>c</M> is the longest side.
      </p>

      <Callout kind="warn" title="A gap in the textbook, filled">
        The book says only “if the triangle is right-angled”. But the right angle must be <b>opposite the side c</b>. Name the sides of the 3-4-5 triangle a = 5, b = 4, c = 3: it is right-angled, but 25 + 16 is not 9.
      </Callout>

      <h2>Explore it</h2>
      <ThreeSides />

      <h2>Prove it</h2>
      <Callout kind="first" title="The plan">
        We cannot use the theorem on our triangle, because we do not know that it has a right angle. So we <b>build</b> a second triangle that does have one, and show that the two triangles are congruent.
      </Callout>
      <PythagorasProof />

      <Callout kind="life" title="A right angle from a rope">
        Tie knots in a rope to make 12 equal gaps. Stretch it into a triangle with sides of 3, 4 and 5 gaps. Since <M>3^2 + 4^2 = 5^2</M>, the converse promises a right angle. You can use this to mark a square corner for a room or a
        playing field.
      </Callout>
      <Callout kind="warn">
        Checking a corner with a 3-4-5 rope uses the <b>converse</b>, not the theorem. The theorem starts with a right angle. The converse ends with one.
      </Callout>

      <h3>Quick check</h3>
      <Question
        q={{
          id: 'ch9-qc-4',
          text: 'A triangle has sides 7 cm, 24 cm and 25 cm.',
          check: {
            kind: 'parts',
            parts: [
              { type: 'choice', label: 'Is it right-angled?', options: ['Yes', 'No'], correct: 0, why: 'Compare 7² + 24² with 25².' },
              { type: 'choice', label: 'Which statement tells you so?', options: ['The Baudhāyana–Pythagoras theorem', 'Its converse'], correct: 1, why: 'You know the sides and want the right angle. Which statement has the right angle in its “then” part?' },
            ],
          },
          hints: ['7² = 49, 24² = 576 and 25² = 625.'],
          steps: [<M key="a" tex="7^2 + 24^2 = 49 + 576 = 625 = 25^2" />, 'The sides satisfy a² + b² = c², so by the converse the triangle is right-angled.'],
        }}
      />
      <Callout kind="teacher">
        Do the rope activity in the playground. At step 1 of the proof, ask the class: “May we say that ∠C is 90°?” The answer is “not yet”, and the left figure is drawn slightly off on purpose until the last step.
      </Callout>
    </article>
  )
}
