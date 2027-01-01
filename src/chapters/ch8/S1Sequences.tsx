import { Table } from '../../components/Table'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { QuestionList } from '../../components/Question'
import { TriDots } from './figures'
import { exText } from './questions'
import { CircleLab, DotLab } from './Widgets'

export default function S1Sequences() {
  return (
    <article>
      <span className="pill">Section 8.1</span>
      <h1>Patterns and sequences</h1>
      <p className="lead">2, 4, 6, 8, … What comes next? You know it at once. In this chapter you learn to say <b>why</b>, and to find the 1000th number without writing 999 others.</p>
      <Objectives items={['say what a sequence and a term are', 'read the notation t₁, t₂, tₙ', 'find patterns in natural, odd, triangular and square numbers']} />

      <h2>Numbers in a row</h2>
      <Callout kind="first" title="From first principles: places and terms">
        Children stand in a line. Each child has a <b>place</b> (1st, 2nd, 3rd) and a <b>height</b>. The place is not the height! In a sequence it is the same: each number has a place, and it has a value.
      </Callout>
      <Callout kind="key" title="Sequence">
        A sequence is a list of numbers in a fixed order. Each number in it is called a <b>term</b>. We write t₁ for the first term, t₂ for the second term, and <b>tₙ</b> for the term at the place n.
      </Callout>
      <Table head={['place n', '1', '2', '3', '4', '5']} rows={[['odd numbers tₙ', '1', '3', '5', '7', '9']]} />
      <p>Here t₃ = 5. We read: “t three is five”. The small 3 is the place, and 5 is the term.</p>
      <p>A <b>finite</b> sequence has a last term: 1, 2, 3, …, 30 (the days of April). An <b>infinite</b> sequence goes on without end: 1, 2, 3, ….</p>

      <h2>Four famous sequences</h2>
      <Table
        head={['name', 'terms', 'step']}
        rows={[
          ['natural numbers', '1, 2, 3, 4, 5, …', '+ 1 each time'],
          ['odd numbers', '1, 3, 5, 7, 9, …', '+ 2 each time'],
          ['triangular numbers', '1, 3, 6, 10, 15, …', '+ 2, + 3, + 4, + 5, …'],
          ['square numbers', '1, 4, 9, 16, 25, …', '+ 3, + 5, + 7, + 9, …'],
        ]}
      />
      <TriDots />
      <p>The name comes from the picture. The dots of 1, 3, 6, 10 and 15 form triangles. The orange row is new each time.</p>
      <DotLab />
      <Callout kind="key" title="What the pictures show">
        <ul style={{ margin: 0 }}>
          <li>The nth triangular number is 1 + 2 + 3 + … + n.</li>
          <li>The nth square number is the sum of the first n odd numbers.</li>
        </ul>
      </Callout>
      <p>The full proof for the squares is in “Worked solutions”, in the tab “Gaps filled”.</p>

      <h2>Can we always predict?</h2>
      <CircleLab />
      <Callout kind="warn">A few terms never prove a rule. “1, 2, 4, 8, 16, …” <b>looks</b> like doubling. To be certain, you need the rule, or a reason.</Callout>
      <Callout kind="think">
        The book asks for five types of sequences. Which ones can you find?
        <Reveal>For example: growing (2, 4, 6, …), falling (10, 9, 8, …), constant (7, 7, 7, …), with changing signs (1, −1, 1, −1, …) and repeating (1, 2, 3, 1, 2, 3, …).</Reveal>
      </Callout>
      <Callout kind="life">House numbers on one side of a street, the seats in a cinema row, the page numbers of a book, the years of the Olympic Games: all of these are sequences.</Callout>
      <Callout kind="teacher">Let students build the triangular numbers with coins. Ask “how many coins do I add now?” before each new row. The step is more important than the total.</Callout>

      <h2>Exercises from this section</h2>
      <QuestionList qs={exText.slice(0, 2)} />
    </article>
  )
}
