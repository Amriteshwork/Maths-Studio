import { QuestionList } from '../../components/Question'
import { Table } from '../../components/Table'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { ChanceScale, GREEN, ORANGE, PURPLE, RED } from './figures'
import { ex71 } from './questions'
import { DeckLab, GuessLab } from './Widgets'

export default function S1Chance() {
  return (
    <article>
      <span className="pill">Section 7.1</span>
      <h1>Chance and its scale</h1>
      <p className="lead">Will it rain today? Will our team win tomorrow? Nobody knows for certain. But “I don’t know” is not the end of mathematics. We can measure <b>how likely</b> something is.</p>
      <Objectives items={['say what “random” means', 'use the words impossible, less likely, even chance, more likely and certain', 'put events on the scale from 0 to 1']} />

      <h2>What is random?</h2>
      <Callout kind="first" title="From first principles: two kinds of questions">
        “What is 7 × 8?” has one answer, and you can find it. “What will this coin show?” also has one answer, but nobody can know it before the toss. You only know what <b>could</b> happen: heads or tails.
      </Callout>
      <GuessLab />
      <Callout kind="key" title="Random experiment">
        A random experiment is something that you can repeat. You know all possible results. But you cannot know in advance which one will come.
      </Callout>
      <ul>
        <li>You toss a coin: heads or tails.</li>
        <li>You roll a die: 1, 2, 3, 4, 5 or 6.</li>
        <li>Lucky draw: each name is on one slip of paper, and one slip is taken without looking.</li>
      </ul>
      <p><b>Is rain random?</b> Rain depends on temperature, wind, pressure and humidity in millions of places. A tiny change can change the weather. So we cannot predict it with full certainty, but we can say how likely it is.</p>

      <h2>A ruler for chance</h2>
      <p>Length is measured in metres. Chance is measured with a number from 0 to 1. This number is called the <b>probability</b>.</p>
      <ChanceScale />
      <DeckLab />
      <Callout kind="key" title="The probability scale">
        <ul style={{ margin: 0 }}>
          <li><b>0</b>: impossible</li>
          <li>between 0 and ½: less likely</li>
          <li><b>½</b>: even chance</li>
          <li>between ½ and 1: more likely</li>
          <li><b>1</b>: certain</li>
        </ul>
      </Callout>
      <p>We can write a probability as a fraction, a decimal or a percentage: ¾ = 0.75 = 75%.</p>

      <h2>Examples</h2>
      <Table
        head={['event', 'probability', 'in words']}
        rows={[
          ['a number greater than 6 on a die', '0', 'impossible'],
          ['a 3 on a die', '1/6 ≈ 0.17', 'less likely'],
          ['heads with a coin', '1/2 = 0.5', 'even chance'],
          ['a card from 2 to 10 out of 52 cards', '36/52 ≈ 0.69', 'more likely'],
          ['a red sweet from a bag with only red sweets', '1', 'certain'],
        ]}
      />
      <ChanceScale marks={[{ p: 0, label: '7 on a die', color: RED }, { p: 1 / 6, label: '3 on a die', color: ORANGE, row: 1 }, { p: 0.5, label: 'heads' }, { p: 36 / 52, label: '2 to 10', color: PURPLE, row: 1 }, { p: 1, label: 'red sweet', color: GREEN }]} />

      <Callout kind="warn">“Less likely” does <b>not</b> mean “impossible”. In a lottery, every single ticket is very unlikely to win. But somebody wins.</Callout>
      <Callout kind="think">
        Our team wins with the probability 0.5. Is a defeat just as likely as a win?
        <Reveal>Not always! 0.5 is left for “not winning”. But this can also be a draw. The book forgets the draw here.</Reveal>
      </Callout>
      <Callout kind="life">A weather app says “rain 70%”. This means: on 100 days with weather data like today, it rained on about 70 days. If it stays dry today, the app was not wrong.</Callout>
      <Callout kind="teacher">Stretch a rope across the classroom with the signs 0 and 1 at the ends. Students hang cards with events on it, and defend their place. Two students may disagree: this is subjective probability. The next lessons look for numbers on which all can agree.</Callout>

      <h2>Exercise Set 7.1</h2>
      <QuestionList qs={ex71} />
    </article>
  )
}
