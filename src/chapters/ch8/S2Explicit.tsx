import { QuestionList } from '../../components/Question'
import { Table } from '../../components/Table'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { exText } from './questions'
import { PlaceLab, RuleLab } from './Widgets'

export default function S2Explicit() {
  return (
    <article>
      <span className="pill">Section 8.2</span>
      <h1>A rule for every place</h1>
      <p className="lead">What is the 1170th odd number? You do not want to count so far. A good rule jumps there in one step.</p>
      <Objectives items={['use an explicit rule to find any term', 'find the place of a given term', 'decide if a number is a term or not']} />

      <h2>Put in the place, get the term</h2>
      <Callout kind="first" title="From first principles: a machine with a slot">
        Look at the even numbers 2, 4, 6, 8. At the place 1 there is 2, at the place 2 there is 4, at the place 3 there is 6. The term is always <b>two times the place</b>: 2n. Each odd number is 1 less than the even number at the same place: <b>2n − 1</b>.
      </Callout>
      <Table head={['n', '1', '2', '3', '4', '5']} rows={[['2n', '2', '4', '6', '8', '10'], ['2n − 1', '1', '3', '5', '7', '9']]} />
      <Callout kind="key" title="Explicit rule">An explicit rule gives tₙ directly from n. You do not need the terms before it.</Callout>
      <RuleLab />
      <p><b>Example:</b> sₙ = 5n − 2. The first six terms are 3, 8, 13, 18, 23, 28. The 100th term is 5 × 100 − 2 = 498, and the 1000th term is 4998.</p>

      <h2>Backwards: from the term to the place</h2>
      <p>Is 137 an odd number in our sequence, and where does it stand? Now we know the term, and we look for n. This is an equation:</p>
      <ol>
        <li>2n − 1 = 137</li>
        <li>2n = 138</li>
        <li>n = 69. So 137 is the 69th odd number.</li>
      </ol>
      <PlaceLab />
      <Callout kind="key" title="The test">Solve the equation “rule = number”. If n is a natural number (1, 2, 3, …), the number is a term. If not, it is not a term.</Callout>
      <Callout kind="warn">In Example 2 the book asks about <b>473</b>, but it calculates with <b>471</b>. 471 is not a term of 5n − 2, because n = 94.6. But 473 <b>is</b> a term: n = 95. Try both in the box above.</Callout>

      <h2>Not every sequence has a simple rule</h2>
      <p>Square numbers: tₙ = n². Prime numbers 2, 3, 5, 7, 11, 13, …: nobody knows a simple formula for the nth one. But they still are a sequence, because the order is fixed.</p>
      <Callout kind="think">
        Put n = 1, 2, 3, 4 into n² − n + 41. Do you always get a prime number?
        <Reveal>41, 43, 47, 53 are all prime. It even works up to n = 40! But for n = 41 you get 41 × 41. This is not a prime number. So even 40 good examples are not a proof.</Reveal>
      </Callout>
      <Callout kind="life">A taxi bill, a phone plan, the number of chairs for n tables: if each step costs the same, an explicit rule gives the answer for any n.</Callout>
      <Callout kind="teacher">Always write the row of n above the row of tₙ. Many students mix up “the 5th term” and “the term 5”.</Callout>

      <h2>Exercises from this section</h2>
      <QuestionList qs={exText.slice(2, 4)} />
    </article>
  )
}
