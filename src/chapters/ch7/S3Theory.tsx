import { Table } from '../../components/Table'
import { M } from '../../components/Tex'
import { Callout, Objectives, Reveal } from '../../components/ui'
import { Dice } from './figures'
import { TwoDice, WordLab } from './Widgets'

export default function S3Theory() {
  return (
    <article>
      <span className="pill">Section 7.2.2</span>
      <h1>Theoretical probability</h1>
      <p className="lead">For a fair die you do not need an experiment. Thinking is enough.</p>
      <Objectives items={['use the formula favourable ÷ possible', 'check if outcomes are equally likely', 'use the opposite event: P(not E) = 1 − P(E)']} />

      <h2>Fair means: no outcome is special</h2>
      <Callout kind="first" title="From first principles: sharing 1 fairly">
        A die has 6 faces, and all look the same. There is no reason why one should come more often. Together, all faces have the probability 1, because one of them <b>must</b> come. So share 1 equally among 6 faces: each gets <M tex="\frac{1}{6}" />.
      </Callout>
      <Dice on={[5, 6]} />
      <p>“Greater than 4” means 5 or 6. Two faces of six: <M tex="\frac{1}{6} + \frac{1}{6} = \frac{2}{6} = \frac{1}{3}" />.</p>
      <Callout kind="key" title="Theoretical probability">
        If all outcomes are <b>equally likely</b>:
        <M block tex="P(\text{event}) = \frac{\text{number of favourable outcomes}}{\text{number of possible outcomes}}" />
        “Favourable” means: it belongs to our event. It does not mean that it is good for you.
      </Callout>

      <h2>Letters on cards</h2>
      <p>The word PROBABILITY has 11 letters, and 2 of them are B. So <M tex="P(B) = \frac{2}{11} \approx 0.182" />, or 18.2%. Try your own name:</p>
      <WordLab />

      <h2>Two dice</h2>
      <p>The first die has 6 results, and each of them goes with 6 results of the second die. So there are 6 × 6 = 36 equally likely pairs.</p>
      <TwoDice />
      <Callout kind="key" title="The opposite event">
        An event happens, or it does not happen. So
        <M block tex="P(\text{not } E) = 1 - P(E)" />
      </Callout>
      <p>This saves work. “At least one head with 3 coins”: the opposite is “no head”, and this is only TTT. So the probability is <M tex="1 - \frac{1}{8} = \frac{7}{8}" />.</p>

      <h2>Be careful with the formula</h2>
      <Callout kind="warn">
        “Tomorrow it rains, or it does not rain. Two outcomes, one is favourable. So P(rain) = ½.” This is <b>wrong</b>! The two outcomes are not equally likely. In a desert, rain is very rare.
      </Callout>
      <Table
        head={['experiment', 'equally likely?']}
        rows={[
          ['a fair coin, a fair die', 'yes'],
          ['drawing one of 10 equal cards without looking', 'yes'],
          ['a paper cup: bottom, top, side', 'no'],
          ['a bag with 3 red and 7 blue marbles: the colour', 'no, blue is more likely'],
          ['the same bag: the 10 single marbles', 'yes'],
        ]}
      />
      <Callout kind="think">
        A bag has 3 red and 7 blue marbles. There are two colours. Why is P(red) not ½?
        <Reveal>Imagine numbers on the marbles, 1 to 10. Each number has the same chance. 3 of the 10 marbles are red. So P(red) = 3/10. Count the marbles, and not the colours.</Reveal>
      </Callout>
      <Callout kind="life">Why do we use a die, and not a shoe, in board games? Because nobody has to discuss if it is fair. Its symmetry tells us.</Callout>
      <Callout kind="teacher">Always ask the same two questions in the same order. 1. Are the outcomes equally likely? 2. How many are there? Most mistakes come from skipping the first question.</Callout>
      <p>The questions for this lesson are in Exercise Set 7.2, at the end of the lesson “The long run”.</p>
    </article>
  )
}
