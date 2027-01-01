import { Callout, Objectives, Reveal } from '../../components/ui'
import { M } from '../../components/Tex'
import { QuestionList } from '../../components/Question'
import { ex23 } from './questions'
import { AutoFare, BelaMoney, PatternDetective, TilePattern } from './widgets/S3Widgets'

export default function S3Patterns() {
  return (
    <article>
      <span className="pill">Section 2.3</span>
      <h1>Exploring linear patterns</h1>
      <p className="lead">
        A <b>linear pattern</b> is a list of numbers where you always add (or always subtract) the <b>same amount</b> to get the next one. The rule for the{' '}
        <M>n</M>th term is always a linear polynomial in <M>n</M>.
      </p>
      <Objectives
        items={[
          'continue a growing pattern and record it in a table',
          'find the rule for the nth term of a linear pattern',
          'use the rule to answer questions forwards ("what is stage 15?") and backwards ("which stage has 47 tiles?")',
        ]}
      />

      <h2>A growing pattern of square tiles</h2>
      <TilePattern />
      <Callout kind="think">
        Predict the number of squares in the next three stages and write the sequence up to Stage 7.
        <Reveal>1, 3, 5, 7, 9, 11, 13. Each stage adds 2 tiles.</Reveal>
      </Callout>
      <p>
        The number of tiles at each stage is one less than twice the stage number: Stage 2 has <M>2 \times 2 - 1 = 3</M>, Stage 5 has{' '}
        <M>2 \times 5 - 1 = 9</M>. So Stage <M>n</M> has <M>2n - 1</M> tiles. This has degree 1, so it is a linear polynomial, and the constant difference
        (2) is the number multiplying <M>n</M>.
      </p>

      <Callout kind="first" title="From first principles: finding the nth term rule">
        <p>Suppose a pattern starts at some first term and the difference is always d.</p>
        <ul>
          <li>Term 1 = first term</li>
          <li>Term 2 = first + d (one jump)</li>
          <li>Term 3 = first + d + d (two jumps)</li>
          <li>
            Term <M>n</M> = first + <M>(n - 1)</M> jumps of d
          </li>
        </ul>
        For the tiles: first = 1, d = 2, so term <M>n</M> = <M>1 + 2(n - 1) = 2n - 1</M>. This recipe works for every linear pattern.
      </Callout>

      <Callout kind="think">
        Using <M>2n - 1</M>, how many tiles are in Stage 15 and Stage 26? Which stage has 21 tiles? 47 tiles?
        <Reveal>
          Stage 15: <M>2 \times 15 - 1 = 29</M>. Stage 26: <M>51</M>. For 21 tiles: <M>2n - 1 = 21</M> → <M>n = 11</M>. For 47 tiles: <M>2n - 1 = 47</M> →{' '}
          <M>n = 24</M>.
        </Reveal>
      </Callout>

      <PatternDetective />

      <h2>Example 7: Bela's pocket money</h2>
      <p>
        Bela has ₹100 and spends ₹5 every day. After <M>n</M> days she has <M>100 - 5n</M> rupees left. When will she have ₹40 left?
      </p>
      <BelaMoney />
      <p>
        <M>100 - 5n = 40</M> → <M>5n = 60</M> → <M>n = 12</M>. On the 12th day she has ₹40 left.
      </p>
      <Callout kind="think">
        What amount is left on the 15th day? How many days to spend everything?
        <Reveal>
          <M>100 - 75 = 25</M> rupees on day 15. Everything is spent when <M>100 - 5n = 0</M>, i.e. after <M>n = 20</M> days.
        </Reveal>
      </Callout>

      <h2>Example 8: Auto-rickshaw fare</h2>
      <p>The fare is ₹25 for the first 2 km, then it goes up by ₹15 for every further km.</p>
      <AutoFare />
      <Callout kind="think">
        For how many km will the fare be ₹130?
        <Reveal>
          <M>15n - 5 = 130</M> → <M>15n = 135</M> → <M>n = 9</M> km.
        </Reveal>
      </Callout>

      <Callout kind="key" title="Linear pattern">
        A linear pattern is a sequence of numbers where the difference between two consecutive terms is constant. Its <M>n</M>th term is a linear
        expression in <M>n</M>, and the constant difference is the coefficient of <M>n</M>.
      </Callout>

      <Callout kind="teacher">
        Ask the class to predict the next stage before pressing "Next stage". The "Show me why" toggle gives a visual proof of 2n − 1 that weaker students
        remember better than the table. Use the Pattern Detective to check any sequence students invent.
      </Callout>

      <h2>Exercise Set 2.3</h2>
      <QuestionList qs={ex23} />
    </article>
  )
}
