import { QuestionList } from '../../components/Question'
import { Table } from '../../components/Table'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { Cards } from './figures'
import { ex73 } from './questions'
import { EventLab } from './Widgets'

export default function S6Spaces() {
  return (
    <article>
      <span className="pill">Section 7.3</span>
      <h1>Sample spaces and events</h1>
      <p className="lead">Good counting needs a good list. If you forget one outcome, the probability is wrong.</p>
      <Objectives items={['write a sample space S and its size n(S)', 'describe an event as a part of S', 'list outcomes in a fixed order, so that nothing is forgotten']} />

      <h2>The sample space</h2>
      <Callout kind="key" title="Sample space S">
        S is the list of all possible outcomes.
        <ul style={{ margin: 0 }}>
          <li>Every possible outcome is in it.</li>
          <li>No outcome is in it two times.</li>
          <li><b>n(S)</b> is the number of outcomes, the <b>sample size</b>.</li>
        </ul>
      </Callout>
      <Table
        head={['experiment', 'S', 'n(S)']}
        rows={[
          ['weather tomorrow', '{Rain, No Rain}', 2],
          ['a hockey match', '{Win, Lose, Draw}', 3],
          ['one coin', '{H, T}', 2],
          ['one die', '{1, 2, 3, 4, 5, 6}', 6],
          ['two coins', '{HH, HT, TH, TT}', 4],
        ]}
      />
      <Callout kind="first" title="From first principles: why are HT and TH different?">
        Take a ₹1 coin and a ₹2 coin. “₹1 shows heads, ₹2 shows tails” is not the same as “₹1 shows tails, ₹2 shows heads”. You can see the difference. Two equal coins behave in the same way. Nature does not care if you can see a difference. So there are 4 outcomes, and not 3.
      </Callout>

      <h2>Events</h2>
      <Callout kind="key" title="Event E">
        An event is a part of the sample space: one outcome, or several outcomes together. It <b>happens</b> if the result is one of them.
      </Callout>
      <p>Two coins, E = “at least one coin shows heads” = {'{HH, HT, TH}'}:</p>
      <Cards items={['HH', 'HT', 'TH', 'TT']} on={[0, 1, 2]} />
      <EventLab />
      <Callout kind="warn">“At least one” means one <b>or more</b>. “Exactly one” means one and not more. “Greater than 4” does not contain 4, but “at least 4” does.</Callout>

      <h2>How detailed must S be?</h2>
      <p>For the question “Do I need an umbrella?”, S = {'{Rain, No Rain}'} is enough. For the question “Will the river flood?”, you need more: {'{No Rain, Drizzle, Light Rain, Heavy Rain}'}. The question decides.</p>
      <Callout kind="think">
        A bag has 5 green and 7 red balls. Somebody writes S = {'{green, red}'}. Somebody else writes S = {'{G1, …, G5, R1, …, R7}'}. Who is right?
        <Reveal>Both. But only the outcomes of the second list are equally likely. So use the second one to calculate: P(green) = 5/12.</Reveal>
      </Callout>
      <Callout kind="life">A phone number lock with 4 digits has a sample space of 10 × 10 × 10 × 10 = 10,000 codes. With 6 digits there are 1,000,000. Two more digits make guessing 100 times harder.</Callout>
      <Callout kind="teacher">Ask for the sample space of three coins without any help. Most lists are not in order, and one outcome is missing or there two times. Then show the order HHH, HHT, HTH, HTT, …: the last letter changes fastest.</Callout>

      <h2>Exercise Set 7.3</h2>
      <QuestionList qs={ex73} />
    </article>
  )
}
