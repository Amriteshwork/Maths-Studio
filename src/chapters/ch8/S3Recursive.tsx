import { QuestionList } from '../../components/Question'
import { Table } from '../../components/Table'
import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { ex81 } from './questions'
import { RhythmLab, StepLab } from './Widgets'

export default function S3Recursive() {
  return (
    <article>
      <span className="pill">Section 8.3</span>
      <h1>From one term to the next</h1>
      <p className="lead">Sometimes it is easier to say how you go on: “Take the last number, and add 2.” Such a rule looks back.</p>
      <Objectives items={['read and use a recursive rule', 'compare explicit and recursive rules', 'know the Virahānka–Fibonacci sequence, and where it comes from']} />

      <h2>A start and a step</h2>
      <Callout kind="first" title="From first principles: climbing a ladder">
        To climb a ladder you need two things. You need a place to <b>start</b>, and you must know how to go <b>from one rung to the next</b>. With both, you can reach every rung.
      </Callout>
      <Callout kind="key" title="Recursive rule">
        It has two parts: the first term (or the first terms), and a rule that makes each new term from the terms before.
        <M block tex="t_1 = 1, \quad t_n = t_{n-1} + 2 \ \ (n \ge 2)" />
        These are the odd numbers. <M tex="t_{n-1}" /> is the term just before <M tex="t_n" />.
      </Callout>
      <StepLab />
      <p>In the first sequence, 133 is not a term. After 125 comes 253, and the terms always grow. So 133 is jumped over.</p>
      <p>The second sequence is 3, 6, 30, 870, …. It grows very fast: 870 × 869 = 756,030.</p>

      <h2>Which rule is better?</h2>
      <Table
        head={['', 'explicit rule', 'recursive rule']}
        rows={[
          ['odd numbers', 'tₙ = 2n − 1', 't₁ = 1, tₙ = tₙ₋₁ + 2'],
          ['the 100th term', 'one step', '99 steps'],
          ['how the pattern grows', 'hidden', 'easy to see'],
        ]}
      />
      <Callout kind="warn">Never forget the first term. “Add 2 each time” alone is not enough: 1, 3, 5, … and 2, 4, 6, … both do this.</Callout>

      <h2>A sequence from poetry</h2>
      <p>More than 1000 years ago, scholars in India studied the rhythms of Sanskrit and Prakrit poems. A syllable is short (1 beat) or long (2 beats). <b>Virahānka</b> asked: how many rhythms have exactly n beats? Gopāla and Hemachandra wrote about it, too. Later, in 1202, Fibonacci described the same numbers in Europe.</p>
      <RhythmLab />
      <Callout kind="key" title="Virahānka–Fibonacci sequence">
        1, 2, 3, 5, 8, 13, 21, 34, 55, 89, …
        <M block tex="V_1 = 1, \quad V_2 = 2, \quad V_n = V_{n-1} + V_{n-2} \ \ (n \ge 3)" />
      </Callout>
      <Callout kind="think">
        Why do we need <b>two</b> first terms here?
        <Reveal>The rule looks back two places. For V₃ you need V₂ and V₁. With only one first term, you cannot begin.</Reveal>
      </Callout>
      <Callout kind="life">Count the spirals on a pine cone or on a sunflower. Very often you find 8 and 13, or 34 and 55: neighbours in this sequence.</Callout>
      <Callout kind="teacher">Clap the rhythms! “Short” is one clap, and “long” is a clap with a pause. Let the class find all 5 rhythms with 4 beats, before you show the widget.</Callout>

      <h2>Exercise Set 8.1</h2>
      <QuestionList qs={ex81} />
    </article>
  )
}
