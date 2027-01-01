import { Callout, Objectives, Reveal } from '../../components/ui'
import { QuestionList } from '../../components/Question'
import { ex111 } from './questions'
import { AdditionRunner, DotsOrDigits, StepOrder } from './Widgets'

export default function S1Adding() {
  return (
    <article>
      <span className="pill">Section 11.1</span>
      <h1>Adding numbers: your first algorithm</h1>
      <p className="lead">You have been using algorithms since you were small. Let us look closely at one that you know very well.</p>
      <Objectives items={['say what an algorithm is', 'execute an algorithm exactly as it is written', 'find a case that an algorithm forgets', 'explain why adding digit by digit works']} />

      <Callout kind="key" title="Algorithm">
        An <b>algorithm</b> is a step-by-step procedure that solves a problem. The steps must be so clear that anyone, even a machine, can follow them without guessing.
      </Callout>
      <StepOrder
        title="A simple algorithm: making lemonade"
        lines={['Take an empty glass.', 'Pour water into the glass.', 'Squeeze a lemon and add sugar to the water.', 'Stir until the sugar has dissolved.', 'Taste it. If it is not sweet enough, add sugar and stir again.']}
        shuffled={[3, 0, 4, 2, 1]}
      />
      <p>This little recipe already has the three things that algorithms are made of:</p>
      <ul>
        <li><b>basic steps</b> that we know how to do (pour, stir),</li>
        <li><b>conditions</b> (“if it is not sweet enough”),</li>
        <li><b>repetition</b> (“stir again”).</li>
      </ul>

      <h2>Adding digit by digit</h2>
      <p>To add 5 and 7 we could draw dots and count them. For 473 + 695 that would take far too long. This is the algorithm we use instead. Press “Next step”, and watch which line is being carried out.</p>
      <AdditionRunner />
      <Callout kind="warn" title="A missing case in the textbook">
        The textbook’s steps say what to do if a sum is “less than 10” and if it is “more than 10”. What about <b>exactly 10</b>, as in 6 + 4? An algorithm must cover every case, so we write “10 or more” here. Finding such gaps is an important skill.
      </Callout>

      <h2>How much faster is it?</h2>
      <DotsOrDigits />
      <Callout kind="key" title="Value or digits?">
        With one more digit, counting takes about <b>10 times</b> as long. Adding digit by digit needs just <b>one more column</b>.
      </Callout>

      <Callout kind="first" title="From first principles: why does it work?">
        <p>473 is 4 hundreds, 7 tens and 3 units. 695 is 6 hundreds, 9 tens and 5 units. Add each group separately: 8 units, 16 tens, 10 hundreds.</p>
        <p style={{ marginBottom: 0 }}>
          16 tens are 1 hundred and 6 tens. So we write 6 and <b>carry</b> 1 to the hundreds. A carry only exchanges ten of one group for one of the next. Nothing is added or lost.
        </p>
      </Callout>
      <Callout kind="think">
        How would you modify the algorithm to add two decimal fractions, such as 12.75 + 3.8?
        <Reveal>Change only Step 1: align the decimal points, and write 3.8 as 3.80. Then add as before: 16.55.</Reveal>
      </Callout>
      <Callout kind="teacher">
        Play “human computer”: one student reads the steps aloud, and another may do only what is read, nothing more. Use 2346 + 1234 to let the class discover the missing case themselves before showing the warning.
      </Callout>

      <h2>Exercise Set 11.1</h2>
      <QuestionList qs={ex111} />
    </article>
  )
}
