import { Callout, Objectives, Reveal } from '../../components/ui'
import { Question } from '../../components/Question'
import { conversePart } from './parts'
import { AnglesAndSides, ConverseMachine, IsoscelesProof, PropositionSorter, RainRoad } from './widgets/Widgets'

export default function S1Propositions() {
  return (
    <article>
      <span className="pill">Lesson 1</span>
      <h1>Propositions and converses</h1>
      <p className="lead">Mathematics is built from statements that are either true or false. In this lesson we learn what happens when we turn such a statement around.</p>
      <Objectives
        items={['say what a proposition is', 'split a proposition into its “if” part and its “then” part', 'write the converse of a proposition', 'explain why a true statement can have a false converse']}
      />

      <h2>What is a proposition?</h2>
      <Callout kind="key" title="Proposition">
        A <b>proposition</b> is a statement that is either <b>true</b> or <b>false</b>. A false statement is still a proposition. Questions, requests and wishes are not.
      </Callout>
      <PropositionSorter />

      <h2>“If X, then Y”</h2>
      <p>Look at these two statements about a triangle:</p>
      <ul>
        <li>
          <b>Statement 1:</b> If two sides of a triangle are equal, then the angles opposite the equal sides are equal.
        </li>
        <li>
          <b>Statement 2:</b> If two angles of a triangle are equal, then the sides opposite the equal angles are equal.
        </li>
      </ul>
      <p>
        Statement 1 has the form “if X then Y”. Statement 2 has the form “if Y then X”. The two parts have been swapped.
      </p>
      <Callout kind="key" title="Converse">
        The <b>converse</b> of “if X then Y” is “if Y then X”.
      </Callout>
      <Callout kind="first" title="From first principles: what does “if X then Y” promise?">
        <p>
          It is a promise about one situation only: <b>whenever X is true, Y is true too</b>. “If you finish your homework, then you can play” tells you what happens when the homework is done.
        </p>
        <p style={{ marginBottom: 0 }}>
          It says nothing about what happens when X is false. It also does not say that X is the <i>only</i> way to get Y. That is why the converse is a new statement that we must check separately.
        </p>
      </Callout>
      <ConverseMachine />

      <h2>Example 1: rain and the wet road</h2>
      <p>If a proposition is true, is its converse always true? Choose what happened today, and see what it does to each statement.</p>
      <RainRoad />
      <p>
        P is true, but Q may not be. A wet road can have another cause: the tanker. Such a situation is called a <b>counterexample</b>. The next lesson is all about them.
      </p>

      <h2>Is Statement 2 true?</h2>
      <p>
        You proved Statement 1 in an earlier grade. That does <b>not</b> prove Statement 2, because Statement 2 is its converse. Let us first explore it, then prove it.
      </p>
      <AnglesAndSides />
      <Callout kind="think">
        Can you prove Statement 2? (Hint: draw the altitude from the vertex containing the third angle.) Try it on paper, then follow the proof below.
      </Callout>
      <IsoscelesProof />

      <h2>Other ways to say the same thing</h2>
      <p>These sentences all have the same meaning:</p>
      <ul>
        <li>If a number is a perfect square, then it has an odd number of factors.</li>
        <li>
          “A number is a perfect square” <b>implies</b> “it has an odd number of factors”.
        </li>
        <li>
          A number has an odd number of factors <b>when</b> it is a perfect square.
        </li>
      </ul>
      <Callout kind="warn">
        “Y when X” is <b>not</b> the converse. The word order has changed, but the condition is still X. Look for the word that marks the condition: <b>if</b> or <b>when</b>.
      </Callout>
      <Callout kind="think">
        Identify real-life examples in which a proposition is true but its converse is not.
        <Reveal>
          “If you are in Jaipur, then you are in Rajasthan” is true. Its converse is false: a person in Udaipur is in Rajasthan, but not in Jaipur.
        </Reveal>
      </Callout>

      <h3>Quick check</h3>
      <Question
        q={{
          id: 'ch9-qc-1',
          text: 'Consider: “If a shape is a triangle, then it has three sides.”',
          check: { kind: 'parts', parts: [conversePart('a shape is a triangle', 'it has three sides', 2, 'a shape has three sides', 'it is a triangle')] },
          hints: ['Find X (after “if”) and Y (after “then”). Then swap them.'],
          steps: ['X is “a shape is a triangle”. Y is “it has three sides”.', 'The converse is “if Y, then X”: if a shape has three sides, then it is a triangle.'],
        }}
      />

      <Callout kind="teacher">
        Write X and Y on two cards and have two students hold them under the words IF and THEN. Ask them to swap places to make the converse. Let the class decide each time whether the new sentence is true.
      </Callout>
    </article>
  )
}
