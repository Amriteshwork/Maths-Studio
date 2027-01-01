import { QuestionList } from '../../components/Question'
import { Table } from '../../components/Table'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { ex72 } from './questions'
import { DropLab, LongRunLab, MemoryLab, TrialLab } from './Widgets'

export default function S5LongRun() {
  return (
    <article>
      <span className="pill">Section 7.2.3</span>
      <h1>The long run</h1>
      <p className="lead">One toss of a coin cannot be predicted. But 10,000 tosses can, and very well. How is this possible?</p>
      <Objectives items={['compare experimental and theoretical probability', 'explain the Law of Large Numbers', 'avoid the Gambler’s Fallacy']} />

      <h2>Two numbers for one event</h2>
      <Table
        head={['', 'experimental', 'theoretical']}
        rows={[
          ['based on', 'data from real trials', 'thinking about equally likely outcomes'],
          ['formula', 'times ÷ trials', 'favourable ÷ possible'],
          ['if you do it again', 'it changes', 'it stays the same'],
          ['works for', 'everything that you can repeat', 'fair coins, dice, cards, draws'],
        ]}
      />
      <TrialLab theory />

      <h2>The Law of Large Numbers</h2>
      <LongRunLab />
      <Callout kind="key" title="Law of Large Numbers">
        The more trials you do, the closer the experimental probability usually comes to the theoretical probability.
      </Callout>
      <Callout kind="first" title="From first principles: luck does not grow fast enough">
        After 100 tosses, heads and tails usually differ by about 10. After 10,000 tosses, they differ by about 100. The difference became 10 times as large. But the number of tosses became 100 times as large! So the difference, <b>compared with all tosses</b>, becomes smaller and smaller. The full proof is under “Gaps filled” in the solutions.
      </Callout>

      <h2>The Gambler’s Fallacy</h2>
      <p>A coin shows heads six times in a row. “Now tails <b>must</b> come!” Is this right?</p>
      <MemoryLab />
      <Callout kind="key" title="Independent trials">
        A fair coin or die has no memory. The next trial does not depend on the trials before. The probability stays the same each time: ½ for tails, ⅙ for a 6.
      </Callout>
      <p><b>Snakes and Ladders:</b> you rolled 6, 6, 6. The probability of another 6 is ⅙ again, about 16.7%. Not more, and not less.</p>
      <Callout kind="warn">The Law of Large Numbers does <b>not</b> say that the coin repairs old results. Six extra heads are not taken back. After 10,000 more tosses they simply do not matter any more.</Callout>
      <Callout kind="think">
        Before you start: what is the probability of 7 heads in a row? And what is the probability of a 7th head, when you already have 6?
        <Reveal>Before the start: 1 of 2 × 2 × 2 × 2 × 2 × 2 × 2 = 128 lists, so 1/128. After six heads: ½. These are two different questions!</Reveal>
      </Callout>
      <Callout kind="life">“This lottery number has not come for months, so it will come soon.” Many people lose money with this idea. In games for money, the chances are made so that the players lose in the long run.</Callout>

      <h2>Chance can measure an area</h2>
      <p>Drops fall at random on a rectangle of 3 m by 2 m. How many of them land in the circle? This is the last question of the chapter.</p>
      <DropLab />
      <Callout kind="teacher">Homework with a trick: one half of the class writes down 50 real tosses, and the other half invents 50 tosses. You can often find the invented lists: they have no long series like HHHHH or TTTTT. In 50 real tosses, such a series comes in about 4 of 5 cases.</Callout>

      <h2>Exercise Set 7.2</h2>
      <p className="muted">You may type fractions, decimals or percentages.</p>
      <QuestionList qs={ex72} />
    </article>
  )
}
